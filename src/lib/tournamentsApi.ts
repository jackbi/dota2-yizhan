import path from 'node:path';
import { seedEvents } from '../data/tournaments';
import { readCacheJson, writeCacheFile } from './buildCache';
import { calendarSourceState, reportSource } from './dataHealth';
import { applyEventTiers, tierMapOf } from './leagueTier';
import type { LeagueTierInfo } from './liquipediaParse';
import {
	LIQUIPEDIA_LABEL,
	fetchLiquipediaEventMatches,
	fetchLiquipediaEventTiers,
	fetchLiquipediaMatches,
} from './liquipediaApi';
import { routeSlug } from './routeSlug';
import { mergeCalendar } from './calendarMerge.ts';
import { DIRECT_GAME_PREFETCH_BUDGET, loadMatchDrafts, readVerifiedGameIds } from './matchDraft';
import { getOpenDotaHistoryStatus, recentGames, proFetchedAt } from './opendota';
import { normalizedTeamName } from './teamNames.ts';
import { isPlaceholderLogo } from './teamLogoSource';
import { localizeTeamLogos } from './teamLogos';
import type { HistoryMatch } from './matchHistory.ts';

import type {
	DataSource,
	DataSourceStatus,
	EsportsEvent,
	EsportsMatch,
	MatchStatus,
	TeamRef,
	TournamentsBundle,
} from '../data/types';

/**
 * 赛事数据层。
 *
 * 分层原则：
 * 1. Liquipedia 的赛程页提供完整日历——未开赛、进行中、已完场都有，还带 BO 与队标，
 *    所以它是赛事列表的主数据源（原因见 `liquipediaApi.ts`，原来的超凡接口已不再响应）。
 * 2. OpenDota 提供实时进行中的职业对局与赛果，作为实时区块和降级兜底。
 * 3. 两者都失败时读本地缓存，再失败才回退到 `data/tournaments.ts` 的种子数据。
 *
 * 这些接口都没有 CORS 头，只能在构建期由 Node 抓取。抓取结果会落到
 * `.cache/tournaments.json`，保证断网时仍能构建出完整页面。
 */

const OPENDOTA_LIVE_URL = 'https://api.opendota.com/api/live';
const IS_DEV = (import.meta as ImportMeta & { env?: { DEV?: boolean } }).env?.DEV === true;

const CACHE_FILE = path.join(process.cwd(), '.cache', 'tournaments.json');

const SOURCE_LABEL: Record<DataSource, string> = {
	liquipedia: LIQUIPEDIA_LABEL,
	opendota: 'OpenDota',
	seed: '本地兜底',
};

/**
 * 队伍 id 会变成 `/teams/[id]` 的路径段，所以**只能**用字母数字汉字与连字符。
 *
 * 这里是踩过的坑：`/api/live` 的队名直接进 id，而实时对局里出现过 `team yosi/vape`
 * （还出现过队名就是一个 `?`）。带 `/` 的名字会让 Astro 把 `/teams/od-team-team yosi/vape`
 * 当成两段，抛 `Missing parameter: id` 把**整个构建**打断——线上于是永远停在上一份产物上。
 * Liquipedia 那条线早就用同一套 slug 处理过赛事 id，这条线当时漏了。
 */
const teamPath = (name: string): string => `od-team-${routeSlug(name) || 'team'}`;

/** 数据源中文名，供页面标注出处。 */
export function dataSourceLabel(id: DataSource): string {
	return SOURCE_LABEL[id];
}

// ---------------------------------------------------------------- 请求工具

async function getJson<T>(url: string, init: RequestInit = {}, timeoutMs = 15_000): Promise<T> {
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), timeoutMs);
	try {
		const res = await fetch(url, { ...init, signal: controller.signal });
		if (!res.ok) throw new Error(`${url} 返回 HTTP ${res.status}`);
		return (await res.json()) as T;
	} finally {
		clearTimeout(timer);
	}
}

// ---------------------------------------------------------------- OpenDota

interface OpenDotaLive {
	match_id?: string | number;
	league_id?: number;
	activate_time?: number;
	team_name_radiant?: string;
	team_name_dire?: string;
	radiant_score?: number;
	dire_score?: number;
}


