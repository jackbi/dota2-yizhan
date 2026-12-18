import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { readRawJson, writeCacheFile } from './buildCache';
import type { EsportsMatch, TeamRef } from '../data/types';
import { reportSource } from './dataHealth';
import {
	MATCH_WINDOW_SECONDS,
	fetchMatchDetail as fetchOpenDotaMatch,
	findPairMatches,
	getHeroMap,
	openDotaFetchCount,
	resolveTeam,
} from './opendota';
import type { HeroInfo, OdMatchDetail, OdTeam } from './opendota';
import { fetchMatchDetail as fetchStratzMatch, fetchSeriesGames, fetchTeamInfo, fetchTeamMatches, stratzFetchCount } from './stratzApi';
import type { StratzMatch } from './stratzApi';
import {
	byStartTime,
	directGameId,
	draftQuality,
	draftFieldsComplete,
	coversBothTeams,
	isCompleteSeries,
	mergeSeriesDrafts,
	parseSeriesDraft,
	seriesConflicts,
	seriesNearAnchor,
	toGames,
} from './matchSeries.ts';
import type { Candidate, MatchSeriesDraft, NormalizedDraft } from './matchSeries.ts';
import { teamNameKeys, teamNamesOverlap } from './teamNames.ts';

/**
 * 比赛阵容层：把日历里的比赛对到 Valve 的比赛上，取回 BP 与选手英雄。
 *
 * 两个数据源的分工：
 * - 队伍解析只走 OpenDota（`/api/teams` + `proMatches` 的队名索引命中率更高，
 *   STRATZ 的 `stratz.search` 在三线队上又少又容易给错队）；
 * - 候选比赛取两边的并集：OpenDota 的联赛索引，加 STRATZ 的"队伍赛程当周比赛"
 *   求交集——后者能补上 `proMatches` 没收录的场次；
 * - 明细优先 STRATZ（同一个 Valve 比赛 id，字段更全，限速宽 7 倍），取不到才回 OpenDota。
 *
 * 粒度是**小局**，不是"一场比赛"：日历上的一条是系列（BO3/BO5），而 Valve 的每个比赛 id
 * 只对应其中一局。所以这里返回整个系列的所有小局，页面上"第 1/2/3 局"就是这个数组。
 * 小局清单以 STRATZ 的 series 关系为准，拿不到才回落到"候选里时间相近的几场"。
 *
 * 小局模型与纯逻辑（顺序、主客队对齐、系列边界）在 `matchSeries.ts`，那边可以离线自检。
 *
 * 命中不了就不展示，绝不靠队名近似去猜一场比赛。
 */

function fromStratz(detail: StratzMatch): NormalizedDraft {
	return {
		matchId: detail.matchId,
		startTime: detail.startTime,
		duration: detail.durationSeconds,
		radiantWin: detail.radiantWin,
		radiantTeamId: detail.radiantTeamId,
		direTeamId: detail.direTeamId,
		source: 'stratz',
		picksBans: detail.pickBans,
		players: detail.players.map((player) => ({ ...player })),
	};
}

function fromOpenDota(detail: OdMatchDetail): NormalizedDraft {
	return {
		matchId: detail.matchId,
		startTime: detail.startTime,
		// 这两个字段是后补的，早先写下的缓存条目里没有，按"取不到"处理。
		duration: detail.duration ?? 0,
		radiantWin: detail.radiantWin ?? null,
		radiantTeamId: detail.radiantTeamId,
		direTeamId: detail.direTeamId,
		source: 'opendota',
		// OpenDota 里 picks_bans.team 0 是天辉、1 是夜魇。
		picksBans: detail.picksBans.map((entry) => ({
			heroId: entry.heroId,
			isPick: entry.isPick,
			order: entry.order,
			isRadiant: entry.team === 0,
		})),
		players: detail.players,
	};
}

