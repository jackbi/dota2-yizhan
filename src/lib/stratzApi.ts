import path from 'node:path';
import { cacheFile as cachePath, readCacheJson, writeCacheFile } from './buildCache';
import { reportSource } from './dataHealth';
import { LANE_MIN_GAMES, LANE_POSITIONS, buildLaneSlice, type HeroLanes, type LaneData } from './draftLanes';
import type { HeroMatchups } from './draftMatchup';
import { dayInWeek, daysCoverWeek, previousStatWeek, weekAnchorSeconds, type StatWeek } from './metaWindow';
import { createPace } from './pace';
import { resolveStratzEndpoint } from './stratzEndpoint';
import { markStratzBuildRateLimited, stratzBuildRateLimited } from './stratzQuota';
import { byStartTime, draftFieldsComplete, incompleteDetailTtlSeconds } from './matchSeries.ts';

/**
 * STRATZ 数据层（api.stratz.com/graphql）。
 *
 * 分工：OpenDota 负责把日历里的队名解析成 Valve 队伍 id（它的队名索引命中率更高），
 * STRATZ 负责取 BP、选手明细与英雄数据——两者共用 Valve 的比赛 id 空间，
 * 所以同一场比赛可以无缝换源，而 STRATZ 的限速宽得多。
 *
 * 鉴权：需要 `STRATZ_TOKEN`（在 stratz.com/api 生成，有效期一年）。没有 token 或请求
 * 失败时不会联网，但有缓存就复用上次结果；完全拿不到数据时返回 null，调用方回落到
 * OpenDota 或直接不展示。
 *
 * 限速：响应头给出 8/秒、150/分、1500/时、15000/天。这份额度与运行时（个人战绩、
 * 攻略、复盘）共用。原先按 400ms 起一次可吃满 150/分，每 30 分钟一轮的重建一旦集中
 * 补数，同一分钟的访客请求就会被 429。现在把构建侧降到 750ms（约 80/分），给交互
 * 请求留出余量；调用方仍可并发等待响应，但请求起跑由这把锁依次放行。
 *
 * 请求头：接口前面挂着 Cloudflare，只对 `User-Agent: STRATZ_API`（官方文档指定的值）
 * 放行。实测浏览器 UA 与不带 UA 一律返回 "Just a moment..." 挑战页（HTTP 403），
 * 自造的应用名时好时坏——所以这个 UA 由 `stratzEndpoint.ts` 固定带上，不能改。
 */

const CACHE_DIR = path.join(process.cwd(), '.cache', 'stratz');
/** 离线构建只读缓存，不联网。 */
const OFFLINE = process.env.TOURNAMENTS_OFFLINE === '1';

/**
 * 直连官方，或走固定出口的中转——为什么需要中转写在 `stratzEndpoint.ts` 的注释里。
 * 构建机平时挂着代理，出口跟着代理组漂，所以这里的 token 与运行时的 token 最好都从中转走，
 * 只在确实有固定出口的机器上才直接用 `STRATZ_TOKEN`。
 */
const ENDPOINT = resolveStratzEndpoint({
	relayUrl: process.env.STRATZ_RELAY_URL,
	relayToken: process.env.STRATZ_RELAY_TOKEN,
	token: process.env.STRATZ_TOKEN,
});

/** 配了 token 才算"该有数据"：没有 token 时英雄区块是有意不展示，不是故障。 */
export function stratzConfigured(): boolean {
	return ENDPOINT.mode !== 'none';
}

/** 已结束的比赛与历史统计不会变，只有英雄数据需要定期刷新。 */
const HERO_META_TTL_SECONDS = 6 * 3600;
const MATCH_TTL_SECONDS = 30 * 24 * 3600;
const TEAM_MATCHES_TTL_SECONDS = 3600;

/** 英雄数据的分段：高分局最能反映版本强度。 */
export const HERO_META_BRACKET = 'DIVINE_IMMORTAL';
export const HERO_META_BRACKET_LABEL = '超凡入圣及以上';
/** 英雄数据的统计窗口长度（天）。窗口不是自然周，定义见 `metaWindow.ts`。 */
export const HERO_META_WINDOW_DAYS = 7;
/*
 * 窗口的「人话」说法，页面上直接用它，别再写成「近 N 天」。
 *
 * 上游按 **Unix 纪元对齐的 7 天桶**切窗（周四 00:00 UTC 为界），**不传 `week` 拿到的是当前
 * 那个还没走完的桶**。我们显式要上一整桶（见 `metaWindow.previousStatWeek`），所以：
 *
 * - 页面上不能说「近 7 天」（那是滚动窗口的说法）；
 * - 也不能说「自然周」（它不是按周一或周日切的）；
 * - 「上一完整统计周」是准确的：一整桶、且已经走完。
 *
 * 顺带记下另外两个源为什么天然对不上，免得下次又当成 bug 查一遍：STRATZ 自己的趋势页用的是
 * `winWeek` 字段（同一段位下与 `stats` 逐英雄平均差 1.8 个百分点、最大 8 个），OpenDota 的
 * `/heroes/public` 统计的是全部公开对局（含未校准与低分段），人群本身就不一样。
 */
export const HERO_META_WINDOW_LABEL = '上一个完整统计周';

// ---------------------------------------------------------------- 请求

const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

const MIN_INTERVAL_MS = 750;
/** 串行化限速，避免并发调用同时穿过限速窗口。 */
const pace = createPace(MIN_INTERVAL_MS);

interface GraphQLBody<T> {
	data?: T | null;
	errors?: unknown[];
}

/** 本轮成功联网查询的次数，用来区分"新抓的"和"吃缓存的"。 */
let networkFetches = 0;

export function stratzFetchCount(): number {
	return networkFetches;
}