/** 只用带真实队名的对局——其余是路人局，对赛事页没有意义。 */
async function fetchOpenDotaLive(): Promise<EsportsMatch[]> {
	/*
	 * 这是全站唯一「拿不到就没有实时区块」的来源，而它在构建期并不稳定：同一台机器上单独的
	 * 请求是 200（实测 0.7 秒、11 场进行中），构建里却常常失败——构建期有几十个请求同时飞。
	 * 所以给它重试，并把每次失败的原因打进构建日志：页面上只显示「0 场进行中」，
	 * 不说清是「真没有」还是「没取到」，查起来得从头翻一遍构建记录。
	 */
	let lastError: unknown = new Error('未知错误');
	for (let attempt = 1; attempt <= 3; attempt += 1) {
		try {
			return await loadOpenDotaLive();
		} catch (error) {
			lastError = error;
			if (attempt < 3) {
				console.warn(`[tournaments] OpenDota /api/live 第 ${attempt} 次失败：${error instanceof Error ? error.message : String(error)}`);
				await new Promise((resolve) => setTimeout(resolve, 600 * attempt));
			}
		}
	}
	throw lastError;
}

async function loadOpenDotaLive(): Promise<EsportsMatch[]> {
	const list = await getJson<OpenDotaLive[]>(OPENDOTA_LIVE_URL);
	const out: EsportsMatch[] = [];
	for (const item of list) {
		if (!item.team_name_radiant || !item.team_name_dire) continue;
		out.push({
			id: `od-live-${item.match_id}`,
			eventId: `od-league-${item.league_id ?? 0}`,
			eventName: item.league_id ? `职业联赛 #${item.league_id}` : '职业对局',
			/*
			 * `activate_time` 是 0 时说明还没定开赛时间，用当前时刻兜底——`??` 挡不住 0
			 * （它只挡 null / undefined），照原样传下去卡片上会印出 1970 年。
			 * 进行中的比赛本来就是"现在在打"，取当前时刻语义也对。
			 */
			startTime: item.activate_time || Math.floor(Date.now() / 1000),
			status: 'live',
			home: { id: teamPath(item.team_name_radiant), name: item.team_name_radiant, score: item.radiant_score },
			away: { id: teamPath(item.team_name_dire), name: item.team_name_dire, score: item.dire_score },
			source: 'opendota',
		});
	}
	return out;
}

function proResults(list: HistoryMatch[]): EsportsMatch[] {
	return list
		.filter((item) => item.match_id && item.radiant_name && item.dire_name && item.start_time && (item.duration ?? 0) > 0)
		.map((item) => {
			const homeWon = item.radiant_win === true;
			const awayWon = item.radiant_win === false;
			return {
				id: `od-${item.match_id}`,
				eventId: `od-league-${item.leagueid ?? 0}`,
				eventName: item.league_name?.trim() || '职业比赛',
				startTime: item.start_time!,
				status: 'completed' as const,
				home: {
					id: item.radiant_team_id ? `od-team-${item.radiant_team_id}` : teamPath(item.radiant_name!),
					name: item.radiant_name!, score: homeWon ? 1 : awayWon ? 0 : undefined,
				},
				away: {
					id: item.dire_team_id ? `od-team-${item.dire_team_id}` : teamPath(item.dire_name!),
					name: item.dire_name!, score: homeWon ? 0 : awayWon ? 1 : undefined,
				},
				winner: homeWon ? 'home' as const : awayWon ? 'away' as const : undefined,
				source: 'opendota' as const,
			};
		});
}

// ---------------------------------------------------------------- 组装

/**
 * 从 `sourceUrl` 取回 Liquipedia 的页面路径（去掉主机与锚点），给赛事页补全用。
 * 只认站内自己拼出来的 liquipedia 链接，不是用户输入。
 */
function liquipediaPagePath(match: EsportsMatch): string {
	if (match.source !== 'liquipedia' || !match.sourceUrl) return '';
	return match.sourceUrl.match(/^https:\/\/liquipedia\.net\/dota2\/(.+)$/)?.[1] ?? '';
}

function eventStatus(matches: EsportsMatch[]): MatchStatus {
	if (matches.some((m) => m.status === 'live')) return 'live';
	if (matches.some((m) => m.status === 'upcoming')) return 'upcoming';
	// 延期/中断的场次不应把已经打完的赛事永久钉在"即将开始"；
	// 只有全部场次都延期时，才认为赛事还没开赛。
	if (matches.length > 0 && matches.every((m) => m.status === 'postponed')) return 'upcoming';
	return 'completed';
}