/**
 * 候选比赛：OpenDota 的联赛索引与 STRATZ 的两队赛程当周比赛求交集，按时间接近度排序。
 * 两个源给出的都是 Valve 比赛 id，可以直接按 id 去重。
 */
async function findCandidates(home: OdTeam, away: OdTeam, startTime: number): Promise<Candidate[]> {
	const byId = new Map<number, number>();
	for (const entry of await findPairMatches(home.team_id, away.team_id)) byId.set(entry.matchId, entry.startTime);

	const [homeMatches, awayMatches] = await Promise.all([fetchTeamMatches(home.team_id, startTime), fetchTeamMatches(away.team_id, startTime)]);
	const awayIds = new Set(awayMatches.map((entry) => entry.matchId));
	for (const entry of [...homeMatches, ...awayMatches]) {
		if (coversBothTeams(entry, home.team_id, away.team_id)) byId.set(entry.matchId, entry.startTime);
	}
	for (const entry of homeMatches) {
		if (awayIds.has(entry.matchId)) byId.set(entry.matchId, entry.startTime);
	}

	return [...byId]
		.map(([id, time]) => ({ id, startTime: time, delta: Math.abs(time - startTime) }))
		.filter((candidate) => candidate.delta <= MATCH_WINDOW_SECONDS)
		.sort((a, b) => a.delta - b.delta);
}

/** 一场比赛的明细：STRATZ 优先，取不到才问 OpenDota。 */
async function fetchAnyDetail(matchId: number): Promise<NormalizedDraft | null> {
	const stratz = await fetchStratzMatch(matchId);
	const first = stratz?.matchId === matchId ? fromStratz(stratz) : null;
	if (first && draftFieldsComplete(first)) return first;
	const raw = await fetchOpenDotaMatch(matchId);
	const second = raw?.matchId === matchId ? fromOpenDota(raw) : null;
	const candidates = [first, second].filter((d): d is NormalizedDraft => !!d &&
		(d.players.some(p => p.heroId > 0) || d.picksBans.some(p => p.isPick && p.heroId > 0)));
	return candidates.find(draftFieldsComplete) ?? candidates.sort((a, b) => draftQuality(b) - draftQuality(a))[0] ?? null;
}

export type MatchDraftMiss = 'team' | 'schedule' | 'conflict' | 'detail';
type Miss = MatchDraftMiss;

/** 找锚点时最多试几场：候选已按时间接近度排序，靠前的才可能是日历里的这一场。 */
const MAX_ANCHOR_ATTEMPTS = 3;

/**
 * 一队已识别、另一队缺失时，从已识别队的 STRATZ 周赛程里找对手 id，
 * 再按 id 读准确队名并做严格同名核对。多个候选 id 同名时视为有歧义，宁可不补。
 */
async function discoverMissingTeam(known: OdTeam, missing: TeamRef, startTime: number): Promise<OdTeam | null> {
	const matches = await fetchTeamMatches(known.team_id, startTime);
	const opponentIds = new Set<number>();
	for (const match of matches) {
		if (Math.abs(match.startTime - startTime) > MATCH_WINDOW_SECONDS) continue;
		const opponentId =
			match.radiantTeamId === known.team_id
				? match.direTeamId
				: match.direTeamId === known.team_id
					? match.radiantTeamId
					: null;
		if (opponentId && opponentId !== known.team_id) opponentIds.add(opponentId);
	}
	const wanted = teamNameKeys(missing);
	const found: OdTeam[] = [];
	for (const teamId of opponentIds) {
		const info = await fetchTeamInfo(teamId);
		if (!info || !teamNamesOverlap(wanted, teamNameKeys({ name: info.name }))) continue;
		found.push({ team_id: info.id, name: info.name, tag: info.tag });
	}
	return found.length === 1 ? (found[0] ?? null) : null;
}

/**
 * 找出日历里这场比赛对应的 Valve 比赛，并把它所属系列的每一局都取回来。
 *
 * 两步：先定锚点（离日历开赛时间最近、且双方队伍 id 都核对上的那一局），
 * 再用锚点问 STRATZ 要整个系列的小局清单，逐局取明细。
 */