/** 查询失败返回 null：对构建来说"这个区块没有数据"永远是可接受的降级。 */
async function query<T>(document: string, variables: Record<string, unknown>): Promise<T | null> {
	if (OFFLINE || ENDPOINT.mode === 'none') return null;
	if (stratzBuildRateLimited()) return null;
	for (let attempt = 0; attempt < 3; attempt += 1) {
		if (attempt > 0) await sleep(500 * attempt);
		await pace();
		// 等待期间另一条 STRATZ 入口可能已经收到 429 并停掉本轮构建。
		if (stratzBuildRateLimited()) return null;
		const controller = new AbortController();
		const timer = setTimeout(() => controller.abort(), 20_000);
		try {
			const res = await fetch(ENDPOINT.url, {
				method: 'POST',
				signal: controller.signal,
				headers: ENDPOINT.headers,
				body: JSON.stringify({ query: document, variables }),
			});
			// 429 立即熔断，不再把同一轮里剩下几十个查询继续打向已经见底的额度。
			if (res.status === 429) {
				markStratzBuildRateLimited();
				return null;
			}
			// 5xx 与 Cloudflare 的挑战页值得重试；同为 403 的鉴权失败是 JSON，重试没有意义。
			if (res.status >= 500) continue;
			if (res.status === 403 && (res.headers.get('content-type') ?? '').includes('text/html')) continue;
			if (!res.ok) return null;
			const body = (await res.json()) as GraphQLBody<T>;
			if (!body.data || body.errors?.length) return null;
			networkFetches += 1;
			return body.data;
		} catch {
			// 网络抖动，交给下一轮重试。
		} finally {
			clearTimeout(timer);
		}
	}
	return null;
}

// ---------------------------------------------------------------- 缓存

interface CacheEntry<T> {
	at: number;
	value: T;
}

async function readCache<T>(key: string): Promise<CacheEntry<T> | null> {
	const hit = await readCacheJson<CacheEntry<T>>(cachePath(CACHE_DIR, `${key}.json`), (value) =>
		typeof (value as CacheEntry<T>)?.at === 'number',
	);
	return hit?.value ?? null;
}

async function writeCache<T>(key: string, value: T): Promise<void> {
	await writeCacheFile(cachePath(CACHE_DIR, `${key}.json`), JSON.stringify({ at: Date.now(), value }));
}

/**
 * 缓存优先；请求失败时退回过期缓存（离线构建靠它拿到上次的结果）。
 *
 * TTL 可以按缓存内容给：比赛明细里 BP 是后补的，同一份数据"现在算新鲜、之后算过期"
 * 取决于它完不完整，见 `matchTtlSeconds`。
 *
 * **回退只在同一个键内**（同一份数据自己过期了还能用）。不要跨键回退，尤其是那些带统计窗口的
 * 键：`hero-stats:<窗口起点>` 一旦读不到就去读无后缀的 `hero-stats`，拿到的可能是**上一个桶**
 * 甚至**当前那个没走完的桶**（实测 1,040,817 场 vs 本窗口 1,763,328 场），而页面照样按
 * 「上一个完整统计周」渲染——那比"这一块不显示"错得更多。跨桶后的首轮构建上游要是失败，
 * 就让它空着，等下一轮构建（每小时一次）再取。
 */
async function cached<T>(
	key: string,
	ttlSeconds: number | ((value: T) => number),
	load: () => Promise<T | null>,
): Promise<T | null> {
	const hit = await readCache<T>(key);
	if (hit) {
		const ttl = typeof ttlSeconds === 'function' ? ttlSeconds(hit.value) : ttlSeconds;
		if (Date.now() - hit.at < ttl * 1000) return hit.value;
	}
	const fresh = await load();
	if (fresh !== null) {
		await writeCache(key, fresh);
		return fresh;
	}
	if (hit) return hit.value;
	return null;
}

// ---------------------------------------------------------------- 比赛明细

export interface StratzPickBan {
	heroId: number;
	isPick: boolean;
	order: number;
	isRadiant: boolean;
}

export interface StratzMatchPlayer {
	name: string;
	heroId: number;
	isRadiant: boolean;
	kills: number;
	deaths: number;
	assists: number;
}

export interface StratzMatch {
	matchId: number;
	startTime: number;
	durationSeconds: number;
	radiantTeamId: number | null;
	direTeamId: number | null;
	radiantWin: boolean | null;
	pickBans: StratzPickBan[];
	players: StratzMatchPlayer[];
}

interface RawPickBan {
	heroId?: number | null;
	isPick?: boolean | null;
	order?: number | null;
	isRadiant?: boolean | null;
}

interface RawMatchPlayer {
	steamAccountId?: number | null;
	steamAccount?: { name?: string | null } | null;
	heroId?: number | null;
	isRadiant?: boolean | null;
	kills?: number | null;
	deaths?: number | null;
	assists?: number | null;
}

interface RawMatch {
	id?: number | null;
	startDateTime?: number | null;
	durationSeconds?: number | null;
	radiantTeamId?: number | null;
	direTeamId?: number | null;
	didRadiantWin?: boolean | null;
	pickBans?: RawPickBan[] | null;
	players?: RawMatchPlayer[] | null;
}

const MATCH_DOCUMENT = `query Match($id: Long!) {
	match(id: $id) {
		id
		startDateTime
		durationSeconds
		radiantTeamId
		direTeamId
		didRadiantWin
		pickBans { heroId isPick order isRadiant }
		players { steamAccountId steamAccount { name } heroId isRadiant kills deaths assists }
	}
}`;

/** 队伍 id 为负数是 STRATZ 对未知队伍的表达，按"没有"处理。 */
const teamIdOrNull = (id: number | null | undefined): number | null =>
	typeof id === 'number' && id > 0 ? id : null;

function toMatch(raw: RawMatch): StratzMatch | null {
	if (!raw.id) return null;
	const pickBans: StratzPickBan[] = [];
	for (const entry of raw.pickBans ?? []) {
		if (typeof entry.heroId !== 'number') continue;
		pickBans.push({
			heroId: entry.heroId,
			isPick: Boolean(entry.isPick),
			order: entry.order ?? 0,
			isRadiant: Boolean(entry.isRadiant),
		});
	}
	const players: StratzMatchPlayer[] = [];
	for (const entry of raw.players ?? []) {
		if (typeof entry.heroId !== 'number') continue;
		players.push({
			name: entry.steamAccount?.name?.trim() || '匿名选手',
			heroId: entry.heroId,
			isRadiant: Boolean(entry.isRadiant),
			kills: entry.kills ?? 0,
			deaths: entry.deaths ?? 0,
			assists: entry.assists ?? 0,
		});
	}
	if (pickBans.length === 0 && players.length === 0) return null;
	return {
		matchId: raw.id,
		startTime: raw.startDateTime ?? 0,
		durationSeconds: raw.durationSeconds ?? 0,
		radiantTeamId: teamIdOrNull(raw.radiantTeamId),
		direTeamId: teamIdOrNull(raw.direTeamId),
		radiantWin: typeof raw.didRadiantWin === 'boolean' ? raw.didRadiantWin : null,
		pickBans,
		players,
	};
}