function buildEvents(matches: EsportsMatch[]): EsportsEvent[] {
	const groups = new Map<string, EsportsMatch[]>();
	for (const match of matches) {
		const bucket = groups.get(match.eventId);
		if (bucket) bucket.push(match);
		else groups.set(match.eventId, [match]);
	}

	const events: EsportsEvent[] = [];
	for (const [id, group] of groups) {
		const sorted = [...group].sort((a, b) => a.startTime - b.startTime);
		const teams = new Map<string, TeamRef>();
		for (const match of sorted) {
			for (const team of [match.home, match.away]) {
				const key = normalizedTeamName(team.name);
				const existing = teams.get(key);
				if (existing) {
					if (!existing.logo && team.logo) existing.logo = team.logo;
				} else {
					teams.set(key, { ...team, score: undefined });
				}
			}
		}
		events.push({
			id,
			name: sorted[0].eventName,
			status: eventStatus(sorted),
			startTime: sorted[0].startTime,
			endTime: sorted[sorted.length - 1].startTime,
			matches: sorted,
			teams: [...teams.values()],
			source: sorted[0].source,
			sourceUrl: sorted[0].sourceUrl,
		});
	}
	return events;
}

const STATUS_ORDER: Record<MatchStatus, number> = { live: 0, upcoming: 1, postponed: 2, completed: 3 };

function sortEvents(events: EsportsEvent[]): EsportsEvent[] {
	return [...events].sort((a, b) => {
		const byStatus = STATUS_ORDER[a.status] - STATUS_ORDER[b.status];
		if (byStatus !== 0) return byStatus;
		// 进行中/未开赛按最近的排前面，已结束按刚打完的排前面。
		return a.status === 'completed' ? b.endTime - a.endTime : a.startTime - b.startTime;
	});
}

// ---------------------------------------------------------------- 缓存

async function readCache(): Promise<TournamentsBundle | null> {
	const hit = await readCacheJson<TournamentsBundle>(CACHE_FILE, (value) => {
		const bundle = value as TournamentsBundle;
		return Array.isArray(bundle?.events) && bundle.events.length > 0;
	});
	return hit?.value ?? null;
}

function writeCache(bundle: TournamentsBundle): Promise<void> {
	return writeCacheFile(CACHE_FILE, JSON.stringify(bundle));
}

// ---------------------------------------------------------------- 缓存刷新

function sourceStatus(id: DataSource, ok: boolean, label?: string): DataSourceStatus {
	return { id, label: label ?? SOURCE_LABEL[id], ok };
}

/**
 * 记录本轮结果并原样返回。
 * 日历有四个返回点（正常、缓存刷新、种子兜底），集中在这一层上报，避免漏报。
 */
async function assemble(): Promise<TournamentsBundle> {
	const bundle = await assembleBundle();
	const allMatches = bundle.events.flatMap(event => event.matches);
	const lpMatches = allMatches.filter(match => match.source === 'liquipedia').length;
	const standalone = allMatches.filter(match => match.source === 'opendota').length;
	const events = bundle.events.length;
	const seedFallback = bundle.sources.some(source => source.id === 'seed');
	const history = getOpenDotaHistoryStatus();
	const state = calendarSourceState(bundle.calendarState, events, seedFallback);
	const sources = bundle.sources.map((source) => `${source.label}${source.ok ? '' : '（不可用）'}`).join(' / ');
	const time = (value?: string) => value ? value.slice(0, 16).replace('T', ' ') + ' UTC' : '尚未取得';
	const issues: string[] = [];
	if (bundle.calendarState === 'stale') issues.push('Liquipedia 主赛程本轮未抓到，正在使用 ' + time(bundle.calendarAt) + ' 的旧快照');
	if (bundle.calendarState === 'empty') issues.push('Liquipedia 主赛程与本地快照都没有可用数据');
	if (!bundle.sources.find(source => source.id === 'opendota')?.ok) issues.push('OpenDota 最新赛果索引已超过 30 分钟或尚未取得');
	if (!history.complete) {
		const why = history.reason === 'page-limit' ? `本轮已到 ${history.pagesFetched} 页上限`
			: history.reason === 'fetch-failed' ? '某页请求失败'
				: history.reason === 'invalid-page' ? '分页响应格式异常'
					: history.reason === 'stalled' ? '分页游标没有前进'
						: history.reason === 'no-head' ? '最新赛果页不可用'
							: '尚未完成接续';
		const resume = history.resumeCursor ? `，下次从比赛 #${history.resumeCursor} 之前继续` : '';
		issues.push(`OpenDota 90 天历史索引尚未完整（${why}${resume}），当前只展示已连续接上的片段`);
	}
	if (bundle.sources.some(source => source.id === 'seed')) issues.push('赛程已退回本地种子，需检查上游');
	await reportSource('tournaments', '赛事日历', state,
		`${events} 个赛事、${allMatches.length} 场（Liquipedia 系列 ${lpMatches}，OpenDota 单局 ${standalone}，进行中 ${bundle.live.length}）；Liquipedia 快照 ${time(bundle.calendarAt)}（${bundle.calendarState ?? '未知'}），OpenDota 赛果 ${time(bundle.resultsAt)}，90 天历史${history.complete ? '已完整接续' : '尚未完整接续'}；来源：${sources}`,
		{ warning: issues.length ? issues.join('；') : undefined,
			metrics: { events, liquipediaMatches: lpMatches, openDotaStandalone: standalone, live: bundle.live.length,
				calendarState: bundle.calendarState ?? 'unknown', calendarAt: bundle.calendarAt ?? null, resultsAt: bundle.resultsAt ?? null,
				degraded: bundle.degraded, seedFallback, historyComplete: history.complete,
				historyPagesFetched: history.pagesFetched, historyResumeCursor: history.resumeCursor, historyReason: history.reason } });
	return bundle;
}