async function resolveSeries(match: EsportsMatch, heroes: Map<number, HeroInfo>): Promise<MatchSeriesDraft | Miss> {
	const id = directGameId(match.id);
	if (id) {
		const detail = await fetchAnyDetail(id);
		if (!detail) return 'detail';
		const games = toGames([{ id }], new Map([[id, detail]]), null, heroes);
		return games.length ? { games, total: 1 } : 'detail';
	}
	const prefetched = new Map<number, NormalizedDraft>();
	const detailOf = async (matchId: number): Promise<NormalizedDraft | null> => {
		const saved = prefetched.get(matchId);
		if (saved) return saved;
		const detail = await fetchAnyDetail(matchId);
		if (detail) prefetched.set(matchId, detail);
		return detail;
	};

	let [home, away] = await Promise.all([resolveTeam(match.home), resolveTeam(match.away)]);
	if ((!home || !away) && match.gameIds?.length) {
		const homeKeys = teamNameKeys(match.home);
		const awayKeys = teamNameKeys(match.away);
		for (const matchId of match.gameIds.slice(0, 5)) {
			const detail = await detailOf(matchId);
			if (!detail?.radiantTeamId || !detail.direTeamId) continue;
			const [radiant, dire] = await Promise.all([fetchTeamInfo(detail.radiantTeamId), fetchTeamInfo(detail.direTeamId)]);
			if (!radiant || !dire) continue;
			const radiantKeys = teamNameKeys({ name: radiant.name, wiki: undefined });
			const direKeys = teamNameKeys({ name: dire.name, wiki: undefined });
			if (teamNamesOverlap(homeKeys, radiantKeys) && teamNamesOverlap(awayKeys, direKeys)) {
				home = { team_id: radiant.id, name: radiant.name, tag: radiant.tag };
				away = { team_id: dire.id, name: dire.name, tag: dire.tag };
				break;
			}
			if (teamNamesOverlap(awayKeys, radiantKeys) && teamNamesOverlap(homeKeys, direKeys)) {
				home = { team_id: dire.id, name: dire.name, tag: dire.tag };
				away = { team_id: radiant.id, name: radiant.name, tag: radiant.tag };
				break;
			}
			if (!home && teamNamesOverlap(homeKeys, radiantKeys)) home = { team_id: radiant.id, name: radiant.name, tag: radiant.tag };
			if (!home && teamNamesOverlap(homeKeys, direKeys)) home = { team_id: dire.id, name: dire.name, tag: dire.tag };
			if (!away && teamNamesOverlap(awayKeys, direKeys)) away = { team_id: dire.id, name: dire.name, tag: dire.tag };
			if (!away && teamNamesOverlap(awayKeys, radiantKeys)) away = { team_id: radiant.id, name: radiant.name, tag: radiant.tag };
		}
	}
	if (home && !away) away = await discoverMissingTeam(home, match.away, match.startTime);
	else if (!home && away) home = await discoverMissingTeam(away, match.home, match.startTime);
	if (!home || !away || home.team_id === away.team_id) return 'team';

	const linked: Candidate[] = [];
	for (const id of (match.gameIds ?? []).slice(0, 5)) {
		const detail = await detailOf(id);
		if (!detail || !coversBothTeams(detail, home.team_id, away.team_id)) continue;
		const delta = Math.abs(detail.startTime - match.startTime);
		if (delta <= MATCH_WINDOW_SECONDS) linked.push({ id, startTime: detail.startTime, delta });
	}
	const scoresKnown = match.status === 'completed' && typeof match.home.score === 'number' && typeof match.away.score === 'number';
	const expected = scoresKnown ? match.home.score! + match.away.score! : 0;
	const other = linked.length && linked.length === (expected || match.bo) ? [] : await findCandidates(home, away, match.startTime);
	const candidates = [...linked, ...other.filter(g => !linked.some(item => item.id === g.id))];
	if (!candidates.length) return 'schedule';

	/** 已取到明细的小局，key 是 Valve 比赛 id。 */
	const details = new Map<number, NormalizedDraft>();
	let anchor: Candidate | null = null;

	for (const candidate of candidates.slice(0, MAX_ANCHOR_ATTEMPTS)) {
		const detail = await detailOf(candidate.id);
		if (!detail) continue;
		if (Math.abs(detail.startTime - match.startTime) > MATCH_WINDOW_SECONDS) continue;
		if (!coversBothTeams(detail, home.team_id, away.team_id)) continue;
		anchor = candidate;
		details.set(candidate.id, detail);
		break;
	}
	if (!anchor) return 'detail';

	// 小局清单：优先用 STRATZ 的 series 关系；拿不到（不是系列赛、未配置 token、离线构建）
	// 才回落到候选里时间相近的几场。两条路都给"第几局"提供了权威位次。
	const seriesGames = await fetchSeriesGames(anchor.id);
	const ordered = seriesGames.some(g => g.id === anchor.id) ? seriesGames : byStartTime(seriesNearAnchor(candidates, anchor));

	for (const { id } of ordered) {
		if (details.has(id)) continue;
		const detail = await detailOf(id);
		// 逐局再核一次队伍：系列关系会有脏数据，宁可少展示一局也不要串队。
		if (!detail || Math.abs(detail.startTime - match.startTime) > MATCH_WINDOW_SECONDS || !coversBothTeams(detail, home.team_id, away.team_id)) continue;
		details.set(id, detail);
	}

	const games = toGames(ordered, details, home.team_id, heroes);
	const homeWins = games.filter((game) => game.winner === 'home').length;
	const awayWins = games.filter((game) => game.winner === 'away').length;
	if (seriesConflicts(
		{ bo: match.bo, status: match.status, homeScore: match.home.score, awayScore: match.away.score },
		ordered.length,
		homeWins,
		awayWins,
	)) return 'conflict';
	return games.length > 0 ? { games, total: Math.max(expected, ordered.length) } : 'detail';
}