/**
 * 没有 BP 的明细按完赛时间分级缓存，而不是 30 天。
 *
 * 实测两件事：一是比赛刚打完就抓，STRATZ 常常先给回十个选手、pickBans 还是空的；
 * 二是这种空缺会在之后某次抓取里补上（本地缓存里一局 9 月 20 日抓的仍是空 BP，
 * 9 月 24 日再问同一局已经有 14 个禁用）。所以"缺 BP"不能当成结论缓存一个月。
 * 刚完赛 24 小时内每 30 分钟重查，其余每 2 小时重试；确实没有 BP 的老比赛不会每轮都问。
 */
function matchTtlSeconds(detail: StratzMatch): number {
	return draftFieldsComplete({ duration: detail.durationSeconds, radiantWin: detail.radiantWin,
		players: detail.players, picksBans: detail.pickBans })
		? MATCH_TTL_SECONDS
		: incompleteDetailTtlSeconds(detail.startTime, detail.durationSeconds, Math.floor(Date.now() / 1000));
}

/** 取一场比赛的 BP 与选手数据；取不到返回 null，由调用方回落到 OpenDota。 */
export function fetchMatchDetail(matchId: number): Promise<StratzMatch | null> {
	return cached<StratzMatch>(`match-${matchId}`, matchTtlSeconds, async () => {
		const data = await query<{ match: RawMatch | null }>(MATCH_DOCUMENT, { id: matchId });
		return data?.match ? toMatch(data.match) : null;
	});
}

// ---------------------------------------------------------------- 系列小局

/**
 * 系列关系的 TTL。
 *
 * 它缓存的是"这个系列**现在**有哪些小局"——一个随时间增长的量，所以不能跟着
 * `MATCH_TTL_SECONDS` 走 30 天：站点每 30 分钟重建一轮，只要在某轮抓到"第 1 局还在打"
 * 的那个瞬间，之后打完的局就再也不会出现在页面上（缓存键是 Valve 比赛 id，页面每次
 * 都落回同一个锚点）。一条查询而已，按重建频率刷新。
 */
const SERIES_TTL_SECONDS = 30 * 60;

interface RawSeriesMatch {
	id?: number | null;
	startDateTime?: number | null;
}

const SERIES_DOCUMENT = `query MatchSeries($id: Long!) {
	match(id: $id) {
		series {
			matches { id startDateTime }
		}
	}
}`;

/** 系列里的一局：只需要它是谁、什么时候开的——明细另取。 */
export interface StratzSeriesGame {
	id: number;
	startTime: number;
}

/**
 * 该场所属系列的全部小局（含它自己），按开始时间正序。
 *
 * 用 STRATZ 的 series 关系取，而不是靠"开赛时间接近"去猜同系列的其它小局：同一对队伍
 * 在同一天可能打两轮（小组赛 + 淘汰赛），按时间猜会把两轮混成一个系列。
 *
 * 连开始时间一起取回来是有用的：中间某局取不到明细时，后面那几局的"第几局"仍然要按
 * 系列的真实位次算，不能因为少了一局就往前顶。
 *
 * 不是系列赛、本场就是唯一一局、或 STRATZ 未配置/离线构建时返回空数组，
 * 调用方据此回落到"候选列表里时间相近的几场"。
 */
export async function fetchSeriesGames(matchId: number): Promise<StratzSeriesGame[]> {
	// 键带版本号：这份载荷一开始是 id 数组，后来改成 `{ id, startTime }`——**形状**变了不像
	// "缺个字段"那样能在读的时候兜底，老缓存会被当成新形状用（每个元素取不出 id，整个系列就
	// 白取了）。改动形状时必须换键，见 `docs/data-sources.md` 里「缓存存的是解析后的对象」。
	const games = await cached<StratzSeriesGame[]>(`series-v2-${matchId}`, SERIES_TTL_SECONDS, async () => {
		const data = await query<{ match: { series: { matches: RawSeriesMatch[] | null } | null } | null }>(
			SERIES_DOCUMENT,
			{ id: matchId },
		);
		// 请求失败（含未配置 token 与离线构建）：交给下次再试，不落缓存，但 `cached` 仍会
		// 退回过期缓存——离线构建照样能拿到上一次的系列关系。
		if (!data) return null;
		// 查到了但没有系列（或只有它自己）：这也是结论，缓存下来免得每次重建都问一遍。
		return (data.match?.series?.matches ?? [])
			.filter((row): row is { id: number; startDateTime?: number | null } => typeof row.id === 'number' && row.id > 0)
			.map((row) => ({ id: row.id, startTime: row.startDateTime ?? 0 }));
	});

	return games ? byStartTime(games) : [];
}

// ---------------------------------------------------------------- 队伍比赛

export interface StratzTeamMatch {
	matchId: number;
	startTime: number;
	radiantTeamId: number | null;
	direTeamId: number | null;
}

interface RawTeamMatch {
	id?: number | null;
	startDateTime?: number | null;
	radiantTeamId?: number | null;
	direTeamId?: number | null;
}

const TEAM_MATCHES_DOCUMENT = `query TeamMatches($id: Int!, $from: Long!, $to: Long!, $skip: Int!) {
	team(teamId: $id) {
		matches(request: { startDateTime: $from, endDateTime: $to, take: 50, skip: $skip }) {
			id
			startDateTime
			radiantTeamId
			direTeamId
		}
	}
}`;

