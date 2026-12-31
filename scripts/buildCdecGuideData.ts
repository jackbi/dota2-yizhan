import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/**
 * 从 CDEC 完整站内快照（schema 4）重建 `src/data/cdecGuideData.ts`。
 *
 * 快照合并官方公开状态与社区站公开统计，保留 104 位选手、200 场对局记录
 * （195 场已结算 + 5 场进行中/待结算）、112 位英雄明细、104 份主播档案、
 * 16 个趣味榜与 3 日战报摘要；除用于本地化头像/图标的公开图片地址外，
 * 不保留任何外部跳转地址。
 *
 * 运行：node --experimental-strip-types scripts/buildCdecGuideData.ts
 */

type CdecRoleKey = 'senior' | 'mid' | 'student';
type CdecScheduleStatus = 'done' | 'today' | 'upcoming';
type CdecMatchStatus = 'finished' | 'live' | 'pending';

interface RawPlayerHero {
	heroId: number;
	name: string;
	games: number;
	wins: number;
	rate: number;
}

interface RawPlayer {
	id: string;
	rank: number;
	name: string;
	role: CdecRoleKey;
	score: number;
	games: number;
	wins: number;
	losses: number;
	draws: number;
	winRate: number;
	eligible: boolean;
	status: string;
	recent: string[];
	recentText: string;
	today: { games: number; wins: number; losses: number; draws: number };
	delta: number;
	rankPrev: number | null;
	rankDelta: number;
	streamRoom: string;
	live: boolean;
	heat: number;
	anchorRank: number | null;
	ob: boolean;
	douyu: string;
	avatar: string;
	avatarKey: string;
	topHeroes: RawPlayerHero[];
}

interface RawScheduleDay {
	date: string;
	dayIndex: number;
	phase: string;
	phaseLabel: string;
	games: number;
	pending: number;
	status: CdecScheduleStatus;
}

interface RawRoleLeader {
	key: CdecRoleKey;
	name: string;
	playerId: string;
	playerName: string;
	rank: number;
	score: number;
	wins: number;
	games: number;
	winRate: number;
}

interface RawPair {
	mentor: { id: string; name: string; role: CdecRoleKey };
	student: { id: string; name: string; role: CdecRoleKey };
	games: number;
	wins: number;
	rate: number;
}

interface RawMatchPlayer {
	id: string;
	name: string;
	role: CdecRoleKey;
	side: number | null;
	heroId: number | null;
	isCaptain: boolean;
	win: number | null;
	delta: number | null;
}

interface RawMatch {
	id: number;
	day: string;
	status: CdecMatchStatus;
	stage: string;
	winner: number | null;
	radiantScore: number | null;
	direScore: number | null;
	start: number | null;
	endedAt: number | null;
	durationSec: number | null;
	levelLabel: string;
	slots: number[] | null;
	note: string;
	players: RawMatchPlayer[];
}

interface RawHeroPlayer {
	id: string;
	name: string;
	role: CdecRoleKey;
	games: number;
	wins: number;
	losses: number;
	rate: number;
}

interface RawHero {
	heroId: number;
	name: string;
	icon: string;
	games: number;
	wins: number;
	losses: number;
	draws: number;
	rate: number;
	pickPlayers: number;
	rank: number;
	players: RawHeroPlayer[];
}

interface RawFunRow {
	name: string;
	role: CdecRoleKey;
	value: string;
	sub: string;
}

interface RawFunBoard {
	key: string;
	title: string;
	note: string;
	rows: RawFunRow[];
}

interface RawMover {
	id: string;
	name: string;
	role: CdecRoleKey;
	delta: number;
	games: number;
	wins: number;
	score: number;
	rank: number;
}

interface RawReport {
	date: string;
	phaseLabel: string;
	dayIndex: number;
	hasData: boolean;
	summary: {
		games: number;
		decided: number;
		draws: number;
		kills: number;
		avgDuration: number;
		radiantWins: number;
		direWins: number;
	};
	movers: { up: RawMover[]; down: RawMover[] };
	redblack: { red: RawMover[]; black: RawMover[] };
	records: { label: string; value: string; sub: string }[];
	topHeroes: { heroId: number; name: string; games: number; wins: number; rate: number }[];
	extrema: {
		maxKills: { id: number; radiant: number; dire: number; total: number } | null;
		maxMargin: { id: number; radiant: number; dire: number; margin: number } | null;
		longest: { id: number; durationSec: number } | null;
		shortest: { id: number; durationSec: number } | null;
	};
}