/** 本轮构建的匹配结果。按比赛 id 记一次，首页、赛事页和详情页反复读取同场不能重复计数。 */
type Outcome = { ok: boolean; miss?: Miss; standalone: boolean; complete?: boolean; games?: number; stratzGames?: number };
const outcomes = new Map<string, Outcome>();
const deferredIds = new Set<string>();
const memoryDrafts = new Map<string, MatchSeriesDraft>();
const memoryMisses = new Map<string, Miss>();
let fetchBaseline: number | null = null;

export const DIRECT_GAME_PREFETCH_BUDGET = 200;

export interface MatchDraftOptions {
	/** 一轮构建最多为多少个尚未缓存的 OpenDota 单局新增明细请求；已缓存与正在进行的比赛不受此限。 */
	directGameBudget?: number;
	/** 只有集中预取负责写汇总；详情页读取缓存时不再用单场计数覆盖它。 */
	report?: boolean;
}

export function matchDraftCacheFile(match: EsportsMatch): string {
	const key = createHash('sha256').update(JSON.stringify([
		match.id, match.eventId, match.home.name, match.away.name, match.home.score, match.away.score,
		match.gameIds ?? [], match.bo ?? 0, match.winner ?? '',
	])).digest('hex');
	return '.cache/match-series/v3-' + key + '.json';
}

function conflictsWithCalendar(match: EsportsMatch, series: MatchSeriesDraft): boolean {
	const homeWins = series.games.filter(game => game.winner === 'home').length;
	const awayWins = series.games.filter(game => game.winner === 'away').length;
	return seriesConflicts({ bo: match.bo, status: match.status, homeScore: match.home.score, awayScore: match.away.score },
		series.total, homeWins, awayWins);
}