// 以赛程所在周为中心，两端各留半天给延迟开赛和跨日系列。
export async function fetchTeamMatches(teamId: number, at: number): Promise<StratzTeamMatch[]> {
	const week = 7 * 86400;
	const bucket = Math.floor(at / week) * week;
	const from = bucket - 43200;
	const to = bucket + week + 43200;
	const key = `team-week-${teamId}-${bucket}`;
	const rows = await cached<StratzTeamMatch[]>(key, TEAM_MATCHES_TTL_SECONDS, async () => {
		const list: RawTeamMatch[] = [];
		for (let skip = 0; skip < 150; skip += 50) {
			const data = await query<{ team: { matches: RawTeamMatch[] | null } | null }>(TEAM_MATCHES_DOCUMENT, { id: teamId, from, to, skip });
			const page = data?.team?.matches;
			if (!page) return null;
			list.push(...page);
			if (page.length < 50) break;
		}
		return list
			.filter((entry) => entry.id && entry.startDateTime)
			.map((entry) => ({
				matchId: entry.id as number,
				startTime: entry.startDateTime as number,
				radiantTeamId: teamIdOrNull(entry.radiantTeamId),
				direTeamId: teamIdOrNull(entry.direTeamId),
			}));
	});
	return rows ?? [];
}

// ---------------------------------------------------------------- 队伍资料

export interface StratzTeamInfo {
	id: number;
	name: string;
	tag: string | null;
}

const TEAM_INFO_TTL_SECONDS = 30 * 24 * 3600;

const TEAM_INFO_DOCUMENT = `query TeamInfo($id: Int!) {
	team(teamId: $id) {
		id
		name
		tag
	}
}`;

/**
 * 按 Valve 队伍 id 读取 STRATZ 保存的准确队名。
 *
 * OpenDota 的队名索引覆盖不到大量青训队和业余队，但已经识别出的对手赛程里常常有它们的
 * 队伍 id。这里只做“id → 准确名称”的查询，再由调用方与赛事页队名做严格同名核对；
 * **不使用 `stratz.search` 做模糊匹配**，因为实测它会把无关队伍排到前面。
 */
export async function fetchTeamInfo(teamId: number): Promise<StratzTeamInfo | null> {
	if (!Number.isInteger(teamId) || teamId <= 0) return null;
	return cached<StratzTeamInfo>(`team-info-${teamId}`, TEAM_INFO_TTL_SECONDS, async () => {
		const data = await query<{ team: { id?: number | null; name?: string | null; tag?: string | null } | null }>(
			TEAM_INFO_DOCUMENT,
			{ id: teamId },
		);
		const team = data?.team;
		const name = team?.name?.trim() ?? '';
		if (!team?.id || team.id !== teamId || !name) return null;
		return { id: teamId, name, tag: team.tag?.trim() || null };
	});
}

// ---------------------------------------------------------------- 英雄数据

export interface HeroPositionStat {
	/** 1–5，对应一号位到五号位。 */
	position: number;
	matches: number;
	wins: number;
	kills: number;
	deaths: number;
	assists: number;
}

export interface HeroMetaEntry {
	matches: number;
	wins: number;
	/**
	 * 被禁用场次。**整段覆盖不全时是 `null`**——这一列宁可显示「没有数据」，
	 * 也不要印一个 0：0 是"这一周真的没人禁它"这个正常数字的样子。
	 */
	bans: number | null;
	positions: HeroPositionStat[];
}

export interface HeroMeta {
	week: StatWeek;
	updatedAt: string;
	bracketLabel: string;
	windowDays: number;
	/** key 为 Valve 英雄 id，与站内英雄页一致。 */
	heroes: Map<number, HeroMetaEntry>;
}

interface RawPositionStat {
	heroId?: number | null;
	position?: string | null;
	matchCount?: number | null;
	winCount?: number | null;
	kills?: number | null;
	deaths?: number | null;
	assists?: number | null;
}

interface RawBanStat {
	heroId?: number | null;
	day?: number | null;
	matchCount?: number | null;
}

const HERO_STATS_DOCUMENT = `query HeroStats($bracket: [RankBracketBasicEnum], $week: Long) {
	heroStats {
		stats(bracketBasicIds: $bracket, groupByPosition: true, week: $week) {
			heroId
			position
			matchCount
			winCount
			kills
			deaths
			assists
		}
	}
}`;

/**
 * 禁用数据。
 *
 * STRATZ 的这个字段要求传 heroId，但实测它并不生效（传 1 与传 100 返回同一份
 * "全部英雄按天分组的禁用数"）。所以这里只当它是"全英雄每日禁用表"来用，并在
 * 解析后校验覆盖的英雄数，万一将来变成真的按 heroId 过滤，就整体放弃禁用数据，
 * 而不是把某个英雄的数字当成所有人的。
 *
 * 两个参数上的坑，都实测过：
 *
 * - **`day` 是死的**：传 `now`、`now - 10 天`、`now - 14 天`，返回的 10 个日桶一模一样
 *   （20716~20725）。所以没法"只要某一段"，只能用 `take` 决定要多少天。
 * - **默认只给 10 天**，而我们的窗口最坏要往前 13 天（上一桶的起点）→ 周四~周日构建时
 *   窗口头部会没有数据行、禁用数静默少算。`take: 20` 实测能拿满 20 天，留足余量。
 *
 * 日桶是 **UTC 日**（`day` 就是"1970-01-01 起的天数"，凌晨那桶明显不满）。
 */
/** 日桶最多要几天。窗口最远 13 天前，20 天留余量（实测 `take: 20` 返回 20 天）。 */
const BAN_TAKE_DAYS = 20;

const HERO_BANS_DOCUMENT = `query HeroBans($bracket: [RankBracketBasicEnum], $day: Int!) {
	heroStats {
		banDay(heroId: 1, day: $day, bracketBasicIds: $bracket, groupByDay: true, take: ${BAN_TAKE_DAYS}) {
			heroId
			day
			matchCount
		}
	}
}`;

const BAN_COVERAGE_MIN_HEROES = 50;

const POSITION_RE = /^POSITION_([1-5])$/;

