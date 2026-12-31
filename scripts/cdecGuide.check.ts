import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { EVENTS } from '../src/data/events.ts';
import {
	CDEC_ARCHIVE,
	CDEC_FUN_BOARDS,
	CDEC_GUIDE_META,
	CDEC_HEROES,
	CDEC_MATCHES,
	CDEC_PAIRS,
	CDEC_PAIRS_TOTAL,
	CDEC_PLAYERS,
	CDEC_REPORTS,
	CDEC_ROLE_DEFINITIONS,
	CDEC_ROLE_LEADERS,
	CDEC_RULES,
	CDEC_SCHEDULE,
	type CdecRoleKey,
} from '../src/data/cdecGuideData.ts';
import { eventPhase, type TimedEventGuide } from '../src/lib/eventLifecycle.ts';

/**
 * 斗鱼宝可梦碰碰车 S1（CDEC）完整专题自检。
 *
 * 钉住站内完整快照口径、104 人总榜、200 场对局、112 位英雄使用者明细、
 * 16 个趣味榜、12 组带飞榜、3 日完整战报、原创页面结构与无外站跳转约束。
 */

let cases = 0;
const ok = (label: string): void => {
	cases += 1;
	console.log(`  ✓ ${label}`);
};

const fixtureText = readFileSync(
	new URL('./fixtures/cdec-snapshot-2026-12-31.json', import.meta.url),
	'utf8',
);
const snapshot = JSON.parse(fixtureText) as {
	schema: number;
	meta: typeof CDEC_GUIDE_META;
	rules: typeof CDEC_RULES;
	schedule: typeof CDEC_SCHEDULE;
	players: typeof CDEC_PLAYERS;
	roleLeaders: {
		key: CdecRoleKey;
		name: string;
		playerId: string;
		playerName: string;
		rank: number;
		score: number;
		wins: number;
		games: number;
		winRate: number;
	}[];
	pairs: typeof CDEC_PAIRS;
	pairsTotal: number;
	matches: typeof CDEC_MATCHES;
	heroes: typeof CDEC_HEROES;
	funBoards: typeof CDEC_FUN_BOARDS;
	reports: typeof CDEC_REPORTS;
	archive: typeof CDEC_ARCHIVE;
};