/**
 * 给赛程去重读取“已经由这套缓存逻辑核验过”的小局 id。
 *
 * 缓存形状、局号与赛程冲突都走写入方的同一套校验；坏文件或与当前赛制/比分不一致的旧结果
 * 一律返回空数组，不能让另一处代码绕过合并规则直接信里面的 id。
 */
export async function readVerifiedGameIds(match: EsportsMatch): Promise<number[]> {
	const raw = await readRawJson<unknown>(matchDraftCacheFile(match));
	const series = parseSeriesDraft(raw);
	if (!series || conflictsWithCalendar(match, series)) return [];
	return series.games.map(game => game.matchId);
}

function hasStoredDetail(id: number): boolean {
	return existsSync('.cache/stratz/match-' + id + '.json') || existsSync('.cache/opendota/match-' + id + '.json');
}

async function resolveForBuild(match: EsportsMatch, heroes: Map<number, HeroInfo>): Promise<{ series: MatchSeriesDraft | null; miss?: Miss }> {
	const remembered = memoryDrafts.get(match.id);
	if (remembered) return { series: remembered };
	const rememberedMiss = memoryMisses.get(match.id);
	if (rememberedMiss) return { series: null, miss: rememberedMiss };
	const file = matchDraftCacheFile(match);
	const saved = match.status === 'completed' ? parseSeriesDraft(await readRawJson<unknown>(file)) : null;
	const savedUsable = !!saved && !conflictsWithCalendar(match, saved);
	if (savedUsable && isCompleteSeries(saved)) {
		memoryDrafts.set(match.id, saved);
		return { series: saved };
	}
	const result = await resolveSeries(match, heroes);
	let series: MatchSeriesDraft | null;
	if (typeof result === 'string') {
		// 上游本轮不可用时继续展示已核验的部分缓存；赛制或比分冲突则不能拿旧数据冒充。
		series = result === 'conflict' ? null : savedUsable ? saved : null;
		if (!series) return { series: null, miss: result };
	} else {
		series = savedUsable ? mergeSeriesDrafts(saved, result) : result;
		if (conflictsWithCalendar(match, series)) series = conflictsWithCalendar(match, result) ? null : result;
		if (!series) return { series: null, miss: 'conflict' };
	}
	memoryDrafts.set(match.id, series);
	if (match.status === 'completed' && JSON.stringify(saved) !== JSON.stringify(series)) {
		await writeCacheFile(file, JSON.stringify(series));
	}
	return { series };
}

async function mapLimit<T, R>(items: T[], limit: number, task: (item: T) => Promise<R>): Promise<R[]> {
	const results = new Array<R>(items.length);
	let next = 0;
	const worker = async () => {
		for (let index = next++; index < items.length; index = next++) results[index] = await task(items[index]);
	};
	await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
	return results;
}

/**
 * 为一批比赛补齐 BP 与选手英雄。
 *
 * 抓取层统一限速，这里只并行等待彼此独立的响应；系列内部的顺序仍由 resolveSeries 逐步核对。
 * 首次上线会把 OpenDota 单局从“赛程结果”扩成可点开的比赛页，数量可能比原来多一个量级，因此
 * 预取只给尚未缓存的单局配额，并只把实际有明细的单局放进日历，避免一次生成几百张空详情页。
 */