function buildHeroMeta(statRows: RawPositionStat[], banRows: RawBanStat[], week: StatWeek, sampledAt: number, bracketLabel: string): HeroMeta | null {
	const heroes = new Map<number, HeroMetaEntry>();
	for (const row of statRows) {
		if (typeof row.heroId !== 'number') continue;
		let entry = heroes.get(row.heroId);
		if (!entry) {
			entry = { matches: 0, wins: 0, bans: null, positions: [] };
			heroes.set(row.heroId, entry);
		}
		const matches = row.matchCount ?? 0;
		entry.matches += matches;
		entry.wins += row.winCount ?? 0;
		const position = POSITION_RE.exec(row.position ?? '');
		if (position) {
			entry.positions.push({
				position: Number(position[1]),
				matches,
				wins: row.winCount ?? 0,
				kills: row.kills ?? 0,
				deaths: row.deaths ?? 0,
				assists: row.assists ?? 0,
			});
		}
	}
	if (heroes.size === 0) return null;

	const banHeroes = new Set(banRows.map((row) => row.heroId).filter((id): id is number => typeof id === 'number'));
	/*
	 * 覆盖性先验一遍，不能只靠 `take: 20` 这个字面量。
	 *
	 * `take` 一旦被上游忽略、或者那边改了排序，窗口里就会缺几天——而累加本身是静默的：
	 * 缺哪儿少哪儿，页面上只表现为禁用数偏小，没有任何报错。
	 *
	 * 缺一天就整块不算：这一列宁可不给数字，也不要给一个看着正常的少算值。而「不给数字」
	 * 必须是 `null`、由页面渲染成「—」——**不能是 0**：0 正好是"这一周真的没人禁它"的样子，
	 * 印出去比偏小的数字还像真的（英雄页原先就是这么印的）。
	 */
	const banDays = banRows.map((row) => row.day).filter((day): day is number => typeof day === 'number');

	if (banHeroes.size >= BAN_COVERAGE_MIN_HEROES && daysCoverWeek(banDays, week)) {
		/*
		 * 裁进与出场 / 胜率**同一个**窗口。
		 *
		 * 这里曾经踩过两次：先是"今天往前 7 天"的滚动窗口（与标签那个窗口差着几天），改成自然周之后
		 * 又遇上"上游只给 10 天、窗口最远要 13 天"——周四到周日构建时窗口头部没有数据行，禁用数会
		 * **静默少算**。现在两头都对齐：窗口来自 `metaWindow`，天数由 `take: 20` 保证够用。
		 */
		for (const row of banRows) {
			if (typeof row.heroId !== 'number' || typeof row.day !== 'number' || !dayInWeek(row.day, week)) continue;
			const entry = heroes.get(row.heroId);
			if (entry) entry.bans = (entry.bans ?? 0) + (row.matchCount ?? 0);
		}
	}

	for (const entry of heroes.values()) entry.positions.sort((a, b) => a.position - b.position);

	return {
		week,
		updatedAt: new Date(sampledAt).toISOString(),
		bracketLabel,
		windowDays: HERO_META_WINDOW_DAYS,
		heroes,
	};
}

let heroMetaPromise: Promise<HeroMeta | null> | null = null;

/**
 * 上一个完整统计周的英雄出场/胜率/禁用（窗口定义与三个消费方见 `metaWindow.ts`）。构建期多个页面共用一次请求。
 * 拿不到就返回 null，页面整块不展示。
 */
export function fetchHeroMeta(): Promise<HeroMeta | null> {
	heroMetaPromise ??= (async () => {
		const before = networkFetches;
		/*
		 * 窗口先算一次，三处共用（stats 的 `week`、banDay 的裁剪、缓存键）。
		 *
		 * 缓存键带上窗口起点：跨过桶边界时旧键里的数据属于上一个桶，不该拿来当这一轮的窗口
		 * （TTL 只有 6 小时，但边界前后差几小时就会串）。旧键交给 `cachePrune`（180 天）清。
		 * 也**不要**在新键读不到时回退到旧键：那正是"把上一个桶的数字贴上本窗口的标签"
		 * （见 `cached` 的说明与禁用数那条同一条原则）。
		 */
		const week = previousStatWeek(Date.now());
		const windowKey = String(week.startMs);
		const statRows = await cached<RawPositionStat[]>(`hero-stats:${windowKey}`, HERO_META_TTL_SECONDS, async () => {
			const data = await query<{ heroStats: { stats: RawPositionStat[] | null } }>(HERO_STATS_DOCUMENT, {
				bracket: [HERO_META_BRACKET],
				week: weekAnchorSeconds(week),
			});
			const rows = data?.heroStats?.stats;
			return rows && rows.length > 0 ? rows : null;
		});
		if (!statRows || statRows.length === 0) {
			await reportSource(
				'stratz-hero',
				'STRATZ 英雄数据',
				'empty',
				// 只配了一半（有 URL 没 token，或反过来）时 `ENDPOINT.problem` 写得明明白白，
				// 别一律说成"未配置"——照着这句日志去查会往错的方向找（docs/deploy.md 有这条要求）。
				ENDPOINT.mode !== 'none'
					? '请求未拿到数据（限流、挑战页或接口异常）'
					: (ENDPOINT.problem ?? '未配置 STRATZ_TOKEN / STRATZ_RELAY_URL'),
			);
			return null;
		}

		const banRows =
			(await cached<RawBanStat[]>(`hero-bans:${windowKey}`, HERO_META_TTL_SECONDS, async () => {
				const data = await query<{ heroStats: { banDay: RawBanStat[] | null } }>(HERO_BANS_DOCUMENT, {
					bracket: [HERO_META_BRACKET],
					// `day` 实测不生效（传什么返回的日桶都一样），只起"给个整数"的作用；
					// 真正的窗口裁剪在 `buildHeroMeta` 里按 UTC 日序号做。
					day: Math.floor(Date.now() / 1000),
				});
				const rows = data?.heroStats?.banDay;
				return rows && rows.length > 0 ? rows : null;
			})) ?? [];

		const sample = await readCache<RawPositionStat[]>(`hero-stats:${windowKey}`);
		const meta = buildHeroMeta(statRows, banRows, week, sample?.at ?? Date.now(), HERO_META_BRACKET_LABEL);
		if (meta) {
			await reportSource(
				'stratz-hero',
				'STRATZ 英雄数据',
				networkFetches > before ? 'fresh' : 'cache',
				`${meta.heroes.size} 个英雄，联网抓取 ${networkFetches - before} 次`,
			);
		}
		return meta;
	})();
	return heroMetaPromise;
}