async function verifiedGameIds(rows: EsportsMatch[]): Promise<Map<string, number[]>> {
	const result = new Map<string, number[]>();
	for (const row of rows) {
		if (row.source !== 'liquipedia') continue;
		const ids = await readVerifiedGameIds(row);
		if (ids.length) result.set(row.id, ids);
	}
	return result;
}

async function assembleBundle(): Promise<TournamentsBundle> {
	const nowSec = Math.floor(Date.now() / 1000);
	const offline = process.env.TOURNAMENTS_OFFLINE === '1';
	const [primary, live, history, cached] = await Promise.all([
		fetchLiquipediaMatches(),
		offline ? null : fetchOpenDotaLive().catch(() => null),
		recentGames(),
		readCache(),
	]);
	const calendarFromPrimary = primary.state === 'fresh' || primary.state === 'cache';
	const eventTiers = new Map<string, LeagueTierInfo>();
	let calendarMatches = primary.matches;
	if (calendarFromPrimary && !offline) {
		/*
		 * 补全整届赛事。主表是滚动窗口，一届赛事打了一周之后前面的对阵就滚出去了，
		 * 赛事页（含小组赛这类阶段子页）才是完整的。主表那份排前，赛事页只补历史缺失。
		 */
		if (calendarMatches.length > 0) {
			const pages = calendarMatches.map(liquipediaPagePath).filter(Boolean);
			let complete: EsportsMatch[] = [];
			try {
				complete = await fetchLiquipediaEventMatches(pages);
			} catch {
				// 上游抖动：继续用主表与旧缓存。
			}
			calendarMatches = [...calendarMatches, ...complete];
			try {
				const tiers = await fetchLiquipediaEventTiers(pages);
				for (const [page, info] of tiers) eventTiers.set(routeSlug(page), info);
			} catch {
				// 档位只是附加信息，失败不影响日历。
			}
		}
	}
	const prior = cached ? [...cached.events.flatMap(event => event.matches), ...(cached.live ?? [])] : [];
	const retentionCutoff = nowSec - 90 * 86400;
	const retained = prior.filter(match => match.source === 'liquipedia' && match.startTime >= retentionCutoff);
	// Liquipedia 主表缓存丢失但合并缓存里还有赛程时，页面应明确显示“旧快照”，不能写成尚未取得。
	const calendarState = primary.state === 'empty' && retained.length > 0 ? 'stale' : primary.state;
	// 主表过期时，上次合并结果里可能已有更新的赛事页记录；同 id 去重会优先更晚的赛况或更完整的比分。
	const calendar = calendarFromPrimary ? [...calendarMatches, ...retained] : [...retained, ...calendarMatches];
	const verified = await verifiedGameIds(calendar);
	const results = proResults(history.filter(row => row.start_time >= nowSec - 35 * 86400));
	const merged = mergeCalendar(calendar, [...results, ...(live ?? [])], nowSec, verified);
	const missing = new Map<string, import('./matchDraft').MatchDraftMiss>();
	/*
	 * 正式构建在生成静态路由前集中预取，详情页只读结果；单局明细每次构建限量新增，避免首轮超时和空页。
	 * dev 访问赛事页时不预热整个 200 场配额，OpenDota 独立单局仍保留在列表里，点开某场时详情路由只取该场。
	 */
	const drafts = IS_DEV ? new Map() : await loadMatchDrafts(merged, missing, { directGameBudget: offline ? 0 : DIRECT_GAME_PREFETCH_BUDGET });
	const visible = merged.filter(match => match.source === 'liquipedia' || match.status === 'live' ||
		(IS_DEV ? match.source === 'opendota' : drafts.has(match.id)));
	const events = sortEvents(buildEvents(visible.filter(match => !match.id.startsWith('od-live-'))));
	if (cached) applyEventTiers(events, tierMapOf(cached.events));
	applyEventTiers(events, eventTiers);
	const calendarAt = primary.at ? new Date(primary.at).toISOString() : cached?.calendarAt;
	const resultsAt = proFetchedAt ? new Date(proFetchedAt).toISOString() : undefined;
	const bundle: TournamentsBundle = {
		events: events.length ? events : sortEvents(seedEvents()),
		live: visible.filter(match => match.status === 'live'),
		updatedAt: [calendarAt, resultsAt].filter(Boolean).sort().pop() ?? '',
		calendarAt, resultsAt, calendarState,
		degraded: !calendarFromPrimary,
		sources: [sourceStatus('liquipedia', calendarFromPrimary), sourceStatus('opendota', !!proFetchedAt && Date.now() - proFetchedAt < 1800_000),
			...(events.length ? [] : [sourceStatus('seed', true)])],
	};
	const resultsAvailable = !!proFetchedAt && Date.now() - proFetchedAt < 1800_000;
	if (!offline && events.length && (calendarFromPrimary || resultsAvailable)) await writeCache(bundle);
	return bundle;
}