interface RawSnapshot {
	schema: number;
	meta: {
		snapshotAt: string;
		snapshotLabel: string;
		dayLabel: string;
		dayIndex: number;
		dayTotal: number;
		counts: { players: number; games: number; todayGames: number; liveGames: number };
		aggregate: {
			todayRecorded: number;
			totalPlayerAppearances: number;
			heroAppearances: number;
			heroPickPlayers: number;
			radiantWins: number;
			direWins: number;
			draws: number;
			kills: number;
			avgDuration: number;
		};
		sources: { name: string; kind: string; note: string }[];
	};
	rules: {
		format: string;
		startDate: string;
		endDate: string;
		windowOpen: boolean;
		initialScore: number;
		winPoint: number;
		lossPoint: number;
		drawPoint: number;
		minScore: number;
		acceptSeconds: number;
		turnSeconds: number;
		exemptionsPerDay: number;
		cooldownSeconds: number;
		waitMinutes: number;
		exitMinutes: number;
		lineups: { senior: number; mid: number; student: number; captain: string }[];
		priority: string;
		interval: number;
		maxDelay: number;
		startTime: string;
		endTime: string;
		open: string;
		close: string;
	};
	schedule: RawScheduleDay[];
	players: RawPlayer[];
	roleLeaders: RawRoleLeader[];
	pairs: RawPair[];
	pairsTotal: number;
	matches: RawMatch[];
	heroes: RawHero[];
	funBoards: RawFunBoard[];
	reports: RawReport[];
	archive: {
		players: number;
		rooms: number;
		games: number | null;
		pairsTotal: number | null;
		topPlayers: {
			id: string;
			name: string;
			role: CdecRoleKey;
			score: number;
			games: number;
			wins: number;
			rate: number;
			rank: number;
			avatar: string;
			avatarKey: string;
		}[];
	};
}

const raw = JSON.parse(
	readFileSync(new URL('./fixtures/cdec-snapshot-2026-12-31.json', import.meta.url), 'utf8'),
) as RawSnapshot;

if (raw.schema !== 4) throw new Error(`不支持的 CDEC 快照 schema：${raw.schema}`);
const ALLOWED_AVATAR_URL = /^https:\/\/(?:apic\.douyucdn\.cn|avatars\.steamstatic\.com)\//;
function validateExternalImages(snapshot: RawSnapshot): void {
	for (const player of snapshot.players) {
		if (!player.avatar.trim() || !player.avatarKey.trim()) {
			throw new Error(`${player.name} 缺少头像地址或缓存键`);
		}
		if (!ALLOWED_AVATAR_URL.test(player.avatar)) {
			throw new Error(`${player.name} 的头像地址不在允许的公开图床内`);
		}
	}
	for (const player of snapshot.archive.topPlayers) {
		if (!player.avatar?.trim() || !player.avatarKey?.trim() || !player.id?.trim()) {
			throw new Error(`${player.name} 的归档头像信息不完整`);
		}
		if (!ALLOWED_AVATAR_URL.test(player.avatar)) {
			throw new Error(`${player.name} 的归档头像地址不在允许的公开图床内`);
		}
	}
	const stripped = JSON.parse(JSON.stringify(snapshot)) as RawSnapshot;
	for (const player of stripped.players) player.avatar = '';
	for (const player of stripped.archive.topPlayers) player.avatar = '';
	if (/https?:\/\//i.test(JSON.stringify(stripped))) {
		throw new Error('CDEC 快照除头像来源外不能包含任何外部地址');
	}
}
validateExternalImages(raw);
if (
	!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+08:00$/.test(raw.meta.snapshotAt) ||
	raw.meta.snapshotLabel !== raw.meta.snapshotAt.slice(0, 16).replace('T', ' ')
) {
	throw new Error('CDEC 快照时间与展示时间不一致');
}
if (raw.meta.sources.length === 0) throw new Error('CDEC 快照必须列明资料来源');
for (const source of raw.meta.sources) {
	if (!source.name.trim() || !source.kind.trim() || !source.note.trim()) {
		throw new Error('CDEC 资料来源字段不完整');
	}
}