// 只有英雄图鉴需要额外分段和环比。沿用默认榜单的缓存键，避免影响 BP 和详情页。
const brackets = [
	[HERO_META_BRACKET, HERO_META_BRACKET_LABEL],
	['LEGEND_ANCIENT', '传奇 / 万古流芳'],
	['CRUSADER_ARCHON', '中军 / 统帅'],
	['HERALD_GUARDIAN', '先锋 / 卫士'],
] as const;

export async function fetchTrends(meta: HeroMeta) {
	const result = [];
	const last = previousStatWeek(meta.week.startMs);
	for (const [bracket, label] of brackets) {
		const suffix = bracket === HERO_META_BRACKET ? '' : '-' + bracket;
		const stats = async (week: StatWeek) => {
			const key = `hero-stats${suffix}:${week.startMs}`;
			const rows = await cached<RawPositionStat[]>(key, HERO_META_TTL_SECONDS, async () => {
				const data = await query<{ heroStats: { stats: RawPositionStat[] } }>(HERO_STATS_DOCUMENT,
					{ bracket: [bracket], week: weekAnchorSeconds(week) });
				return data?.heroStats?.stats?.length ? data.heroStats.stats : null;
			});
			if (!rows) return null;
			const bans = week === last ? [] : await cached<RawBanStat[]>(`hero-bans${suffix}:${week.startMs}`, HERO_META_TTL_SECONDS, async () => {
				const data = await query<{ heroStats: { banDay: RawBanStat[] } }>(HERO_BANS_DOCUMENT,
					{ bracket: [bracket], day: Math.floor(Date.now() / 1000) });
				return data?.heroStats?.banDay?.length ? data.heroStats.banDay : null;
			});
			return buildHeroMeta(rows, bans ?? [], week, (await readCache(key))?.at ?? Date.now(), label);
		};
		const current = suffix ? await stats(meta.week) : meta;
		if (!current) continue;
		const previous = await stats(last);
		const totals = (entry?: HeroMetaEntry) => [entry, ...Array.from({ length: 5 }, (_, i) =>
			entry?.positions.find(p => p.position === i + 1))].map(p => p ? [p.matches, p.wins] : null);
		result.push({
			label, updatedAt: current.updatedAt,
			rows: [...current.heroes].map(([id, entry]) => ({
				id, now: totals(entry), prior: totals(previous?.heroes.get(id)), bans: entry.bans,
			})),
		});
	}
	return result;
}

// ---------------------------------------------------------------- 英雄对位（克制）

/**
 * 对位数据的场次门槛。
 *
 * 原来是「场次 ≥500 **且** 偏差 ≥4%」，两道一起把数据筛没了：实测（超凡入圣分段、10 个英雄、
 * 1260 条对手行）够 500 场的只有 51 条，再叠偏差 ≥4% 只剩 16 条；全池 127 个英雄去重后
 * 就 79 对，而且**没有任何一对过 1000 场**——那个分段下每对的样本天然就小。
 * 结果是对位这一项在建议里几乎不出声，复盘里的「对位偏差」常年显示 0.0%。
 *
 * 现在只留场次门槛，取 200：
 * - 200 场的胜率标准误是 ±3.5%（p=0.5），比它更小的样本不值得当依据，再大又会把数据筛没；
 * - **不再按偏差筛**。留下的是"明显克制/明显被克制"的那一小撮时，平均值会系统性偏向极端
 *   （第一版复盘跑出 ±48 个百分点，一半原因是重复计算，另一半就是这个偏差）。现在收
 *   接近五五开的对位一起进来，平均值才是这套阵容真实的平均对位强度。
 */
export const MATCHUP_MIN_GAMES = 200;
/** 对位数据按周滚动，一天一次足够，也少给中转添麻烦。 */
const MATCHUP_TTL_SECONDS = 24 * 3600;
/** 一次查几个英雄。实测接口支持 heroIds 数组，10 个一批，127 个英雄只发 13 次请求。 */
const MATCHUP_CHUNK = 10;

// 数据形状与查询放在 draftMatchup 里：那一层要同时给构建期和浏览器用，不能带 Node 依赖。
export type { HeroMatchups };

export interface HeroMatchupData {
	pairs: HeroMatchups;
	/** 留存的对位数，页面上用来说明覆盖面。 */
	pairCount: number;
}

interface RawMatchupHero {
	heroId?: number | null;
	vs?: { heroId2?: number | null; matchCount?: number | null; winCount?: number | null }[] | null;
}

/**
 * `bracketBasicIds` 用与英雄页相同的高分局口径；`winCount` 是**所查英雄**的胜场
 * （实测：单英雄 126 个对位的 winCount 之和等于它的总胜率乘总场次，误差在万分之几）。
 */
const MATCHUP_DOCUMENT = `query Matchups($heroIds: [Short], $bracket: [RankBracketBasicEnum], $take: Int) {
	heroStats {
		matchUp(heroIds: $heroIds, bracketBasicIds: $bracket, take: $take) {
			heroId
			vs { heroId2 matchCount winCount }
		}
	}
}`;

let matchupPromise: Promise<HeroMatchupData | null> | null = null;

/**
 * 取英雄对位数据，构建期一次。
 *
 * 缓存键带上英雄集合的规模与首尾 id：英雄池变了（新英雄上线）就重新抓，否则复用当天的结果。
 * 单飞，一次构建只跑一轮。
 */
