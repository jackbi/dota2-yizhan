import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
	COMPLETE_BAN_MINIMUM,
	COMPLETE_PICK_COUNT,
	COMPLETE_PLAYER_COUNT,
	SERIES_WINDOW_SECONDS,
	directGameId,
	draftQuality,
	draftFieldsComplete,
	draftFieldsSatisfied,
	byStartTime,
	coversBothTeams,
	isCompleteSeries,
	mergeSeriesDrafts,
	parseSeriesDraft,
	seriesConflicts,
	incompleteDetailTtlSeconds,
	RECENT_INCOMPLETE_TTL_SECONDS,
	INCOMPLETE_RETRY_TTL_SECONDS,
	seriesNearAnchor,
	toGames,
	winnerSide,
	type Candidate,
	type NormalizedDraft,
} from '../src/lib/matchSeries.ts';
import type { HeroInfo } from '../src/lib/opendota.ts';
import { normalizedTeamName, teamNameKeys, teamNamesOverlap } from '../src/lib/teamNames.ts';
import { normTeamName } from '../mcp/data.mjs';
import { mergeCalendar, sameTeams } from '../src/lib/calendarMerge.ts';
import type { EsportsMatch } from '../src/data/types.ts';

/**
 * 对阵页"按小局"拆分逻辑的自检。
 *
 * 日历上的一条是系列（BO3/BO5），Valve 的每个比赛 id 只对应其中一局。这里钉的是四处
 * 错了不会报错、只会安静地展示错数据的地方：
 *
 * 1. 小局顺序——STRATZ 的 `series.matches` 是倒序返回的（实测两局的系列里，后打的那局
 *    排在前面），直接照用会让页面上的"第 1 局"变成决胜局；
 * 2. 局号来源——局号按系列的权威位次给。中间某局取不到明细时要跳过那一局，但后面几局的
 *    局号不能往前顶，否则读者又会分不清自己看的是哪一局；
 * 3. 主客队对齐——天辉/夜魇与主客队无关，日历上的主队完全可能在夜魇，所以"天辉赢了"
 *    要先换算成"主队赢了"，否则每局胜者会和大比分互相矛盾；
 * 4. 系列的边界——拿不到 STRATZ 的系列关系时只能按时间圈，圈太宽会把同一对队伍同一天
 *    的两轮比赛（小组赛 + 淘汰赛）并成一个系列。
 *
 * 跑：`pnpm check`（或 `node --experimental-strip-types scripts/matchSeries.check.ts`）。
 */

// 顺序：连着两局的系列，上游给的是 [第二局, 第一局]。
const series = [
	{ id: 2, startTime: 1_700_003_600 },
	{ id: 1, startTime: 1_700_000_000 },
];
assert.deepEqual(byStartTime(series).map((game) => game.id), [1, 2], '小局要按开始时间正序，不能照搬上游顺序');
assert.deepEqual(series.map((game) => game.id), [2, 1], '排序不应就地改写入参');

// 主客队对齐：主队在夜魇时，天辉赢就是客队赢。
assert.equal(winnerSide(true, true), 'home', '主队在天辉且天辉赢 → 主队胜');
assert.equal(winnerSide(false, true), 'away', '主队在天辉但天辉输 → 客队胜');
assert.equal(winnerSide(true, false), 'away', '主队在夜魇且天辉赢 → 客队胜');
assert.equal(winnerSide(false, false), 'home', '主队在夜魇且天辉输 → 主队胜');
assert.equal(winnerSide(null, true), null, '未解析的局没有胜者，不能默认判给主队');

// 队伍核对：两个 id 都要对上，缺 id 一律不算。
assert.equal(coversBothTeams({ radiantTeamId: 10, direTeamId: 20 }, 10, 20), true, '主客队恰好是天辉与夜魇');
assert.equal(coversBothTeams({ radiantTeamId: 20, direTeamId: 10 }, 10, 20), true, '主客队与天辉/夜魇相反也要认');
assert.equal(coversBothTeams({ radiantTeamId: 10, direTeamId: 30 }, 10, 20), false, '对手对不上就不是这一场');
assert.equal(coversBothTeams({ radiantTeamId: 10, direTeamId: null }, 10, 20), false, '缺一侧 id 不能算命中');
assert.equal(coversBothTeams({ radiantTeamId: 10, direTeamId: 10 }, 10, 20), false, '同一支队伍出现两次不能凑数');