const roleKeys: readonly CdecRoleKey[] = ['senior', 'mid', 'student'];
const roleDefinitions = [
	{
		key: 'senior',
		name: '高级导师',
		short: '高导',
		scope: '每队可 1 或 2 名',
		note: '两名高级导师同队时，随机一位担任队长。',
	},
	{
		key: 'mid',
		name: '中级导师',
		short: '中导',
		scope: '每队可 1 或 2 名',
		note: '与一名高级导师同队时由高级导师任队长；单独带队时是唯一导师。',
	},
	{
		key: 'student',
		name: '学员',
		short: '学员',
		scope: '每队 3 或 4 名',
		note: '每队 3–4 人，由双方队长按顺序交替挑选，最后一名自动归队。',
	},
] as const;

if (raw.players.length !== raw.meta.counts.players) {
	throw new Error(`选手数量 ${raw.players.length} 与快照声明 ${raw.meta.counts.players} 不一致`);
}
const seenPlayerIds = new Set<string>();
const seenPlayerNames = new Set<string>();
for (const [index, player] of raw.players.entries()) {
	if (player.rank !== index + 1) throw new Error(`选手排名不连续：${player.name}`);
	if (!player.id.trim() || seenPlayerIds.has(player.id)) throw new Error(`选手 ID 无效或重复：${player.name}`);
	if (!player.name.trim() || seenPlayerNames.has(player.name)) throw new Error(`选手名字无效或重复：${player.name}`);
	seenPlayerIds.add(player.id);
	seenPlayerNames.add(player.name);
	if (!roleKeys.includes(player.role)) throw new Error(`${player.name} 的身份无效：${player.role}`);
	if (player.games <= 0 || player.wins < 0 || player.losses < 0 || player.draws < 0) {
		throw new Error(`${player.name} 的战绩字段无效`);
	}
	if (player.wins + player.losses + player.draws !== player.games) {
		throw new Error(`${player.name} 的胜平负合计与场次不一致`);
	}
	const expectedRate = Math.round((player.wins / player.games) * 1000) / 10;
	if (Math.abs(player.winRate - expectedRate) > 0.11) {
		throw new Error(`${player.name} 的胜率与战绩不一致`);
	}
	if (player.recent.length > 5 || player.recent.some((item) => !['W', 'L', 'D'].includes(item))) {
		throw new Error(`${player.name} 的近五场记录无效`);
	}
	for (const hero of player.topHeroes) {
		if (hero.games <= 0 || hero.wins < 0 || hero.wins > hero.games) {
			throw new Error(`${player.name} 的常用英雄数据无效`);
		}
	}
}
for (const hero of raw.heroes) {
	if (!/^[a-z0-9_]+$/.test(hero.icon)) {
		throw new Error(`${hero.name} 的英雄图标键无效`);
	}
}

for (const role of roleKeys) {
	const leader = raw.roleLeaders.find((item) => item.key === role);
	if (!leader) throw new Error(`缺少 ${role} 身份领跑`);
	const player = raw.players.find((item) => item.id === leader.playerId);
	if (!player || player.role !== role || player.rank !== leader.rank) {
		throw new Error(`${role} 身份领跑与完整总榜不一致`);
	}
}

for (const lineup of raw.rules.lineups) {
	const size = lineup.senior + lineup.mid + lineup.student;
	if (size !== 5 || lineup.student < 3 || !lineup.captain.trim()) {
		throw new Error(`CDEC 阵容配置无效：${JSON.stringify(lineup)}`);
	}
}

