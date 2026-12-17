import { createHash } from 'node:crypto';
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
	coversBothTeams,
	isCompleteSeries,
	mergeSeriesDrafts,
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
	if (first && draftQuality(first) >= 21) return first;
	const raw = await fetchOpenDotaMatch(matchId);
	const second = raw?.matchId === matchId ? fromOpenDota(raw) : null;
	return [first, second].filter((d): d is NormalizedDraft => !!d && draftQuality(d) >= 1 &&
		(d.players.some(p => p.heroId > 0) || d.picksBans.some(p => p.isPick && p.heroId > 0)))
		.sort((a, b) => draftQuality(b) - draftQuality(a))[0] ?? null;
}

export type MatchDraftMiss = 'team' | 'schedule' | 'conflict' | 'detail';
type Miss = MatchDraftMiss;
const misses: Record<Miss, number> = { team: 0, schedule: 0, conflict: 0, detail: 0 };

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
	const expected = match.status === 'completed' ? (match.home.score ?? 0) + (match.away.score ?? 0) : 0;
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

/**
 * 本轮构建的匹配情况累计。
 * 详情页逐页调用（每次只传一场比赛），单次结果说明不了整体，
 * 所以累计到模块级再上报——最后写入的那份就是本轮的总数。
 */
let totalPlayed = 0;
let totalMatched = 0;
let totalGames = 0;
let totalGamesFromStratz = 0;
/** 第一次调用时的网络计数，用来判断本轮到底有没有真的联网抓过。 */
let fetchBaseline: number | null = null;

/**
 * 为一批比赛补齐 BP 与选手英雄。只处理已开赛/已结束的比赛（未开赛没有 BP），
 * 返回的 Map 以日历的比赛 id 为键，取不到的比赛直接没有条目。
 */
export async function loadMatchDrafts(matches: EsportsMatch[], missing = new Map<string, Miss>()): Promise<Map<string, MatchSeriesDraft>> {
	const out = new Map<string, MatchSeriesDraft>();
	fetchBaseline ??= stratzFetchCount() + openDotaFetchCount();
	const heroes = await getHeroMap();
	for (const match of matches) {
		if (match.status !== 'completed' && match.status !== 'live') continue;
		totalPlayed += 1;
		const key = createHash('sha256').update(JSON.stringify([match.id, match.eventId, match.home.name, match.away.name, match.home.score, match.away.score])).digest('hex');
		const file = '.cache/match-series/v2-' + key + '.json';
		const saved = match.status === 'completed' ? await readRawJson<MatchSeriesDraft>(file) : null;
		const result = saved && (directGameId(match.id) || (match.home.score ?? 0) + (match.away.score ?? 0) > 0) && isCompleteSeries(saved) ? saved : await resolveSeries(match, heroes);
		// 冲突表示已经定位到疑似系列但不属于这场日历，旧的部分缓存也不能再冒充结果。
		let series = typeof result === 'string' ? (result === 'conflict' ? null : saved) : result;
		if (series) {
			if (saved && saved !== series) {
				series = mergeSeriesDrafts(saved, series);
			}
			if (match.status === 'completed' && saved !== series) await writeCacheFile(file, JSON.stringify(series));
			out.set(match.id, series);
			totalMatched += 1;
			totalGames += series.games.length;
			totalGamesFromStratz += series.games.filter((game) => game.source === 'stratz').length;
		} else if (typeof result === 'string') {
			missing.set(match.id, result);
			misses[result]++;
		}
	}
	if (matches.some((match) => match.status !== 'upcoming')) {
		const fetched = stratzFetchCount() + openDotaFetchCount() > fetchBaseline;
		await reportSource(
			'drafts',
			'比赛阵容与 BP',
			totalMatched === 0 ? 'empty' : fetched ? 'fresh' : 'cache',
			`${totalPlayed} 场已开赛比赛匹配到 ${totalMatched} 个系列、共 ${totalGames} 小局（STRATZ ${totalGamesFromStratz} 小局），覆盖率 ${(100 * totalMatched / Math.max(1, totalPlayed)).toFixed(1)}%，队伍未识别 ${misses.team}、未定位小局 ${misses.schedule}、赛制或比分冲突 ${misses.conflict}、明细待同步 ${misses.detail}`,
		);
	}
	return out;
}