export async function loadMatchDrafts(
	matches: EsportsMatch[],
	missing = new Map<string, Miss>(),
	options: MatchDraftOptions = {},
): Promise<Map<string, MatchSeriesDraft>> {
	const out = new Map<string, MatchSeriesDraft>();
	const fetchCount = () => stratzFetchCount() + openDotaFetchCount();
	fetchBaseline ??= fetchCount();
	const heroes = await getHeroMap();
	const candidates = matches.filter(match => match.status === 'completed' || match.status === 'live');
	let budget = options.directGameBudget ?? Number.POSITIVE_INFINITY;
	const allowed: EsportsMatch[] = [];
	for (const match of candidates) {
		const id = directGameId(match.id);
		if (id && match.status === 'completed' && !memoryDrafts.has(match.id) && !memoryMisses.has(match.id) && !hasStoredDetail(id)) {
			if (budget <= 0) {
				deferredIds.add(match.id);
				continue;
			}
			budget -= 1;
		}
		allowed.push(match);
	}
	const resolved = await mapLimit(allowed, 4, async match => [match, await resolveForBuild(match, heroes)] as const);
	for (const [match, result] of resolved) {
		const standalone = !!directGameId(match.id);
		if (result.series) {
			out.set(match.id, result.series);
			deferredIds.delete(match.id);
			memoryMisses.delete(match.id);
			outcomes.set(match.id, { ok: true, standalone, complete: isCompleteSeries(result.series), games: result.series.games.length,
				stratzGames: result.series.games.filter(game => game.source === 'stratz').length });
		} else {
			const reason = result.miss ?? 'detail';
			missing.set(match.id, reason);
			if (!memoryDrafts.has(match.id)) memoryMisses.set(match.id, reason);
			outcomes.set(match.id, { ok: false, miss: reason, standalone });
		}
	}
	const fetched = fetchCount() > fetchBaseline!;
	if (candidates.length > 0 && options.report !== false) {
		const all = [...outcomes.values()];
		const series = all.filter(item => !item.standalone);
		const singles = all.filter(item => item.standalone);
		const matchedSeries = series.filter(item => item.ok);
		const completeSeries = matchedSeries.filter(item => item.complete);
		const completeSingles = singles.filter(item => item.ok && item.complete);
		const games = matchedSeries.reduce((sum, item) => sum + (item.games ?? 0), 0);
		const stratzGames = matchedSeries.reduce((sum, item) => sum + (item.stratzGames ?? 0), 0);
		const miss = (kind: Miss) => all.filter(item => !item.ok && item.miss === kind).length;
		const missingTeam = miss('team');
		const missingSchedule = miss('schedule');
		const missingConflict = miss('conflict');
		const missingDetail = miss('detail');
		const detail: string = series.length > 0
			? `系列赛 ${matchedSeries.length}/${series.length}（${(100 * matchedSeries.length / series.length).toFixed(1)}%），${games} 个小局（STRATZ ${stratzGames}）；另收录 ${singles.filter(item => item.ok).length} 场 OpenDota 单局，${deferredIds.size} 场待分批回补；完整系列 ${completeSeries.length} 套、完整单局 ${completeSingles.length} 场；队伍未识别 ${missingTeam}、未定位小局 ${missingSchedule}、赛制或比分冲突 ${missingConflict}、明细待同步 ${missingDetail}`
			: `已收录 ${singles.filter(item => item.ok).length} 场 OpenDota 单局，完整单局 ${completeSingles.length} 场；${deferredIds.size} 场待分批回补`;
		const metrics = { totalPlayed: all.length + deferredIds.size, seriesCandidates: series.length, matchedSeries: matchedSeries.length,
			standaloneMatched: singles.filter(item => item.ok).length, deferred: deferredIds.size, games, stratzGames,
			completeSeries: completeSeries.length, completeSingles: completeSingles.length, partialSeries: matchedSeries.filter(item => !item.complete).length,
			missingTeam, missingSchedule, missingConflict, missingDetail };
		const warningParts: string[] = [];
		if (missingTeam) warningParts.push(`${missingTeam} 场队伍未识别`);
		if (missingSchedule) warningParts.push(`${missingSchedule} 场未定位小局`);
		if (missingConflict) warningParts.push(`${missingConflict} 场存在赛制或比分冲突`);
		if (missingDetail) warningParts.push(`${missingDetail} 场明细待同步`);
		if (deferredIds.size) warningParts.push(`${deferredIds.size} 场单局等待后续构建回补`);
		const warning = warningParts.length ? `仍有 ${warningParts.join('、')}` : undefined;
		await reportSource('drafts', '比赛阵容与 BP', out.size === 0 ? 'empty' : fetched ? 'fresh' : 'cache', detail, { warning, metrics });
	}
	return out;
}