const expectedDates = [
	'2026-12-29',
	'2026-12-30',
	'2026-12-31',
	'2027-01-01',
	'2027-01-02',
	'2027-01-03',
	'2027-01-04',
	'2027-01-05',
	'2027-01-06',
];
if (raw.schedule.length !== raw.meta.dayTotal || raw.schedule.length !== expectedDates.length) {
	throw new Error('CDEC 赛程天数与比赛日总数不一致');
}
let scheduledGames = 0;
let scheduledPending = 0;
for (const [index, day] of raw.schedule.entries()) {
	if (day.date !== expectedDates[index] || day.dayIndex !== index + 1) {
		throw new Error(`CDEC 赛程日期或序号无效：${day.date}`);
	}
	if (!Number.isInteger(day.games) || day.games < 0 || !Number.isInteger(day.pending) || day.pending < 0) {
		throw new Error(`${day.date} 的对局数无效`);
	}
	scheduledGames += day.games;
	scheduledPending += day.pending;
	const expectedStatus: CdecScheduleStatus =
		day.dayIndex < raw.meta.dayIndex ? 'done' : day.dayIndex === raw.meta.dayIndex ? 'today' : 'upcoming';
	if (day.status !== expectedStatus) throw new Error(`${day.date} 的赛程状态应为 ${expectedStatus}`);
}
if (scheduledGames !== raw.meta.counts.games) {
	throw new Error(`每日已结算合计 ${scheduledGames} 与总场次 ${raw.meta.counts.games} 不一致`);
}
if (scheduledPending !== raw.meta.counts.liveGames) {
	throw new Error(`每日进行中合计 ${scheduledPending} 与进行中场次 ${raw.meta.counts.liveGames} 不一致`);
}

const countsByStatus: Record<CdecMatchStatus, number> = { finished: 0, live: 0, pending: 0 };
const todayCounts: Record<CdecMatchStatus, number> = { finished: 0, live: 0, pending: 0 };
const seenMatchIds = new Set<number>();
let heroAppearancesFromMatches = 0;
let heroWinsFromMatches = 0;
for (const match of raw.matches) {
	if (seenMatchIds.has(match.id)) throw new Error(`CDEC 对局 ID 重复：${match.id}`);
	seenMatchIds.add(match.id);
	if (!expectedDates.includes(match.day)) throw new Error(`CDEC 对局日期无效：${match.day}`);
	if (!['finished', 'live', 'pending'].includes(match.status)) throw new Error(`CDEC 对局状态无效：${match.id}`);
	countsByStatus[match.status]++;
	if (match.day === '2026-12-31') todayCounts[match.status]++;
	if (match.players.length !== 10) throw new Error(`CDEC 对局 ${match.id} 应有 10 位选手`);
	const radiant = match.players.filter((player) => player.side === 1).length;
	const dire = match.players.filter((player) => player.side === 2).length;
	if (radiant !== 5 || dire !== 5) throw new Error(`CDEC 对局 ${match.id} 的阵营人数无效`);
	for (const player of match.players) {
		if (!roleKeys.includes(player.role)) throw new Error(`CDEC 对局 ${match.id} 的选手身份无效`);
		if (player.heroId !== null && (!Number.isInteger(player.heroId) || player.heroId < 0)) {
			throw new Error(`CDEC 对局 ${match.id} 的英雄编号无效`);
		}
	}
	if (match.status === 'finished') {
		if (match.winner !== 1 && match.winner !== 2) throw new Error(`CDEC 已结算对局 ${match.id} 缺少胜方`);
		if (!Number.isInteger(match.radiantScore) || !Number.isInteger(match.direScore)) {
			throw new Error(`CDEC 已结算对局 ${match.id} 缺少比分`);
		}
		if (!Number.isFinite(match.durationSec) || (match.durationSec ?? 0) <= 0) {
			throw new Error(`CDEC 已结算对局 ${match.id} 的时长无效`);
		}
		for (const player of match.players) {
			if (![0, 1].includes(player.win ?? -1)) throw new Error(`CDEC 已结算对局 ${match.id} 的胜负字段无效`);
			if (player.heroId !== null) {
				heroAppearancesFromMatches++;
				heroWinsFromMatches += player.win ?? 0;
			}
		}
	} else if (match.winner !== null || match.players.some((player) => player.win !== null)) {
		throw new Error(`CDEC 未结算对局 ${match.id} 不应写入胜负`);
	}
}
if (countsByStatus.finished !== raw.meta.counts.games) {
	throw new Error(`已结算对局 ${countsByStatus.finished} 与总场次 ${raw.meta.counts.games} 不一致`);
}
if (todayCounts.finished !== raw.meta.counts.todayGames) {
	throw new Error(`今日已结算 ${todayCounts.finished} 与声明 ${raw.meta.counts.todayGames} 不一致`);
}
if (todayCounts.live + todayCounts.pending !== raw.meta.counts.liveGames) {
	throw new Error(`今日进行中/待结算数量与声明 ${raw.meta.counts.liveGames} 不一致`);
}