// 系列兜底窗口：只圈锚点前后 6 小时，当天的另一轮不能被卷进来。
const anchor: Candidate = { id: 100, startTime: 1_700_000_000, delta: 0 };
const candidates: Candidate[] = [
	{ id: 101, startTime: anchor.startTime + 3900, delta: 3900 },
	{ id: 102, startTime: anchor.startTime + 2 * 3600, delta: 2 * 3600 },
	{ id: 200, startTime: anchor.startTime - 11 * 3600, delta: 11 * 3600 },
	{ id: 300, startTime: anchor.startTime + 7 * 3600, delta: 7 * 3600 },
];
const nearIds = seriesNearAnchor(candidates, anchor)
	.map((candidate) => candidate.id)
	.sort((a, b) => a - b);
assert.deepEqual(nearIds, [100, 101, 102], '只圈兜底窗口内的小局，锚点自己始终在内');
assert.deepEqual(
	seriesNearAnchor(candidates, anchor, 0).map((candidate) => candidate.id),
	[100],
	'窗口收到 0 时只剩锚点自己',
);
assert.equal(SERIES_WINDOW_SECONDS, 6 * 3600, '兜底窗口是 6 小时，再宽就会把当天的两轮并成一个系列');

// 逐局投影：这一局主队在夜魇（radiantTeamId 是客队），BP 与选手都得按队伍而不是按阵营归类。
const heroes = new Map<number, HeroInfo>([
	[1, { name: '莉娜', img: '/lina.png' }],
	[2, { name: '影魔', img: '/sf.png' }],
]);
const homeTeamId = 10;
const homeIsDire: NormalizedDraft = {
	matchId: 900,
	startTime: 1_700_000_000,
	duration: 1879,
	// 天辉赢了，而主队在夜魇 → 这局算客队胜。
	radiantWin: true,
	radiantTeamId: 20,
	direTeamId: 10,
	source: 'stratz',
	picksBans: [
		// 莉娜是天辉（客队）的，影魔是夜魇（主队）的
		{ heroId: 1, isPick: true, order: 3, isRadiant: true },
		{ heroId: 2, isPick: true, order: 1, isRadiant: false },
	],
	players: [
		{ heroId: 2, name: '主队选手', isRadiant: false, kills: 9, deaths: 4, assists: 2 },
		{ heroId: 1, name: '客队选手', isRadiant: true, kills: 3, deaths: 6, assists: 5 },
	],
};

const [homeIsDireGame] = toGames([{ id: 900 }], new Map([[900, homeIsDire]]), homeTeamId, heroes);
assert.ok(homeIsDireGame, '有 BP 与选手的局应当产出数据');
assert.equal(homeIsDireGame.ordinal, 1, '系列的第一局编号是 1');
assert.equal(homeIsDireGame.winner, 'away', '主队在夜魇而天辉赢 → 客队胜');
assert.equal(homeIsDireGame.duration, 1879, '时长按秒透传，页面自己换算');
assert.deepEqual(homeIsDireGame.picks.map((hero) => [hero.name, hero.team]), [['影魔', 0], ['莉娜', 1]], 'BP 先按手号排序，再按主客队标 0 / 1');
assert.deepEqual(homeIsDireGame.players.map((player) => [player.name, player.home]), [['主队选手', true], ['客队选手', false]], '选手的 home 只看是不是主队，不看天辉夜魇');

// 同一份 BP 换成主队在天辉：归属整体翻到另一侧。
const [homeIsRadiantGame] = toGames(
	[{ id: 900 }],
	new Map([[900, { ...homeIsDire, radiantTeamId: homeTeamId, direTeamId: 20 }]]),
	homeTeamId,
	heroes,
);
assert.equal(homeIsRadiantGame?.winner, 'home', '主队在天辉且天辉赢 → 主队胜');
assert.deepEqual(homeIsRadiantGame?.picks.map((hero) => [hero.name, hero.team]), [['影魔', 1], ['莉娜', 0]], '主队在天辉时莉娜才是主队的');

// 没有 BP 也没有选手的局不占页面位置（例如 STRATZ 只回了个空壳）。
assert.deepEqual(
	toGames([{ id: 900 }], new Map([[900, { ...homeIsDire, picksBans: [], players: [] }]]), homeTeamId, heroes),
	[],
	'空局应当直接丢掉',
);