export function fetchHeroMatchups(heroIds: readonly number[]): Promise<HeroMatchupData | null> {
	matchupPromise ??= (async () => {
		const ids = [...new Set(heroIds)].filter((id) => Number.isInteger(id) && id > 0).sort((a, b) => a - b);
		if (ids.length === 0) return null;
		const before = networkFetches;
		/*
		 * 缓存键里带上门槛：门槛改过之后，旧口径的结果还在缓存里躺着（TTL 一天），
		 * 不在键里区分就会照样读回来——数字变了却查不出原因，正是最难查的那种。
		 */
		const key = `hero-matchups-v2-${ids.length}-${ids[0]}-${ids[ids.length - 1]}-${MATCHUP_MIN_GAMES}`;

		const data = await cached<HeroMatchupData>(key, MATCHUP_TTL_SECONDS, async () => {
			const pairs: HeroMatchups = {};
			for (let index = 0; index < ids.length; index += MATCHUP_CHUNK) {
				const chunk = ids.slice(index, index + MATCHUP_CHUNK);
				const result = await query<{ heroStats: { matchUp: RawMatchupHero[] | null } }>(MATCHUP_DOCUMENT, {
					heroIds: chunk,
					bracket: [HERO_META_BRACKET],
					take: 200,
				});
				for (const hero of result?.heroStats?.matchUp ?? []) {
					const a = hero.heroId;
					if (typeof a !== 'number') continue;
					for (const row of hero.vs ?? []) {
						const b = row.heroId2;
						const games = row.matchCount ?? 0;
						const wins = row.winCount ?? 0;
						if (typeof b !== 'number' || a === b || games < MATCHUP_MIN_GAMES) continue;
						const rate = wins / games;
						const [low, high] = a < b ? [a, b] : [b, a];
						const lowRate = a < b ? rate : 1 - rate;
						const pairKey = `${low}-${high}`;
						const existing = pairs[pairKey];
						// 两个方向都查到同一条对位时以样本大的那次为准。
						if (!existing || games > existing[0]) pairs[pairKey] = [games, Number(lowRate.toFixed(3))];
					}
				}
			}
			const pairCount = Object.keys(pairs).length;
			return pairCount > 0 ? { pairs, pairCount } : null;
		});

		if (!data) {
			await reportSource('stratz-matchup', 'STRATZ 英雄对位', 'empty', '请求未拿到数据（限流、挑战页或接口异常）');
			return null;
		}
	await reportSource(
			'stratz-matchup',
			'STRATZ 英雄对位',
			networkFetches > before ? 'fresh' : 'cache',
			`${data.pairCount} 个对位（场次 ≥ ${MATCHUP_MIN_GAMES}）`,
		);
		return data;
	})();
	return matchupPromise;
}

// ---------------------------------------------------------------- 时间曲线（前中后期）

/**
 * 曲线取哪两个切点：5 分钟与 35 分钟。
 *
 * `groupByTime` 返回的是**累计口径**（所有打到该分钟的对局），所以绝对值不是"前五分钟的表现"，
 * 而是"这场打到至少 N 分钟时这个英雄的胜率"。两点相减才是我们要的：
 * 拖得越久越强，还是越拖越弱。
 */
const TIMELINE_EARLY_MINUTE = 5;
const TIMELINE_LATE_MINUTE = 35;
/** 切点上的样本下限：低于这个数就当这个英雄没有可用曲线。 */
const TIMELINE_MIN_MATCHES = 500;
const TIMELINE_TTL_SECONDS = 6 * 3600;

/** 英雄 id → [5 分钟切点胜率, 35 分钟切点胜率]。 */
export type HeroTimeline = Map<number, [number, number]>;

interface RawTimelineRow {
	heroId?: number | null;
	time?: number | null;
	matchCount?: number | null;
	winCount?: number | null;
}

/*
 * `week` 与 `stats` / `laneOutcome` 一样要显式传，否则拿到的是**当前那个没走完的桶**。
 *
 * 实测（2026-09-29）：不传 week 全池 57,289,847 场，传上一桶的锚点是 91,082,833 场；
 * 127 个英雄两边的切点都过得了 `TIMELINE_MIN_MATCHES`（所以曲线不会整条消失），但 5 分钟
 * 切点的胜率均值差 0.57 个百分点（49.76% → 50.33%），单英雄的差更大——而前/中/后期判定
 * 就是拿这两个切点在比，窗口必须与号位胜率一致。
 */
const TIMELINE_DOCUMENT = `query HeroTimeline($bracket: [RankBracketBasicEnum], $week: Long) {
	heroStats {
		stats(bracketBasicIds: $bracket, groupByTime: true, week: $week) {
			heroId
			time
			matchCount
			winCount
		}
	}
}`;

let timelinePromise: Promise<HeroTimeline | null> | null = null;

/**
 * 全部英雄的时间曲线，构建期一次。拿不到就返回 null，打分里就不算时间这一项。
 */
export function fetchHeroTimeline(): Promise<HeroTimeline | null> {
	timelinePromise ??= (async () => {
		const before = networkFetches;
		// 窗口与 `fetchHeroMeta` / `fetchHeroLanes` 同源（`metaWindow`），也写进缓存键。
		const week = previousStatWeek(Date.now());
		const rows = await cached<RawTimelineRow[]>(`hero-timeline:${week.startMs}`, TIMELINE_TTL_SECONDS, async () => {
			const data = await query<{ heroStats: { stats: RawTimelineRow[] | null } }>(TIMELINE_DOCUMENT, {
				bracket: [HERO_META_BRACKET],
				week: weekAnchorSeconds(week),
			});
			const list = data?.heroStats?.stats;
			return list && list.length > 0 ? list : null;
		});
		if (!rows || rows.length === 0) {
			await reportSource('stratz-timeline', 'STRATZ 时间曲线', 'empty', '请求未拿到数据（限流、挑战页或接口异常）');
			return null;
		}

		const pick = (list: RawTimelineRow[], minute: number): [number, number] | null => {
			// 取最接近该分钟的切点（接口给的是逐分钟 0..35）。
			let best: RawTimelineRow | null = null;
			for (const row of list) {
				if (typeof row.time !== 'number' || typeof row.matchCount !== 'number' || row.matchCount <= 0) continue;
				if (row.matchCount < TIMELINE_MIN_MATCHES) continue;
				if (!best || Math.abs(row.time - minute) < Math.abs((best.time ?? 0) - minute)) best = row;
			}
			if (!best || typeof best.matchCount !== 'number' || best.matchCount <= 0) return null;
			return [best.winCount ?? 0, best.matchCount];
		};

		const byHero = new Map<number, RawTimelineRow[]>();
		for (const row of rows) {
			if (typeof row.heroId !== 'number') continue;
			const bucket = byHero.get(row.heroId);
			if (bucket) bucket.push(row);
			else byHero.set(row.heroId, [row]);
		}

		const out: HeroTimeline = new Map();
		for (const [heroId, list] of byHero) {
			const early = pick(list, TIMELINE_EARLY_MINUTE);
			const late = pick(list, TIMELINE_LATE_MINUTE);
			if (!early || !late) continue;
			out.set(heroId, [Number((early[0] / early[1]).toFixed(3)), Number((late[0] / late[1]).toFixed(3))]);
		}
		if (out.size === 0) return null;

		await reportSource(
			'stratz-timeline',
			'STRATZ 时间曲线',
			networkFetches > before ? 'fresh' : 'cache',
			`${out.size} 个英雄的 ${TIMELINE_EARLY_MINUTE} / ${TIMELINE_LATE_MINUTE} 分钟切点（切点样本 ≥ ${TIMELINE_MIN_MATCHES}）`,
		);
		return out;
	})();
	return timelinePromise;
}