const totalPlayerAppearances = raw.matches
	.filter((match) => match.status === 'finished')
	.reduce((total, match) => total + match.players.length, 0);
if (totalPlayerAppearances !== raw.meta.aggregate.totalPlayerAppearances) {
	throw new Error('选手出场人次与快照声明不一致');
}
const totalKills = raw.matches
	.filter((match) => match.status === 'finished')
	.reduce((total, match) => total + (match.radiantScore ?? 0) + (match.direScore ?? 0), 0);
if (totalKills !== raw.meta.aggregate.kills) throw new Error('总击杀数与快照声明不一致');
const radiantWins = raw.matches.filter((match) => match.status === 'finished' && match.winner === 1).length;
const direWins = raw.matches.filter((match) => match.status === 'finished' && match.winner === 2).length;
if (radiantWins !== raw.meta.aggregate.radiantWins || direWins !== raw.meta.aggregate.direWins) {
	throw new Error('天辉/夜魇胜场与快照声明不一致');
}

if (raw.heroes.length !== 112) throw new Error(`CDEC 英雄数据应为 112 位，当前为 ${raw.heroes.length}`);
const seenHeroIds = new Set<number>();
let heroGames = 0;
let heroWins = 0;
for (const hero of raw.heroes) {
	if (!Number.isInteger(hero.heroId) || hero.heroId < 0 || seenHeroIds.has(hero.heroId)) {
		throw new Error(`CDEC 英雄编号无效或重复：${hero.name}`);
	}
	seenHeroIds.add(hero.heroId);
	if (!hero.name.trim() || hero.games <= 0 || hero.wins < 0 || hero.losses < 0 || hero.draws < 0) {
		throw new Error(`${hero.name} 的英雄统计无效`);
	}
	if (hero.wins + hero.losses + hero.draws !== hero.games) {
		throw new Error(`${hero.name} 的胜平负合计与出场数不一致`);
	}
	const expectedRate = Math.round((hero.wins / hero.games) * 1000) / 10;
	if (Math.abs(hero.rate - expectedRate) > 0.11) {
		throw new Error(`${hero.name} 的胜率与胜场不一致`);
	}
	const breakdownGames = hero.players.reduce((total, player) => total + player.games, 0);
	const breakdownWins = hero.players.reduce((total, player) => total + player.wins, 0);
	if (breakdownGames !== hero.games || breakdownWins !== hero.wins) {
		throw new Error(`${hero.name} 的使用者明细与英雄合计不一致`);
	}
	heroGames += hero.games;
	heroWins += hero.wins;
}
if (heroGames !== heroAppearancesFromMatches || heroGames !== raw.meta.aggregate.heroAppearances) {
	throw new Error('英雄出场合计与对局明细或快照声明不一致');
}
if (heroWins !== heroWinsFromMatches) throw new Error('英雄维度胜场与对局明细不一致');

if (raw.funBoards.length === 0) throw new Error('CDEC 趣味榜为空');
if (new Set(raw.funBoards.map((board) => board.key)).size !== raw.funBoards.length) {
	throw new Error('CDEC 趣味榜 key 重复');
}
for (const board of raw.funBoards) {
	if (!board.title.trim() || !board.note.trim() || board.rows.length === 0) {
		throw new Error(`CDEC 趣味榜字段不完整：${board.key}`);
	}
	for (const row of board.rows) {
		if (!row.name.trim() || !row.value.trim() || !row.sub.trim()) {
			throw new Error(`CDEC 趣味榜行不完整：${board.title}`);
		}
	}
}