// 英雄 id 不在站内映射里时用占位名，不能漏出 undefined。
const unknownHero = toGames(
	[{ id: 900 }],
	new Map([[900, { ...homeIsDire, picksBans: [{ heroId: 999, isPick: true, order: 1, isRadiant: false }], players: [] }]]),
	homeTeamId,
	heroes,
);
assert.deepEqual(unknownHero[0]?.picks.map((hero) => hero.name), ['英雄 #999'], '未知英雄要给可读的占位名');

// 局号按系列的位次给：中间那局取不到明细时跳过它，但第 3 局仍然叫「第 3 局」。
const middleMissing = new Map<number, NormalizedDraft>([
	[900, homeIsDire],
	[902, { ...homeIsDire, matchId: 902, startTime: homeIsDire.startTime + 7200 }],
]);
const numbered = toGames([{ id: 900 }, { id: 901 }, { id: 902 }], middleMissing, homeTeamId, heroes);
assert.deepEqual(numbered.map((game) => game.ordinal), [1, 3], '缺第 2 局时，后面那局的编号要留在原位');
assert.deepEqual(numbered.map((game) => game.matchId), [900, 902], '缺明细的局不占页面位置');

assert.equal(directGameId('od-live-9149233860'), 9149233860);
assert.equal(directGameId('od-9149251710'), 9149251710);
assert.equal(directGameId('lp-1794744000-xipto-esports-potn9ki'), null);
assert.equal(coversBothTeams(homeIsDire, homeTeamId, homeTeamId), false);
assert.equal(draftQuality({ ...homeIsDire, players: [], picksBans: [] }), 0);
assert.equal(toGames([{id:900}], new Map([[900, {...homeIsDire, radiantTeamId:null, direTeamId:null}]]), null, heroes)[0].winner, 'home');

const completeGame = {
	...homeIsDireGame!,
	players: Array.from({ length: 10 }, (_, index) => ({
		heroId: 1,
		heroName: '莉娜',
		heroImg: '',
		name: `选手${index}`,
		home: index < 5,
		kills: 0,
		deaths: 0,
		assists: 0,
	})),
	picks: Array.from({ length: 10 }, () => ({ heroId: 1, name: '莉娜', img: '', team: 0 })),
	bans: Array.from({ length: 14 }, () => ({ heroId: 2, name: '影魔', img: '', team: 1 })),
};
assert.equal(isCompleteSeries({ games: [completeGame], total: 1 }), true, '10 选手、10 选、14 禁且有胜负即可跳过重查');
assert.equal(isCompleteSeries({ games: [completeGame], total: 3 }), false, '已知三局只拿到一局不能当作完整缓存');
assert.equal(isCompleteSeries({ games: [{ ...completeGame, winner: null }], total: 1 }), false, '胜负未解析时仍应稍后重试');
assert.equal(isCompleteSeries({ games: [{ ...completeGame, duration: 0 }], total: 1 }), false, '缺时长时仍应稍后重试');
assert.equal(isCompleteSeries({ games: [{ ...completeGame, ordinal: 2 }], total: 1 }), false, '序号越界的缓存不能复用');
assert.equal(draftFieldsComplete(homeIsDire), false, '两名选手、两个挑选的原始明细不算完整');
assert.equal(draftFieldsComplete({ duration: 1800, radiantWin: false, picksBans: completeGame.picks.map(() => ({ heroId: 0, isPick: true, isRadiant: true })), players: [] }), false, '英雄 id 为 0 的占位项不算有效样本');
{
	const evidence = {
		duration: 1800,
		winnerKnown: true,
		playerHeroIds: Array.from({ length: COMPLETE_PLAYER_COUNT }, () => 1),
		pickHeroIds: Array.from({ length: COMPLETE_PICK_COUNT }, () => 1),
		banHeroIds: Array.from({ length: COMPLETE_BAN_MINIMUM }, () => 2),
	};
	assert.equal(draftFieldsSatisfied(evidence), true, '共享完整度规则接受齐全的原始/投影计数');
	assert.equal(draftFieldsSatisfied({ ...evidence, duration: 0 }), false, '缺时长不完整');
	assert.equal(draftFieldsSatisfied({ ...evidence, winnerKnown: false }), false, '缺胜负不完整');
	assert.equal(draftFieldsSatisfied({ ...evidence, playerHeroIds: evidence.playerHeroIds.slice(0, -1) }), false, '不足 10 名选手不完整');
	assert.equal(draftFieldsSatisfied({ ...evidence, pickHeroIds: evidence.pickHeroIds.slice(0, -1) }), false, '不足 10 个挑选不完整');
	assert.equal(draftFieldsSatisfied({ ...evidence, banHeroIds: evidence.banHeroIds.slice(0, -1) }), false, '不足 14 个禁用不完整');
}
assert.ok(parseSeriesDraft({ games: [completeGame], total: 1 }), '结构完整的系列缓存应通过统一校验');
assert.equal(parseSeriesDraft({ games: [{ ...completeGame, ordinal: 2 }], total: 1 }), null, '局号越界的缓存要被拒收');
assert.equal(parseSeriesDraft({ games: [], total: 0 }), null, '总局数为 0 的缓存要被拒收');
assert.equal(parseSeriesDraft({
	games: [{ ...completeGame, matchId: 100, ordinal: 1 }, { ...completeGame, matchId: 101, ordinal: 1 }],
	total: 2,
}), null, '重复局号的缓存要被拒收');
assert.equal(parseSeriesDraft({
	games: [{ ...completeGame, matchId: 100, ordinal: 1 }, { ...completeGame, matchId: 100, ordinal: 2 }],
	total: 2,
}), null, '重复比赛 id 的缓存要被拒收');
assert.equal(parseSeriesDraft({ games: [{ ...completeGame, picks: 'bad' }], total: 1 }), null, 'BP 数组损坏的缓存要被拒收');
assert.equal(parseSeriesDraft(null), null, '空缓存不是有效系列');
assert.equal(incompleteDetailTtlSeconds(1_800_000_000, 2400, 1_800_000_000 + 2400 + 600), RECENT_INCOMPLETE_TTL_SECONDS, '刚完赛的不完整明细 30 分钟后重查');
assert.equal(incompleteDetailTtlSeconds(1_800_000_000, 2400, 1_800_000_000 + 2400 + 23 * 3600), RECENT_INCOMPLETE_TTL_SECONDS, '24 小时内的完赛仍按短间隔补 BP');
assert.equal(incompleteDetailTtlSeconds(1_800_000_000, 2400, 1_800_000_000 + 2400 + 25 * 3600), INCOMPLETE_RETRY_TTL_SECONDS, '超过 24 小时仍缺失时改用 2 小时重试');
assert.equal(incompleteDetailTtlSeconds(0, 0, 1_800_000_000), INCOMPLETE_RETRY_TTL_SECONDS, '缺开赛时间的老缓存不能误判为刚完赛');