// ---------------------------------------------------------------- 线上对位（谁在线上打谁 / 和谁走一路）

/**
 * `heroStats.laneOutcome` 的整池取数。
 *
 * 三个与直觉不同的地方，都是实测出来的：
 *
 * 1. **不带 `heroId` 就返回全部英雄**（15,808 行、一百万场），所以「127 个英雄要 127 次请求」
 *    是错的——真正的成本是 `2 个方向 × 5 个号位 = 10 次`，缓存一天，构建期完全吃得下。
 * 2. **不带 `positionIds` 时只给一号位**，不是「全部号位」。所以五个号位要逐个问，
 *    每次约 1.4MB / 7,000–9,000 行。
 * 3. `isWith` 是必填参数：`false` 是线上的**对手**，`true` 是**同一条线上的搭档**。
 *    行形状完全一样，所以整理逻辑共用一份（`buildHeroLanes`）。
 *
 * 4. **`week` 和 `stats` 一样要显式传**。实测（2026-09-29）：不传 `week` 时 `laneOutcome` 给的是
 *    **当前那个没走完的桶**（一号位全池 689,028 场），显式传上一桶的锚点才是完整周
 *    （1,121,659 场、10,250 行）。同一个页面上「线上对位」与「号位胜率」必须是同一个窗口，
 *    否则对比表里的净对线与它旁边的胜率差着一个残缺周。
 *
 * 数据本身是「某英雄打某号位时，线上遇到的对手/搭档」，与 `heroStats.matchUp`（整局、不分路）
 * 是两回事，别混用。按 `LANE_MIN_GAMES` 裁剪后实测 11,623（对手）+ 5,221（搭档）格 / 约 330KB
 * （2026-09-29，完整周口径），单独出一份静态 JSON。
 */
const LANE_TTL_SECONDS = 24 * 3600;

interface RawLaneRow {
	heroId1?: number | null;
	heroId2?: number | null;
	position?: string | null;
	matchCount?: number | null;
	winCount?: number | null;
	lossCount?: number | null;
}

const LANE_DOCUMENT = `query HeroLanes($isWith: Boolean!, $positions: [MatchPlayerPositionType], $week: Long) {
	heroStats {
		laneOutcome(isWith: $isWith, bracketBasicIds: [${HERO_META_BRACKET}], positionIds: $positions, week: $week) {
			heroId1
			heroId2
			position
			matchCount
			winCount
			lossCount
		}
	}
}`;

let lanesPromise: Promise<LaneData | null> | null = null;

/**
 * 全池的线上对位。拿不到（没有 token、上游挂了）就返回 null，页面与打分里都当「没有这一项」，
 * 不与整局对位互相顶替——两者的口径不同，混用等于把两件事加在一起。
 */
export function fetchHeroLanes(): Promise<LaneData | null> {
	lanesPromise ??= (async () => {
		const before = networkFetches;
		// 窗口与 `fetchHeroMeta` 同源（`metaWindow`），并且写进缓存键：两者必须是同一个桶。
		const week = previousStatWeek(Date.now());
	const data = await cached<LaneData>(`hero-lanes-v4:${week.startMs}`, LANE_TTL_SECONDS, async () => {
		/*
		 * 一个方向：五个号位各问一次，按**请求的号位**建表。
		 *
		 * 不能用行里的 `position`：批量查询时那个字段永远是 `POSITION_1`（见 `buildLaneSlice`）。
		 * 缓存键跟着口径升级：`hero-lanes` 是那份落错号位的表，`v2` 的分母是没记结果的
		 * `matchCount`（把净对线稀释了约 13%），`v3` 才是「记了结果的场次」，
		 * `v4` 起把统计窗口一起写进键（不传 week 拿到的是当前那个没走完的桶）。
		 */
		const collect = async (isWith: boolean): Promise<HeroLanes> => {
			const out: HeroLanes = {};
			for (const position of LANE_POSITIONS) {
				const one = await query<{ heroStats: { laneOutcome: RawLaneRow[] | null } }>(LANE_DOCUMENT, {
					isWith,
					positions: [`POSITION_${position}`],
					week: weekAnchorSeconds(week),
				});
				const list = one?.heroStats?.laneOutcome;
				if (!list) return {};
				Object.assign(out, buildLaneSlice(list, position));
			}
			return out;
		};
		// 先对手后搭档：任一步拿不到就整份不算数，免得页面拿到半份数据还以为覆盖率高。
		const vs = await collect(false);
		const withLanes = await collect(true);
		if (Object.keys(vs).length === 0 || Object.keys(withLanes).length === 0) return null;
		return { vs, with: withLanes };
	});
		if (!data) {
			await reportSource('stratz-lanes', 'STRATZ 线上对位', 'empty', '请求未拿到数据（限流、挑战页或接口异常）');
			return null;
		}
		await reportSource(
			'stratz-lanes',
			'STRATZ 线上对位',
			networkFetches > before ? 'fresh' : 'cache',
			`线上对手 ${Object.keys(data.vs).length.toLocaleString('zh-CN')} 格 / 同路搭档 ${Object.keys(data.with).length.toLocaleString('zh-CN')} 格（每格 ≥ ${LANE_MIN_GAMES} 场）`,
		);
		return data;
	})();
	return lanesPromise;
}