if (raw.pairs.length === 0) throw new Error('CDEC 导师带飞榜为空');
if (raw.reports.length !== 3) throw new Error('CDEC 每日战报应覆盖 3 个比赛日');
let reportGames = 0;
let reportKills = 0;
for (const report of raw.reports) {
	if (!report.hasData || report.summary.games <= 0) throw new Error(`${report.date} 战报缺少数据`);
	reportGames += report.summary.games;
	reportKills += report.summary.kills;
	if (report.summary.radiantWins + report.summary.direWins !== report.summary.games) {
		throw new Error(`${report.date} 天辉/夜魇胜场与场次不一致`);
	}
	if (report.records.length === 0 || report.topHeroes.length === 0) {
		throw new Error(`${report.date} 战报摘要不完整`);
	}
	if (report.movers.up.length === 0 || report.movers.down.length === 0) {
		throw new Error(`${report.date} 缺少完整涨跌名单`);
	}
}
if (reportGames !== raw.meta.counts.games || reportKills !== raw.meta.aggregate.kills) {
	throw new Error('每日战报合计与快照总量不一致');
}

const roleLeaderPlayers = raw.roleLeaders.map((leader) => {
	const role = roleDefinitions.find((item) => item.key === leader.key);
	const player = raw.players.find((item) => item.id === leader.playerId);
	if (!role || !player) throw new Error(`${leader.key} 身份领跑缺少配置或选手`);
	return { ...role, player };
});