const savedSeries = {
	games: [
		{ ...completeGame, matchId: 900, ordinal: 1, duration: 1000 },
		{ ...completeGame, matchId: 902, ordinal: 3 },
	],
	total: 3,
};
const freshSeries = {
	games: [
		{ ...completeGame, matchId: 901, ordinal: 2 },
		{ ...completeGame, matchId: 900, ordinal: 1, duration: 1800 },
	],
	total: 3,
};
const mergedSeries = mergeSeriesDrafts(savedSeries, freshSeries);
assert.deepEqual(mergedSeries.games.map((game) => [game.matchId, game.ordinal]), [[900, 1], [901, 2], [902, 3]], '补齐中间一局后仍按系列权威位次排列');
assert.equal(mergedSeries.games[0]?.duration, 1800, '同一局优先采用这次抓到的更完整明细');
const ghostSaved = { games: [900, 901, 902, 903].map((id, index) => ({ ...completeGame, matchId: id, ordinal: index + 1 })), total: 4 };
const threeFresh = { games: [900, 901, 902].map((id, index) => ({ ...completeGame, matchId: id, ordinal: index + 1 })), total: 3 };
assert.deepEqual(mergeSeriesDrafts(ghostSaved, threeFresh).games.map(game => game.matchId), [900, 901, 902], '旧的越界完整缓存不能复活成第四局');
assert.equal(mergeSeriesDrafts(ghostSaved, threeFresh).total, 3, '合并后总局数服从本轮已核验的系列');
assert.deepEqual(
	mergeSeriesDrafts({ games: [savedSeries.games[1]!], total: 3 }, { games: [{ ...completeGame, matchId: 900, ordinal: 1 }], total: 3 })
		.games.map((game) => [game.matchId, game.ordinal]),
	[[900, 1], [902, 3]],
	'旧缓存缺第 2 局时，合并不能把已有的第 3 局前移',
);
{
	const incompleteThreeOfThree = {
		games: [
			{ ...completeGame, matchId: 900, ordinal: 1 },
			{ ...completeGame, matchId: 901, ordinal: 2, duration: 0 },
			{ ...completeGame, matchId: 902, ordinal: 3 },
		],
		total: 3,
	};
	const oneFresh = { games: [{ ...completeGame, matchId: 900, ordinal: 1, duration: 1800 }], total: 3 };
	const mergedPartial = mergeSeriesDrafts(incompleteThreeOfThree, oneFresh);
	assert.deepEqual(
		mergedPartial.games.map(game => [game.matchId, game.ordinal]),
		[[900, 1], [901, 2], [902, 3]],
		'旧缓存 3/3 条但字段不完整时，新结果只回第 1 局也必须保留旧第 2、3 局，不能被裁成残档',
	);
	assert.equal(mergedPartial.total, 3);

	const fourSaved = {
		games: [900, 901, 902, 903].map((matchId, index) => ({ ...completeGame, matchId, ordinal: index + 1 })),
		total: 4,
	};
	const shrunk = mergeSeriesDrafts(fourSaved, { games: [{ ...completeGame, matchId: 900, ordinal: 1 }], total: 3 });
	assert.deepEqual(shrunk.games.map(game => game.matchId), [900, 901, 902], '系列修正为 3 局后不能复活旧第 4 局');
	assert.deepEqual(shrunk.games.map(game => game.ordinal), [1, 2, 3]);
}