let bundlePromise: Promise<TournamentsBundle> | null = null;

/**
 * 把外链队标换成本站路径。
 *
 * 放在这里而不是各页面里：`MatchRow`、`/matches/[id]`、`/tournaments/[id]`、`/teams/[id]`
 * 四个地方都要队标，拿到的是同一批 `TeamRef`。在各页面上分别做一次等于同一张图检查四遍，
 * 而且一定会漏掉一处，漏掉的表现是"只有那个页面还在热链"。
 *
 * 只改**内存里这一份**：落进 `.cache/tournaments.json` 的仍是原始外链。那是数据缓存，
 * 混进构建产物路径之后，离线构建会拿到一堆 `dist/` 里其实没有的地址。
 *
 * 拿不到字节就保留原外链，和 `covers.ts` 一样——不会比改造前更差。
 */
async function localizeLogos(bundle: TournamentsBundle): Promise<TournamentsBundle> {
	/*
	 * 这里刻意**不去重**：一支队在 bundle 里是一堆各自独立的 `TeamRef` 对象（每场对阵两个），
	 * 而本地化只下一张。去重成"每队一个引用"的话，只有那一个对象被改写，同一支队在别的
	 * 对阵里的引用还留着外链——线上表现是一部分页面对了、另一部分还在热链。
	 * 做法是：交给 `localizeTeamLogos` 去重下载（它取最宽的那张），这里再把**每一个**引用
	 * 都指到同一个站内地址上。
	 *
	 * `event.teams` 也要收：那是 `buildEvents()` 按队名归并出来的**拷贝**（`{ ...team }`），
	 * 不是对阵里那些对象，漏掉它赛事页的「参赛队伍」那一栏就还是热链——实测漏过一次。
	 */
	const refs: TeamRef[] = [];
	for (const event of bundle.events) {
		refs.push(...event.teams);
		for (const match of event.matches) refs.push(match.home, match.away);
	}
	for (const match of bundle.live) refs.push(match.home, match.away);

	const local = await localizeTeamLogos(refs);
	for (const team of refs) {
		const path = local.get(team.id);
		if (path) team.logo = path;
		// 占位图不是这支队自己的队标，去掉，让页面退回首字母（判据见 `teamLogoSource.ts`）。
		else if (isPlaceholderLogo(team.logo)) delete team.logo;
	}

	return bundle;
}

/**
 * 取赛事数据。构建期多个页面（列表页、详情页的 getStaticPaths）会重复调用，
 * 这里用模块级 Promise 做单飞，保证一次构建只抓一轮。
 *
 * 单飞要盖住本地化这一步：`assemble()` 之后、任何页面拿到 bundle 之前必须已经换好路径，
 * 否则先渲染的那个页面会拿到外链、后渲染的拿到本地路径——同一轮构建两种结果。
 */
export function getTournaments(): Promise<TournamentsBundle> {
	bundlePromise ??= assemble().then(localizeLogos);
	return bundlePromise;
}