assert.equal(snapshot.schema, 4, '当前完整站内快照 schema 应为 4');
assert.equal(snapshot.meta.snapshotAt, '2026-12-31T16:03:40+08:00');
assert.equal(snapshot.meta.snapshotLabel, '2026-12-31 16:03');
assert.equal(snapshot.meta.dayLabel, '第 3 比赛日');
assert.equal(snapshot.meta.dayIndex, 3);
assert.equal(snapshot.meta.dayTotal, 9);
assert.deepEqual(snapshot.meta.counts, {
	players: 104,
	games: 195,
	todayGames: 27,
	liveGames: 5,
});
assert.equal(snapshot.meta.aggregate.todayRecorded, 32);
assert.equal(snapshot.meta.aggregate.totalPlayerAppearances, 1950);
assert.equal(snapshot.meta.aggregate.heroAppearances, 1947);
assert.equal(snapshot.meta.aggregate.heroPickPlayers, 1052);
assert.equal(snapshot.meta.aggregate.radiantWins, 116);
assert.equal(snapshot.meta.aggregate.direWins, 79);
assert.equal(snapshot.meta.aggregate.draws, 0);
assert.equal(snapshot.meta.aggregate.kills, 10841);
assert.equal(snapshot.meta.aggregate.avgDuration, 3166);
const ALLOWED_AVATAR_URL = /^https:\/\/(?:apic\.douyucdn\.cn|avatars\.steamstatic\.com)\//;
const fixtureUrls = fixtureText.match(/https?:\/\/[^\s"']+/g) ?? [];
assert.ok(
	fixtureUrls.length > 0 && fixtureUrls.every((url) => ALLOWED_AVATAR_URL.test(url)),
	'fixture 只允许保留公开图床的头像地址，不能有外站跳转地址',
);
assert.ok(snapshot.meta.sources.length >= 2, '快照必须列明官方与社区来源');
assert.ok(
	snapshot.meta.sources.some((source) => source.name.includes('碰碰车档案') && source.name.includes('独立第三方')),
	'来源数据要保留独立第三方统计署名',
);
assert.deepEqual(CDEC_GUIDE_META, snapshot.meta, '页面元数据必须与快照一致');
ok('完整快照口径：16:03 快照、104 人、195 场已结算与 5 场进行中');

assert.equal(CDEC_RULES.format, '5V5 队长模式');
assert.equal(CDEC_RULES.startDate, '2026-12-29');
assert.equal(CDEC_RULES.endDate, '2027-01-06');
assert.equal(CDEC_RULES.windowOpen, true);
assert.equal(CDEC_RULES.initialScore, 100);
assert.equal(CDEC_RULES.winPoint, 2);
assert.equal(CDEC_RULES.lossPoint, -1.5);
assert.equal(CDEC_RULES.drawPoint, 0);
assert.equal(CDEC_RULES.minScore, 0);
assert.equal(CDEC_RULES.acceptSeconds, 60);
assert.equal(CDEC_RULES.turnSeconds, 60);
assert.equal(CDEC_RULES.exemptionsPerDay, 2);
assert.equal(CDEC_RULES.cooldownSeconds, 600);
assert.equal(CDEC_RULES.waitMinutes, 20);
assert.equal(CDEC_RULES.exitMinutes, 3);
assert.deepEqual(
	CDEC_RULES.lineups.map((lineup) => [lineup.senior, lineup.mid, lineup.student]),
	[
		[1, 0, 4],
		[0, 1, 4],
		[2, 0, 3],
		[0, 2, 3],
		[1, 1, 3],
	],
	'五套对称阵容要与官网规则一致',
);
for (const lineup of CDEC_RULES.lineups) {
	assert.equal(lineup.senior + lineup.mid + lineup.student, 5, '每队必须正好 5 人');
	assert.ok(lineup.student >= 3 && lineup.captain.trim(), '学员人数与队长说明不能缺失');
}
assert.deepEqual(CDEC_RULES, snapshot.rules, '规则必须与快照一致');
ok('赛制、积分与五套阵容');

assert.equal(CDEC_SCHEDULE.length, 9, '赛程应覆盖 9 个比赛日');
assert.deepEqual(
	CDEC_SCHEDULE.map((day) => [day.date, day.dayIndex, day.games, day.pending, day.status]),
	[
		['2026-12-29', 1, 83, 0, 'done'],
		['2026-12-30', 2, 85, 0, 'done'],
		['2026-12-31', 3, 27, 5, 'today'],
		['2027-01-01', 4, 0, 0, 'upcoming'],
		['2027-01-02', 5, 0, 0, 'upcoming'],
		['2027-01-03', 6, 0, 0, 'upcoming'],
		['2027-01-04', 7, 0, 0, 'upcoming'],
		['2027-01-05', 8, 0, 0, 'upcoming'],
		['2027-01-06', 9, 0, 0, 'upcoming'],
	],
	'每日赛程要与 2026-12-31 16:03 快照一致',
);
assert.equal(
	CDEC_SCHEDULE.reduce((sum, day) => sum + day.games, 0),
	CDEC_GUIDE_META.counts.games,
	'每日已结算合计要等于总已结算场次',
);
assert.equal(
	CDEC_SCHEDULE.reduce((sum, day) => sum + day.pending, 0),
	CDEC_GUIDE_META.counts.liveGames,
	'每日进行中合计要等于进行中场次',
);
assert.deepEqual(CDEC_SCHEDULE, snapshot.schedule, '赛程必须与快照一致');
ok('九日赛程与总进度');

assert.equal(CDEC_PLAYERS.length, 104, '完整总榜应包含全部 104 位选手');
assert.deepEqual(CDEC_PLAYERS, snapshot.players, '完整总榜必须与快照一致');
assert.deepEqual(
	CDEC_PLAYERS.reduce(
		(counts, player) => {
			counts[player.role] += 1;
			return counts;
		},
		{ senior: 0, mid: 0, student: 0 },
	),
	{ senior: 16, mid: 14, student: 74 },
	'三种身份人数要与快照一致',
);
assert.equal(new Set(CDEC_PLAYERS.map((player) => player.id)).size, 104, '选手 ID 不能重复');
assert.equal(new Set(CDEC_PLAYERS.map((player) => player.name)).size, 104, '选手姓名不能重复');
for (const [index, player] of CDEC_PLAYERS.entries()) {
	assert.equal(player.rank, index + 1, `${player.name} 的排名必须连续`);
	assert.equal(player.wins + player.losses + player.draws, player.games, `${player.name} 的胜平负合计要等于场次`);
	assert.ok(player.games > 0 && player.wins >= 0 && player.losses >= 0 && player.draws >= 0);
	assert.ok(
		Math.abs(player.winRate - Math.round((player.wins / player.games) * 1000) / 10) <= 0.11,
		`${player.name} 的胜率要与战绩一致`,
	);
	assert.ok(player.recent.every((item) => ['W', 'L', 'D'].includes(item)));
	assert.ok(player.topHeroes.length > 0, `${player.name} 应有常用英雄明细`);
	assert.ok(ALLOWED_AVATAR_URL.test(player.avatar), `${player.name} 的头像地址必须来自允许的公开图床`);
	assert.ok(player.avatarKey.trim(), `${player.name} 应有头像缓存键`);
}
assert.equal(CDEC_PLAYERS[0]?.name, '狗哥');
assert.equal(CDEC_PLAYERS[0]?.score, 128.5);
assert.equal(CDEC_ROLE_LEADERS.length, 3);
assert.deepEqual(
	CDEC_ROLE_LEADERS.map((leader) => [leader.key, leader.player.name, leader.player.rank, leader.player.score]),
	[
		['senior', 'xxs', 12, 115.5],
		['mid', 'tzy', 3, 121.5],
		['student', '狗哥', 1, 128.5],
	],
	'三位身份领跑要与 16:03 快照一致',
);
for (const leader of CDEC_ROLE_LEADERS) {
	const definition = CDEC_ROLE_DEFINITIONS.find((role) => role.key === leader.key);
	assert.ok(definition, `缺少身份定义：${leader.key}`);
	assert.equal(leader.player.role, leader.key);
	assert.ok(leader.short.trim() && leader.scope.trim() && leader.note.trim());
}
assert.equal(new Set(CDEC_ROLE_LEADERS.map((leader) => leader.key)).size, 3);
ok('104 人完整总榜与三位身份领跑');

assert.equal(CDEC_MATCHES.length, 200, '对局记录应为 200 场');
assert.deepEqual(CDEC_MATCHES, snapshot.matches, '对局记录必须与快照一致');
assert.equal(CDEC_MATCHES.filter((match) => match.status === 'finished').length, 195);
assert.equal(CDEC_MATCHES.filter((match) => match.status === 'live').length, 5);
assert.equal(CDEC_MATCHES.filter((match) => match.status === 'pending').length, 0);
assert.equal(CDEC_MATCHES.filter((match) => match.day === '2026-12-31').length, 32);
assert.equal(new Set(CDEC_MATCHES.map((match) => match.id)).size, 200, '对局 ID 不能重复');
const heroIds = new Set(CDEC_HEROES.map((hero) => hero.heroId));
let totalAppearances = 0;
let missingHeroesInFinished = 0;
let totalKills = 0;
let radiantWins = 0;
let direWins = 0;
for (const match of CDEC_MATCHES) {
	assert.equal(match.players.length, 10, `对局 ${match.id} 应有 10 位选手`);
	assert.equal(match.players.filter((player) => player.side === 1).length, 5, `对局 ${match.id} 天辉应为 5 人`);
	assert.equal(match.players.filter((player) => player.side === 2).length, 5, `对局 ${match.id} 夜魇应为 5 人`);
	for (const player of match.players) {
		assert.ok(['senior', 'mid', 'student'].includes(player.role), `对局 ${match.id} 身份无效`);
		if (player.heroId != null) {
			assert.ok(heroIds.has(player.heroId), `对局 ${match.id} 的英雄 ${player.heroId} 不在英雄表`);
		} else if (match.status === 'finished') {
			missingHeroesInFinished += 1;
		}
	}
	if (match.status === 'finished') {
		assert.ok(match.winner === 1 || match.winner === 2, `对局 ${match.id} 缺少胜方`);
		assert.ok(Number.isInteger(match.radiantScore) && Number.isInteger(match.direScore));
		assert.ok((match.durationSec ?? 0) > 0, `对局 ${match.id} 时长无效`);
		totalAppearances += match.players.length;
		totalKills += (match.radiantScore ?? 0) + (match.direScore ?? 0);
		if (match.winner === 1) radiantWins += 1;
		if (match.winner === 2) direWins += 1;
		for (const player of match.players) {
			assert.ok(player.win === 0 || player.win === 1);
			assert.ok(player.delta === 2 || player.delta === -1.5);
		}
	} else {
		assert.equal(match.winner, null, `进行中对局 ${match.id} 不应写入胜方`);
		assert.ok(match.players.every((player) => player.win === null && player.delta === null));
	}
}
assert.equal(totalAppearances, 1950);
assert.equal(missingHeroesInFinished, 3, '已结算记录中缺英雄的选手应保持 3 条，不补造');
assert.equal(totalKills, 10841);
assert.equal(radiantWins, 116);
assert.equal(direWins, 79);
ok('200 场对局、10 人阵容与胜负积分完整性');

assert.equal(CDEC_HEROES.length, 112, '英雄表应包含全部 112 位英雄');
assert.deepEqual(CDEC_HEROES, snapshot.heroes, '英雄表必须与快照一致');
assert.equal(new Set(CDEC_HEROES.map((hero) => hero.heroId)).size, 112, '英雄编号不能重复');
assert.equal(new Set(CDEC_HEROES.map((hero) => hero.icon)).size, 112, '112 位英雄应各自对应唯一图标键');
let heroGames = 0;
let heroWins = 0;
let heroPickPlayers = 0;
for (const [index, hero] of CDEC_HEROES.entries()) {
	assert.equal(hero.rank, index + 1, `${hero.name} 的英雄排名必须连续`);
	assert.equal(hero.wins + hero.losses + hero.draws, hero.games, `${hero.name} 的胜平负合计要等于出场`);
	assert.ok(
		Math.abs(hero.rate - Math.round((hero.wins / hero.games) * 1000) / 10) <= 0.11,
		`${hero.name} 的胜率要与胜场一致`,
	);
	assert.equal(hero.pickPlayers, hero.players.length, `${hero.name} 的使用人数要与使用者明细一致`);
	assert.equal(
		hero.players.reduce((total, player) => total + player.games, 0),
		hero.games,
		`${hero.name} 的使用者出场合计要等于英雄出场`,
	);
	assert.equal(
		hero.players.reduce((total, player) => total + player.wins, 0),
		hero.wins,
		`${hero.name} 的使用者胜场合计要等于英雄胜场`,
	);
	for (const player of hero.players) {
		assert.ok(player.name.trim() && player.games > 0 && player.wins <= player.games);
		assert.ok(['senior', 'mid', 'student'].includes(player.role));
	}
	assert.match(hero.icon, /^[a-z0-9_]+$/, `${hero.name} 的英雄图标键无效`);
	heroGames += hero.games;
	heroWins += hero.wins;
	heroPickPlayers += hero.pickPlayers;
}
assert.equal(heroGames, 1947);
assert.equal(heroWins, 974);
assert.equal(heroPickPlayers, 1052);
assert.equal(CDEC_HEROES[0]?.name, '巫妖');
assert.equal(CDEC_HEROES[0]?.games, 110);
assert.equal(CDEC_HEROES[0]?.wins, 58);
ok('112 位英雄与完整使用者明细');

assert.equal(CDEC_FUN_BOARDS.length, 16, '应展示全部 16 个趣味榜');
assert.deepEqual(CDEC_FUN_BOARDS, snapshot.funBoards, '趣味榜必须与快照一致');
assert.deepEqual(
	CDEC_FUN_BOARDS.map((board) => board.key),
	[
		'heropool',
		'onetrick',
		'loser',
		'climber',
		'winrun',
		'loserun',
		'hardhead',
		'coinflip',
		'dayking',
		'nightking',
		'nightowl',
		'fast',
		'slow',
		'dragon',
		'past',
		'god',
	],
	'趣味榜 key 与顺序要与快照一致',
);
assert.equal(
	CDEC_FUN_BOARDS.reduce((total, board) => total + board.rows.length, 0),
	76,
	'16 个趣味榜合计应有 76 条行记录',
);
for (const board of CDEC_FUN_BOARDS) {
	assert.ok(board.title.trim() && board.note.trim() && board.rows.length > 0);
	for (const row of board.rows) {
		assert.ok(row.name.trim() && row.value.trim() && row.sub.trim());
	}
}
ok('16 个社区趣味榜全部保留');

assert.equal(CDEC_PAIRS.length, 12);
assert.equal(CDEC_PAIRS_TOTAL, 1072);
assert.deepEqual(CDEC_PAIRS, snapshot.pairs, '带飞榜必须与快照一致');
for (const pair of CDEC_PAIRS) {
	assert.ok(pair.mentor.name.trim() && pair.student.name.trim());
	assert.ok(pair.games > 0 && pair.wins > 0 && pair.wins <= pair.games);
	assert.ok(['senior', 'mid'].includes(pair.mentor.role));
	assert.equal(pair.student.role, 'student');
}
ok('12 组导师带飞榜与 1,072 组总数');

assert.equal(CDEC_REPORTS.length, 3, '每日战报应覆盖 3 个比赛日');
assert.deepEqual(CDEC_REPORTS, snapshot.reports, '每日战报必须与快照一致');
let reportGames = 0;
let reportKills = 0;
for (const report of CDEC_REPORTS) {
	assert.ok(report.hasData && report.summary.games > 0);
	assert.equal(report.summary.radiantWins + report.summary.direWins, report.summary.games);
	assert.equal(report.records.length, 6, `${report.date} 应有 6 条纪录`);
	assert.equal(report.topHeroes.length, 12, `${report.date} 应保留 12 位当日英雄`);
	assert.ok(report.movers.up.length > 0 && report.movers.down.length > 0, `${report.date} 应有完整涨跌名单`);
	assert.equal(report.redblack.red.length, 3);
	assert.equal(report.redblack.black.length, 3);
	for (const mover of [...report.movers.up, ...report.movers.down]) {
		assert.ok(mover.name.trim() && mover.games > 0 && Number.isFinite(mover.delta));
	}
	reportGames += report.summary.games;
	reportKills += report.summary.kills;
}
assert.equal(reportGames, CDEC_GUIDE_META.counts.games);
assert.equal(reportKills, CDEC_GUIDE_META.aggregate.kills);
assert.deepEqual(
	CDEC_REPORTS.map((report) => [report.date, report.summary.games, report.movers.up.length, report.movers.down.length]),
	[
		['2026-12-29', 83, 61, 36],
		['2026-12-30', 85, 65, 31],
		['2026-12-31', 27, 50, 33],
	],
	'每日场次与涨跌名单人数要与快照一致',
);
ok('3 日完整战报：纪录、12 英雄、红黑榜与完整涨跌名单');

assert.deepEqual(CDEC_ARCHIVE, snapshot.archive, '归档摘要必须与快照一致');
assert.equal(CDEC_ARCHIVE.players, 107);
assert.equal(CDEC_ARCHIVE.rooms, 93);
assert.equal(CDEC_ARCHIVE.games, 98);
assert.equal(CDEC_ARCHIVE.pairsTotal, 543);
assert.equal(CDEC_ARCHIVE.topPlayers.length, 10);
for (const player of CDEC_ARCHIVE.topPlayers) {
	assert.ok(player.id.trim() && player.avatarKey.trim(), `归档选手 ${player.name} 缺少头像信息`);
	assert.ok(ALLOWED_AVATAR_URL.test(player.avatar), `归档选手 ${player.name} 的头像地址不在允许图床内`);
}
ok('含季前赛的社区归档摘要');

{
	const cdec = EVENTS.find((event) => event.slug === 'cdec') as TimedEventGuide | undefined;
	assert.ok(cdec, '活动登记表必须登记 cdec');
	assert.equal(cdec.title, '斗鱼宝可梦碰碰车 S1');
	assert.equal(cdec.shortTitle, '碰碰车 S1');
	assert.equal(eventPhase(cdec, Date.parse('2026-12-31T16:03:40+08:00')), 'active');
	assert.equal(eventPhase(cdec, Date.parse('2027-01-07T00:00:00+08:00')), 'ended');
	assert.match(
		readFileSync(new URL('../src/pages/events/[slug].astro', import.meta.url), 'utf8'),
		/cdec: CdecGuide/,
		'活动路由要有 cdec 的独立正文映射',
	);
}
ok('活动生命周期与路由接线');

{
	const dataFile = readFileSync(new URL('../src/data/cdecGuideData.ts', import.meta.url), 'utf8');
	const dataUrls = dataFile.match(/https?:\/\/[^\s"']+/g) ?? [];
	assert.ok(
		dataUrls.length > 0 && dataUrls.every((url) => ALLOWED_AVATAR_URL.test(url)),
		'生成数据只允许保留公开图床的头像地址，不能有外站跳转地址',
	);
	for (const name of [
		'CDEC_GUIDE_META',
		'CDEC_RULES',
		'CDEC_SCHEDULE',
		'CDEC_PLAYERS',
		'CDEC_ROLE_LEADERS',
		'CDEC_PAIRS',
		'CDEC_PAIRS_TOTAL',
		'CDEC_MATCHES',
		'CDEC_HEROES',
		'CDEC_FUN_BOARDS',
		'CDEC_REPORTS',
		'CDEC_ARCHIVE',
	]) {
		assert.match(dataFile, new RegExp(`export const ${name}\\b`), `生成数据要导出 ${name}`);
	}
}
ok('生成数据导出完整且无外链');

{
	assert.ok(existsSync(new URL('../src/components/events/CdecGuide.astro', import.meta.url)));
	assert.ok(!existsSync(new URL('../public/events/cdec', import.meta.url)), '不保留官方复制素材目录');
	const component = readFileSync(new URL('../src/components/events/CdecGuide.astro', import.meta.url), 'utf8');
	assert.match(component, /event: TimedEventGuide/);
	assert.match(component, /event\.officialEndsAt/, '官方结束展示要读取登记表');
	assert.match(component, /event\.reviewBy/, '复核截止展示要读取登记表');
	for (const token of [
		'CDEC_GUIDE_META',
		'CDEC_RULES',
		'CDEC_SCHEDULE',
		'CDEC_PLAYERS',
		'CDEC_ROLE_LEADERS',
		'CDEC_PAIRS',
		'CDEC_PAIRS_TOTAL',
		'CDEC_MATCHES',
		'CDEC_HEROES',
		'CDEC_FUN_BOARDS',
		'CDEC_REPORTS',
		'CDEC_ARCHIVE',
	]) {
		assert.match(component, new RegExp(token), `页面要消费 ${token}`);
	}
	assert.doesNotMatch(component, /CDEC_DIGEST/, '页面不能回退到旧版精简摘要字段');
	assert.match(component, /id="leaderboard"/);
	assert.match(component, /id="matches"/);
	assert.match(component, /id="heroes"/);
	assert.match(component, /id="pairs"/);
	assert.match(component, /id="boards"/);
	assert.match(component, /id="reports"/);
	assert.match(component, /id="archive"/);
	assert.match(component, /id="sources"/);
	assert.match(component, /完整总榜/);
	assert.match(component, /全部对局/);
	assert.match(component, /英雄数据/);
	assert.match(component, /导师带飞榜/);
	assert.match(component, /趣味榜单/);
	assert.match(component, /每日战报/);
	assert.match(component, /来源与时效/);
	assert.match(component, /本站视角/);
	assert.match(component, /data-cdec-role-filter/, '完整总榜要提供身份筛选');
	assert.match(component, /data-cdec-player-search/, '完整总榜要提供搜索');
	assert.match(component, /data-cdec-hero-search/, '英雄区要提供搜索');
	assert.match(component, /data-cdec-player-row/, '页面要渲染完整总榜行');
	assert.match(component, /data-cdec-match=/, '页面要渲染逐场对局');
	assert.match(component, /data-cdec-hero-row/, '页面要渲染英雄行');
	assert.match(component, /data-cdec-board=/, '页面要渲染趣味榜');
	assert.match(component, /snapshotLabel/, '页面要标出静态快照时间');
	assert.match(component, /组队配方/);
	assert.match(component, /积分账本/);
	assert.match(component, /不是官方结论/, '本站观察不能伪装成官方结论');
	assert.match(component, /不代表官方/);
	assert.match(
		component,
		/officialSources = CDEC_GUIDE_META\.sources\.filter\(\(source\) => source\.kind === '官方口径'\)/,
		'来源区只展示官方赛事页卡片',
	);
	assert.doesNotMatch(component, /sources\.map\(/, '页面不再展开社区来源卡片');
	assert.doesNotMatch(component, /https?:\/\//i, '专题正文不得出现任何外部地址');
	assert.doesNotMatch(component, /target\s*=\s*["']_blank["']/, '专题正文不得打开新窗口跳转');
	assert.match(component, /localizeAvatars/, '选手头像要走站内本地化流程');
	assert.match(component, /localizePatchIcons/, '英雄图标要复用站内本地化图标库');
	assert.match(component, /<Avatar\b/, '头像渲染要使用带失败兜底的站内组件');
	assert.doesNotMatch(component, /<img\b[^>]*src=["']https?:/i, '页面不得直接热链外站图片');
	assert.doesNotMatch(
		component,
		/season-title\.webp|role-phoenix\.webp|role-owl\.webp|role-sprout\.webp/,
		'页面不得引用官方复制素材',
	);
	assert.doesNotMatch(component, /2027 年 1 月 6 日/, '官方结束日不能绕过登记表写死在正文');
	const navLinks = [...component.matchAll(/href:\s*'([^']+)'/g)].map(
		(match) => match[1] ?? '',
	);
	assert.ok(navLinks.length > 0, '页面应有本页目录锚点');
	assert.ok(navLinks.every((href) => href.startsWith('#')), '目录锚点只能指向本页');
	const hrefs = [...component.matchAll(/href=(?:"([^"]+)"|\{`([^`]+)`\})/g)].map(
		(match) => match[1] ?? match[2] ?? '',
	);
	assert.ok(hrefs.every((href) => href.startsWith('#')), '正文中的跳转只能指向本页锚点');
	assert.ok(
		component.includes('data-cdec-role-filter') &&
			component.includes('data-cdec-player-search') &&
			component.includes('data-cdec-hero-search'),
		'筛选交互必须对应站内数据',
	);
}
ok('原创页面结构与素材边界：完整数据、自绘设计、全程站内展示');

console.log(`cdecGuide 全部断言通过（${cases} 组）`);