assert.equal(
	seriesConflicts({ bo: 3, status: 'completed', homeScore: 1, awayScore: 2 }, 4, 1, 3),
	true,
	'BO3 的系列返回 4 局时必须判为冲突',
);
assert.equal(
	seriesConflicts({ bo: 3, status: 'completed', homeScore: 1, awayScore: 2 }, 3, 2, 1),
	true,
	'小局胜场超出日历比分时必须判为冲突',
);
assert.equal(
	seriesConflicts({ bo: 3, status: 'completed', homeScore: 1, awayScore: 2 }, 2, 1, 1),
	false,
	'只同步到两局且比分尚未超出属于部分同步，不应误判为冲突',
);
assert.equal(seriesConflicts({ status: 'completed', homeScore: null, awayScore: null }, 2, 2, 0), false, '缺比分时不能按 0:0 把正常小局判成冲突');
assert.equal(seriesConflicts({ status: 'completed', homeScore: 0, awayScore: 0 }, 1, 1, 0), false, '0:0 是未填比分，不据此判冲突');
assert.equal(seriesConflicts({ status: 'completed', homeScore: 1, awayScore: 2 }, 4, 1, 1), true, '明确比分是 1:2 时，超过三局仍判冲突');
assert.equal(seriesConflicts({ bo: 3, status: 'completed', homeScore: null, awayScore: null }, 4, 1, 1), true, '即使缺比分，BO3 也不能挂四局');

const sameTeamName = (left: { name: string; wiki?: string }, right: string): boolean =>
	teamNamesOverlap(teamNameKeys(left), teamNameKeys({ name: right }));