const output = `/**
 * 斗鱼宝可梦碰碰车 S1（CDEC）限时专题的站内完整数据。
 *
 * 本文件由 \`scripts/buildCdecGuideData.ts\` 从
 * \`scripts/fixtures/cdec-snapshot-2026-12-31.json\` 生成，不要直接手改。
 */

export type CdecRoleKey = 'senior' | 'mid' | 'student';
export type CdecScheduleStatus = 'done' | 'today' | 'upcoming';
export type CdecMatchStatus = 'finished' | 'live' | 'pending';

export interface CdecSource {
	name: string;
	kind: string;
	note: string;
}

export interface CdecPlayerHero {
	heroId: number;
	name: string;
	games: number;
	wins: number;
	rate: number;
}

export interface CdecPlayer {
	id: string;
	rank: number;
	name: string;
	role: CdecRoleKey;
	score: number;
	games: number;
	wins: number;
	losses: number;
	draws: number;
	winRate: number;
	eligible: boolean;
	status: string;
	recent: string[];
	recentText: string;
	today: { games: number; wins: number; losses: number; draws: number };
	delta: number;
	rankPrev: number | null;
	rankDelta: number;
	streamRoom: string;
	live: boolean;
	heat: number;
	anchorRank: number | null;
	ob: boolean;
	douyu: string;
	avatar: string;
	avatarKey: string;
	topHeroes: CdecPlayerHero[];
}

export interface CdecRoleDefinition {
	key: CdecRoleKey;
	name: string;
	short: string;
	scope: string;
	note: string;
}

export interface CdecRoleLeader extends CdecRoleDefinition {
	player: CdecPlayer;
}

export interface CdecScheduleDay {
	date: string;
	dayIndex: number;
	phase: string;
	phaseLabel: string;
	games: number;
	pending: number;
	status: CdecScheduleStatus;
}

export interface CdecPair {
	mentor: { id: string; name: string; role: CdecRoleKey };
	student: { id: string; name: string; role: CdecRoleKey };
	games: number;
	wins: number;
	rate: number;
}

export interface CdecMatchPlayer {
	id: string;
	name: string;
	role: CdecRoleKey;
	side: number | null;
	heroId: number | null;
	isCaptain: boolean;
	win: number | null;
	delta: number | null;
}

export interface CdecMatch {
	id: number;
	day: string;
	status: CdecMatchStatus;
	stage: string;
	winner: number | null;
	radiantScore: number | null;
	direScore: number | null;
	start: number | null;
	endedAt: number | null;
	durationSec: number | null;
	levelLabel: string;
	slots: number[] | null;
	note: string;
	players: CdecMatchPlayer[];
}

export interface CdecHeroPlayer {
	id: string;
	name: string;
	role: CdecRoleKey;
	games: number;
	wins: number;
	losses: number;
	rate: number;
}

export interface CdecHero {
	heroId: number;
	name: string;
	icon: string;
	games: number;
	wins: number;
	losses: number;
	draws: number;
	rate: number;
	pickPlayers: number;
	rank: number;
	players: CdecHeroPlayer[];
}

export interface CdecFunRow {
	name: string;
	role: CdecRoleKey;
	value: string;
	sub: string;
}

export interface CdecFunBoard {
	key: string;
	title: string;
	note: string;
	rows: CdecFunRow[];
}

export interface CdecMover {
	id: string;
	name: string;
	role: CdecRoleKey;
	delta: number;
	games: number;
	wins: number;
	score: number;
	rank: number;
}

export interface CdecDailyReport {
	date: string;
	phaseLabel: string;
	dayIndex: number;
	hasData: boolean;
	summary: {
		games: number;
		decided: number;
		draws: number;
		kills: number;
		avgDuration: number;
		radiantWins: number;
		direWins: number;
	};
	movers: { up: CdecMover[]; down: CdecMover[] };
	redblack: { red: CdecMover[]; black: CdecMover[] };
	records: { label: string; value: string; sub: string }[];
	topHeroes: { heroId: number; name: string; games: number; wins: number; rate: number }[];
	extrema: {
		maxKills: { id: number; radiant: number; dire: number; total: number } | null;
		maxMargin: { id: number; radiant: number; dire: number; margin: number } | null;
		longest: { id: number; durationSec: number } | null;
		shortest: { id: number; durationSec: number } | null;
	};
}

export interface CdecArchive {
	players: number;
	rooms: number;
	games: number | null;
	pairsTotal: number | null;
	topPlayers: {
		id: string;
		name: string;
		role: CdecRoleKey;
		score: number;
		games: number;
		wins: number;
		rate: number;
		rank: number;
		avatar: string;
		avatarKey: string;
	}[];
}

export const CDEC_GUIDE_META = ${JSON.stringify(raw.meta, null, '\t')} as const;

export const CDEC_RULES = ${JSON.stringify(raw.rules, null, '\t')} as const;

export const CDEC_ROLE_DEFINITIONS = ${JSON.stringify(roleDefinitions, null, '\t')} as const satisfies readonly CdecRoleDefinition[];

export const CDEC_SCHEDULE: readonly CdecScheduleDay[] = ${JSON.stringify(raw.schedule, null, '\t')};

export const CDEC_PLAYERS: readonly CdecPlayer[] = ${JSON.stringify(raw.players, null, '\t')};

export const CDEC_ROLE_LEADERS: readonly CdecRoleLeader[] = ${JSON.stringify(roleLeaderPlayers, null, '\t')};

export const CDEC_PAIRS: readonly CdecPair[] = ${JSON.stringify(raw.pairs, null, '\t')};

export const CDEC_PAIRS_TOTAL = ${raw.pairsTotal};

export const CDEC_MATCHES: readonly CdecMatch[] = ${JSON.stringify(raw.matches, null, '\t')};

export const CDEC_HEROES: readonly CdecHero[] = ${JSON.stringify(raw.heroes, null, '\t')};

export const CDEC_FUN_BOARDS: readonly CdecFunBoard[] = ${JSON.stringify(raw.funBoards, null, '\t')};

export const CDEC_REPORTS: readonly CdecDailyReport[] = ${JSON.stringify(raw.reports, null, '\t')};

export const CDEC_ARCHIVE: CdecArchive = ${JSON.stringify(raw.archive, null, '\t')};

export const CDEC_TITLE = '斗鱼宝可梦碰碰车 S1';
`;

const target = fileURLToPath(new URL('../src/data/cdecGuideData.ts', import.meta.url));
writeFileSync(target, output);
console.log(
	`cdecGuideData.ts 已生成：${raw.players.length} 位选手、${raw.matches.length} 场对局、${raw.heroes.length} 位英雄、${raw.funBoards.length} 个趣味榜、${raw.reports.length} 日战报`,
);