assert.equal(sameTeamName({ name: '1w Team', wiki: '1w_Team' }, '1w'), true, '末尾通用 Team 可以核对为同队');
assert.equal(sameTeamName({ name: 'Level Up Academy' }, 'LVL UP academy'), true, 'Level Up 与 LVL UP 可以核对为同队');
assert.equal(sameTeamName({ name: 'LEGION (team)', wiki: 'LEGION_(team)' }, 'LEGION'), true, 'Liquipedia 消歧后缀不改变队名');
assert.equal(sameTeamName({ name: 'LEGION (stack)', wiki: 'LEGION_(stack)' }, 'LEGION (team)'), true, '同一队的 team / stack 消歧页可以合并');
assert.equal(sameTeamName({ name: 'ZENITH (stack)' }, 'ZENITH'), true);
assert.equal(sameTeamName({ name: 'Angry Birds' }, 'Angry Birds (stack)'), true);
assert.equal(sameTeamName({ name: 'Team Yandex (youth)' }, 'Team Yandex'), false, '只有 team / stack 消歧后缀可以去掉');
assert.equal(sameTeamName({ name: 'LEGION (academy)' }, 'LEGION'), false, '青训等括号后缀代表不同的队');
assert.equal(sameTeamName({ name: 'GamerLegion' }, 'LEGION'), false, '包含关系不能误认成同队');
assert.equal(sameTeamName({ name: 'Team Spirit' }, 'Spirit'), false, '不擅自去掉开头的 Team');
assert.equal(sameTeamName({ name: 'SOLID' }, 'Amaru Flame'), false, '不同队名不能靠时间接近硬配');
for (const name of ['Team Spirit', 'Team. Spirit', 'LVL UP', 'Level Up Esports', '中国战队(team)', 'Natus Vincere']) {
	assert.equal(normTeamName(name), normalizedTeamName(name), `MCP 与站点必须使用同一队名归一规则：${name}`);
}
{
	const opendotaSource = readFileSync(new URL('../src/lib/opendota.ts', import.meta.url), 'utf8');
	const tournamentsSource = readFileSync(new URL('../src/lib/tournamentsApi.ts', import.meta.url), 'utf8');
	assert.match(opendotaSource, /import \{ normalizedTeamName \} from '\.\/teamNames\.ts'/, 'OpenDota 层要复用共享队名归一');
	assert.ok(!/const norm\s*=/.test(opendotaSource), 'OpenDota 层不能再保留一份队名正则');
	assert.match(tournamentsSource, /import \{ normalizedTeamName \} from '\.\/teamNames\.ts'/, '赛事组装层要复用共享队名归一');
	assert.ok(!/function normTeam\(/.test(tournamentsSource), '赛事组装层不能再保留一份队名正则');
}


const baseMatch = (id: string, overrides: Partial<EsportsMatch> = {}): EsportsMatch => ({
	id, eventId: 'event-1', eventName: '测试赛', startTime: 1_800_000_000, status: 'completed', bo: 3,
	home: { id: 'team-a', name: 'Team Alpha', score: 2 }, away: { id: 'team-b', name: 'Team Beta', score: 0 }, source: 'liquipedia', ...overrides,
});
const staleSeries = baseMatch('lp-1', { status: 'upcoming', home: { id: 'team-a', name: 'Team Alpha', score: 0 }, away: { id: 'team-b', name: 'Team Beta', score: 0 } });
const finalSeries = baseMatch('lp-1', { gameIds: [801] });
const deduped = mergeCalendar([staleSeries, finalSeries], [], staleSeries.startTime + 7200);
assert.equal(deduped.length, 1, '同一系列的不同状态快照只保留一条');
assert.equal(deduped[0]?.status, 'completed', '重复记录保留更接近赛果的一份');
assert.equal(deduped[0]?.home.score, 2, '最终比分不能被旧快照覆盖');
const onlineGame = baseMatch('od-801', { source: 'opendota', bo: undefined, eventId: 'od-league-1', home: { id: 'od-team-1', name: 'Team Alpha', score: 1 }, away: { id: 'od-team-2', name: 'Team Beta', score: 0 }, winner: 'home', startTime: finalSeries.startTime + 3600 });
const attached = mergeCalendar([finalSeries], [onlineGame], finalSeries.startTime + 7200);
assert.equal(attached.length, 1, '同一批队伍的唯一小局应挂回系列而不是另起一条');
assert.deepEqual(attached[0]?.gameIds, [801], '小局 id 应进入系列的已核验集合');
assert.equal(attached[0]?.home.score, 2, '小局比分不能覆盖系列比分');
assert.equal(sameTeams(finalSeries, onlineGame), true, '队名一致且主客可逆时能确认同一对阵');
const verified = new Map([['lp-1', [802, 803]]]);
const verifiedDeduped = mergeCalendar([{ ...finalSeries, gameIds: [801] }], [{ ...onlineGame, id: 'od-803' }], finalSeries.startTime + 7200, verified);
assert.equal(verifiedDeduped.length, 1, '历史缓存已核验过的小局不能在赛果列表重复出现');
assert.deepEqual(verifiedDeduped[0]?.gameIds, [801, 802, 803], '核验过的小局 id 仍归在同一系列下');
const ambiguous = mergeCalendar([{ ...finalSeries, id: 'lp-a', gameIds: [] }, { ...finalSeries, id: 'lp-b', eventId: 'event-2', gameIds: [] }], [{ ...onlineGame, id: 'od-801' }], finalSeries.startTime + 7200);
assert.equal(ambiguous.length, 3, '无法确定属于哪个系列的小局保留为独立结果，不能猜一个挂上去');

console.log('matchSeries 全部断言通过');
