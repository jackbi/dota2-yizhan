import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import type { HeroRef, ItemRef } from '../src/lib/gameRefs.ts';
import { buildAnalysisInput, type MatchAnalysisInput } from '../src/lib/matchAnalysis.ts';
import { ANALYSIS_MAX_TOKENS, buildAnalysisMessages, parseAnalysisReply } from '../src/lib/matchAnalysisPrompt.ts';
import type { MatchPlayback, MatchReview, ReviewPlayer } from '../src/lib/matchReview.ts';
import { regionOf, summarizePlayback } from '../src/lib/playbackSummary.ts';
import type { WardSummary } from '../src/lib/wardStats.ts';

/**
 * 赛后分析的自检。
 *
 * 这里不联网、也不判断"分析得好不好"（那要靠人看比赛）。它盯的是三类**会静默出错**的地方：
 *
 * 1. 摘要里的数字口径：峰谷选错、曲线被重复塞点、建筑分类认错 npcId——页面照常渲染，
 *    只是模型读到的是错的；
 * 2. 提示词漏约束：少一句"只能引用给定数字"，模型就会开始回忆版本强弱，而输出从外表看完全正常；
 * 3. 页面对账：复盘页有没有真的挂上面板、脚本找的 id 面板上有没有、别处的入口有没有指到 `#ai`。
 *
 * 跑：`pnpm check`（或 `node --experimental-strip-types scripts/matchAnalysis.check.ts`）。
 */

const heroes = new Map<number, HeroRef>([
	[1, { id: 1, name: '敌法师', img: '', attr: 'AGI' }],
	[2, { id: 2, name: '帕克', img: '', attr: 'INT' }],
]);
const items = new Map<number, ItemRef>([
	[1, { id: 1, name: '狂战斧', img: '', cost: 4000 }],
	[2, { id: 2, name: '治疗药膏', img: '', cost: 100 }],
	[3, { id: 3, name: '黑皇杖', img: '', cost: 3975 }],
]);

const heroName = (heroId: number): string => heroes.get(heroId)?.name ?? `英雄 #${heroId}`;

function player(over: Partial<ReviewPlayer> & { heroId: number; isRadiant: boolean; networth: number }): ReviewPlayer {
	return {
		accountId: null,
		name: `${heroName(over.heroId)}本人`,
		slot: null,
		kills: 5,
		deaths: 3,
		assists: 7,
		level: 20,
		gpm: 500,
		xpm: 600,
		lastHits: 200,
		denies: 10,
		heroDamage: 20000,
		towerDamage: 4000,
		heroHealing: 0,
		position: 'POSITION_1',
		lane: 'SAFE_LANE',
		purchases: [],
		imp: 1.5,
		items: [1, null, null, null, null, null],
		backpack: [null, null, null],
		neutral: null,
		...over,
	};
}

const wards: WardSummary = {
	sides: [
		{ placed: 20, observer: 15, sentry: 5, taken: 4, lost: 2, expired: 9 },
		{ placed: 18, observer: 12, sentry: 6, taken: 2, lost: 4, expired: 8 },
	],
	rows: [],
	unknown: 0,
};

/** 一份 12 分钟的合成对局：曲线前段天辉领先、第 8 分钟被反超，最后又赢回来。 */
const review: MatchReview = {
	matchId: 9012488967,
	source: 'stratz',
	startTime: 1_700_000_000,
	durationSeconds: 2130,
	radiantWin: true,
	radiantName: 'Team XG',
	direName: 'Team Spirit',
	firstBloodTime: 65,
	lanes: { top: 'RADIANT_STOMP', mid: 'TIE', bottom: 'DIRE_STOMP' },
	towersAlive: { radiant: 9, dire: 3 },
	barracksAlive: { radiant: 6, dire: 0 },
	minutes: Array.from({ length: 13 }, (_, minute) => ({
		minute,
		// 第 8 分钟被反超，第 10 分钟一波打回来。
		networthLead: minute < 8 ? 2000 : minute < 10 ? -1000 * (minute - 7) : 6000 * (minute - 9),
		experienceLead: (minute < 8 ? 2000 : 5000) * 1,
		winRate: minute === 0 ? null : 0.5,
	})),
	falls: [
		{ time: 600, npcId: 26, label: '夜魇上路一塔', side: 1, attackerHeroId: 1 },
		{ time: 900, npcId: 38, label: '天辉上路兵营', side: 0, attackerHeroId: 2 },
		{ time: 1200, npcId: 50, label: '天辉王座', side: 0, attackerHeroId: null },
	],
	players: [
		player({
			heroId: 1,
			isRadiant: true,
			networth: 21300,
			// 药膏不算成型件；狂战斧买过两次只留第一次。
			purchases: [
				{ itemId: 2, time: 0 },
				{ itemId: 1, time: 400 },
				{ itemId: 3, time: 1200 },
				{ itemId: 1, time: 1800 },
			],
		}),
		player({ heroId: 2, isRadiant: false, networth: 12000, imp: null, position: 'POSITION_2', lane: 'MID_LANE' }),
	],
	wards,
	didRequestDownload: true,
};

// ---------------------------------------------------------------- 摘要

const input = buildAnalysisInput(review, heroes, items);
assert.equal(input.source, 'stratz', '正常摘要要带上 STRATZ 来源');
assert.equal(input.radiantName, 'Team XG');
assert.equal(input.winner, '天辉');
assert.equal(input.lanes[0]?.outcome, '天辉碾压', '三路结果要翻成中文');
assert.equal(input.lanes[1]?.outcome, '均势');
assert.equal(input.players[0]?.position, '1 号位', '号位要翻成中文');
assert.equal(input.players[1]?.lane, '中路', '分路要翻成中文');

// 建筑要按 npcId 分回塔与兵营：基地塔（这里是王座 50）既不算塔也不算兵营。
const radiant = input.buildings.find((side) => side.side === '天辉')!;
const dire = input.buildings.find((side) => side.side === '夜魇')!;
assert.equal(radiant.towersFallen, 0, '王座不算塔');
assert.equal(radiant.barracksFallen, 1, '38 是天辉上路兵营');
assert.equal(dire.towersFallen, 1, '26 是夜魇上路一塔');
assert.equal(dire.towersTotal, 11, '总数口径与复盘面板一致');
assert.equal(dire.barracksTotal, 6);

// 曲线：每 5 分钟一点 + 末点；峰谷与最大单分钟变化要指对分钟。
const curve = input.curve!;
assert.deepEqual(
	curve.timeline.map((point) => point.minute),
	[0, 5, 10, 12],
	'曲线按 5 分钟采样并补上末点',
);
assert.equal(curve.peak.minute, 12, '天辉最大领先在最后一分钟');
assert.equal(curve.trough.minute, 9, '天辉最落后在第 9 分钟');
assert.equal(curve.swing?.minute, 10, '单分钟最大变化是第 10 分钟那一跳');
assert.ok((curve.swing?.delta ?? 0) > 0, '正数表示天辉这一分钟拉开');

// 每 10 分钟的净变化：0–10 分钟天辉从 +2,000 走到 +6,000，10–12 分钟又拉开 12,000。
assert.deepEqual(
	curve.segments.map((segment) => [segment.from, segment.to]),
	[[0, 10], [10, 12]],
	'按 10 分钟切段，最后一段按真实结束分钟收尾',
);
assert.equal(curve.segments[0]?.networthDelta, 4000, '段内净变化是首尾两点之差');
assert.equal(curve.segments[0]?.experienceDelta, 3000);
assert.equal(curve.segments[1]?.networthDelta, 12000);

// 建筑倒塌要带上那一刻的曲线读数——这是「什么时候倒的」与「倒的时候谁领先」之间的桥。
assert.equal(input.falls[0]?.lead?.networthLead, 6000, '推塔那一刻的经济差要取第 10 分钟那个点');
assert.equal(input.falls[1]?.lead?.networthLead, 18000, '超过曲线长度就取最后一个点，不要凭空外推');

// 队与队的合计：逐人表看不出「谁在扛输出」。
const radiantTotals = input.totals.find((total) => total.side === '天辉')!;
assert.equal(radiantTotals.kills, 5);
assert.equal(radiantTotals.networth, 21300);
assert.equal(radiantTotals.avgLevel, 20);

// 装备要换成名字，空格丢掉。
assert.deepEqual(input.players[0]?.items, ['狂战斧']);
assert.equal(input.players[1]?.imp, null, 'IMP 缺值保持 null，不要填 0');

// 成型件：按单价过滤（药膏进不来），同一个 id 只留第一次购买（卖掉又买回来不该出现两次）。
assert.deepEqual(
	input.players[0]?.keyItems,
	[
		{ name: '狂战斧', time: 400 },
		{ name: '黑皇杖', time: 1200 },
	],
	'成型件要按单价过滤、按时间排序、同一个 id 去重',
);
assert.deepEqual(input.players[1]?.keyItems, [], '没买过成型件就是空数组');

// 这一份要能内联进 <script>：不能出现 undefined / NaN，parse 回来要一模一样。
const json = JSON.stringify(input);
assert.ok(!/undefined|NaN/.test(json), `摘要里不许出现 undefined/NaN：${json.slice(0, 120)}`);
assert.deepEqual(JSON.parse(json), input, '内联 JSON 必须能原样解析回来');

// 空曲线的对局（未解析）：curve 为 null，但不该抛。
const bare = buildAnalysisInput({ ...review, minutes: [], wards: null, falls: [] }, heroes, items);
assert.equal(bare.curve, null, '没有逐分钟数据时曲线为空');
assert.equal(bare.wards, null);
assert.equal(bare.falls.length, 0);

// ---------------------------------------------------------------- 提示词

// ---------------------------------------------------------------- 打法（回放轨迹）

/**
 * 合成一份「有人抱团、也有人打起来」的回放：天辉 4 人 300–330 秒在夜魇下路，
 * 420–450 秒双方各 3 人在中路河道撞上。区域名要点位对照 `dotaMap` 的真实几何。
 */
const playback: MatchPlayback = {
	matchId: 9012488967,
	durationSeconds: 600,
	players: [
		...[1, 2, 3, 4].map((heroId) => ({ heroId, isRadiant: true, points: [300, 176, 120, 330, 176, 120] })),
		{ heroId: 5, isRadiant: false, points: [300, 124, 78, 330, 124, 78] },
		...[6, 7, 8].map((heroId) => ({ heroId, isRadiant: true, points: [420, 127, 127, 450, 127, 127] })),
		...[9, 10, 11].map((heroId) => ({ heroId, isRadiant: false, points: [420, 128, 126, 450, 128, 126] })),
	],
	wards: [
		{ t: 100, x: 176, y: 120, kind: 'OBSERVER', side: 0, end: null },
		{ t: 110, x: 178, y: 130, kind: 'SENTRY', side: 0, end: null },
		{ t: 200, x: 127, y: 127, kind: 'OBSERVER', side: 1, end: null },
		// 槽位对不上的眼：不算进任何一方（与 wardStats 同一条口径）。
		{ t: 210, x: 90, y: 90, kind: 'OBSERVER', side: null, end: null },
	],
	roshan: [100, 102, 146, 120, 103, 147, 200, 150, 106],
	falls: [],
};

// 区域名要能直接读给人听：河道优先判，其余按最近的路线 + 半区。
assert.equal(regionOf(127, 127), '中路河道', '河道线是 x + y = 250，中路穿过它');
assert.equal(regionOf(176, 120), '夜魇下路');
assert.equal(regionOf(124, 78), '天辉下路');
assert.equal(regionOf(62, 62), '天辉野区', '离三条路都远就是野区');

const play = summarizePlayback(playback)!;
assert.equal(play.events.length, 2, '抱团与交战各并成一段，别把 15 秒一格拆成十几条');
assert.equal(play.events[0]?.kind, 'assemble');
assert.equal(play.events[0]?.side, '天辉');
assert.equal(play.events[0]?.region, '夜魇下路');
assert.equal(play.events[0]?.heroes, 4);
assert.equal(play.events[1]?.kind, 'fight');
assert.equal(play.events[1]?.region, '中路河道');
assert.equal(play.events[1]?.heroes, 3, '交战两侧各自的人数都要报出来');
assert.equal(play.events[1]?.foeHeroes, 3);
assert.ok((play.events[0]?.from ?? 0) < (play.events[1]?.from ?? 0), '事件要按时间排好');

// 肉山只报「他在这个坑」的时间段，不报击杀；认不出阵营的眼位跳过。
assert.equal(play.roshan[0]?.pit, '近端坑');
assert.equal(play.roshan[0]?.from, 100);
assert.equal(play.roshan[0]?.to, 120);
assert.equal(play.wards.reduce((total, row) => total + row.count, 0), 3, 'side 为 null 的眼位不计入');
assert.equal(play.wards.find((row) => row.side === '天辉')?.region, '夜魇下路', '进攻视野要能看出来');

// 没有位置数据 → null，调用方按「这局没有轨迹」处理。
assert.equal(summarizePlayback({ ...playback, players: [] }), null);

const messages = buildAnalysisMessages(input);
assert.equal(messages.length, 2, '一条 system、一条 user');
const [system, user] = messages;
assert.match(system!.content, /已经打完/, '要说明这是赛后复盘，不是预测');
assert.match(system!.content, /绝对不要编造数字/, '禁止编数字这条是硬约束');
assert.match(system!.content, /胜方靠什么赢/, '要分别回答胜因、败因与翻盘路径');
assert.match(system!.content, /负方要怎么打才有机会赢/);
assert.match(system!.content, /JSON/, '输出必须是 JSON');
assert.match(system!.content, /视野/, '视野是要求覆盖的角度之一');
// 这一条是这次改版的重点：只把表格念一遍等于什么也没说。
assert.match(system!.content, /不要复述数据/, '要禁止复述表格，逼出因果');
assert.match(system!.content, /看不出具体是哪一波/, '数据不足以归因时要允许它直说，别用常识补一个原因');
assert.match(system!.content, /可执行的动作/, '翻盘建议要是能落地的动作，不是「加强视野」那种空话');
assert.match(system!.content, /turningPoint/, '输出结构里要有转折点这一节');

assert.match(user!.content, /Team XG/, '要带上两队队名，人称才不会翻');
assert.match(user!.content, /Team Spirit/);
assert.match(user!.content, /天辉获胜/, '结果要写清谁赢');
assert.match(user!.content, /21,300/, '经济要带千分位，量级才读得出来');
assert.match(user!.content, /狂战斧/, '装备要给名字，模型不认识 id');
assert.match(user!.content, /1 号位/, '选手行要带号位，模型才知道谁该做视野、谁该带线');
assert.match(user!.content, /中路/, '选手行要带分路');
assert.match(user!.content, /第|分钟/, '曲线要带分钟数');
assert.match(user!.content, /插眼/, '有眼位数据时要给出这一段');
assert.match(user!.content, /每 10 分钟的净变化/, '要按段给出净变化，模型不会自己去算差分');
assert.match(user!.content, /10–12 分钟：经济 \+12,000/, '段的收尾要用真实结束分钟');
assert.match(user!.content, /当时天辉经济 \+6,000/, '推塔那一行要带上当时的曲线读数');
assert.match(user!.content, /两队合计/, '要有队与队的合计，逐人表看不出谁在扛输出');
assert.match(user!.content, /关键道具：狂战斧 6:40、黑皇杖 20:00/, '成型件要带购买时间，出装顺序说明打法窗口');
assert.match(user!.content, /没有逐次击杀与施法的时间点/, '要交代事件流缺失，别让它假装知道过程');
assert.match(user!.content, /数据来自 STRATZ 已解析的公开对局/, '正常复盘要在提示词里说明真实来源');
assert.doesNotMatch(user!.content, /打法（来自逐秒位置/, '没有轨迹数据时不该出现打法那一段');
assert.match(user!.content, /没有回放轨迹数据/, '没有轨迹时要说明，并提醒别编位置与时间点');
assert.ok(!/undefined|NaN/.test(user!.content), '提示词里不许出现 undefined/NaN');

// 有轨迹时：打法那一段要真的带上去，并且把「推不出谁先手」写进限制里。
const playUser = buildAnalysisMessages(input, play)[1]!.content;
assert.match(playUser, /打法（来自逐秒位置/, '有轨迹时要给出打法那一段');
assert.match(playUser, /天辉 4 人聚在「夜魇下路」/);
assert.match(playUser, /双方在「中路河道」撞上（天辉 3 人 \/ 夜魇 3 人）/);
assert.match(playUser, /肉山位置采样/);
assert.match(playUser, /插眼落点/);
assert.match(playUser, /没有击杀与施法事件/, '要把方法论边界写清：位置推不出谁先手');
assert.ok(!/undefined|NaN/.test(playUser), '带轨迹时也不许出现 undefined/NaN');

// 没有曲线 / 眼位时，那两块整段不出现，且要有说清限制的句子——不给模型留空位。
const bareMessages = buildAnalysisMessages(bare);
const bareUser = bareMessages[1]!.content;
assert.doesNotMatch(bareUser, /插眼/, '没有眼位数据时不许出现视野那一块');
assert.doesNotMatch(bareUser, /天辉最大领先/, '没有曲线时不许出现峰谷那两行');
assert.doesNotMatch(bareUser, /每 10 分钟的净变化/, '没有曲线时也不该有分段净变化');
assert.match(bareUser, /没有逐分钟曲线|没有眼位数据/, '缺哪一块要明说，别让模型自己补');
assert.ok(ANALYSIS_MAX_TOKENS >= 1400, '整局分析要写三大段，上限不能比阵容复盘还小');

// OpenDota 降级：不能把来源说成 STRATZ，也不能把缺失的三路结果伪装成三行“未记录”。
const fallbackInput = buildAnalysisInput(
	{
		...review,
		source: 'opendota',
		lanes: { top: null, mid: null, bottom: null },
		minutes: [],
		wards: null,
		didRequestDownload: false,
		players: review.players.map((row) => ({ ...row, position: null, lane: null, purchases: [], imp: null })),
	},
	heroes,
	items,
);
const fallbackUser = buildAnalysisMessages(fallbackInput)[1]!.content;
assert.match(fallbackUser, /基础账单来自 OpenDota 公开对局的降级数据/, '降级数据必须如实标注来源');
assert.doesNotMatch(fallbackUser, /数据来自 STRATZ 已解析的公开对局/, '降级数据不能冒充 STRATZ');
assert.doesNotMatch(fallbackUser, /三路结果（对线期）：/, '三路全缺失时不要给模型一排假空位');
assert.match(fallbackUser, /上路、中路、下路的对线结果未记录/, '三路缺失要单独说明，不能默认均势');
assert.match(fallbackUser, /当前降级数据不含眼位/, '缺眼位的原因要符合降级来源');
assert.doesNotMatch(fallbackUser, /没有下载录像/, 'OpenDota 缺眼位不等于没下载录像');
assert.match(fallbackUser, /不能据此断言谁该做视野或谁该带线/, '不能拿缺失的号位分路硬下结论');

// ---------------------------------------------------------------- 回复解析

const good = parseAnalysisReply(
	'{"headline":"XG 靠前中期","turningPoint":"第 18 分钟一塔掉了之后经济转正","winnerWhy":["三路对线占优"],"loserWhy":["视野被压"],"pathToWin":["拖到后期"],"dimensions":[{"dimension":"对线","text":"上路碾压"}]}',
);
assert.equal(good?.headline, 'XG 靠前中期');
assert.equal(good?.turningPoint, '第 18 分钟一塔掉了之后经济转正');
assert.equal(good?.winnerWhy.length, 1);
assert.equal(good?.dimensions[0]?.dimension, '对线');

// 老模型不给转折点也要能读出来（缺字段是空串，不是 undefined）。
assert.equal(parseAnalysisReply('{"headline":"x","winnerWhy":["a"]}')?.turningPoint, '');
// 带代码块围栏要能读出来；只有一段正文也要保留。
assert.equal(parseAnalysisReply('```json\n{"headline":"x","winnerWhy":["a"]}\n```')?.winnerWhy[0], 'a');
// 坏 JSON、不是 JSON、全空，都当这次没结果。
assert.equal(parseAnalysisReply('```json\n{"headline":\n```'), null, '坏 JSON 要当没结果');
assert.equal(parseAnalysisReply('抱歉，我想不出来'), null, '不是 JSON 就丢掉');
assert.equal(parseAnalysisReply('{}'), null, '全空当没结果');
assert.equal(parseAnalysisReply('{"headline":"","winnerWhy":[],"loserWhy":[],"pathToWin":[],"dimensions":[]}'), null, '四段全空当没结果');

// ---------------------------------------------------------------- 页面对账

const replayPage = readFileSync(new URL('../src/pages/replay/[id].astro', import.meta.url), 'utf8');
const panel = readFileSync(new URL('../src/components/player/MatchAnalysis.astro', import.meta.url), 'utf8');
const script = readFileSync(new URL('../src/scripts/matchAnalysis.ts', import.meta.url), 'utf8');

assert.match(replayPage, /import MatchAnalysis from/, '复盘页要引入 AI 分析面板');
assert.match(replayPage, /<MatchAnalysis review=\{[^}]+\} heroes=\{[^}]+\} items=\{[^}]+\} \/>/, '复盘页要渲染面板');
assert.match(panel, /id="ai"/, '面板要带 #ai 锚点，别处的入口才能跳过来');
assert.match(panel, /inlineJson\(data\)/, '摘要要内联进页面，别让浏览器再取一份');
assert.match(panel, /href="\/settings\/"/, '没配模型时要能给出去设置页的路');
// 「怎么打的」要真的接上：轨迹聚成打法摘要，再带进提示词，接口复用现成那条。
assert.match(script, /summarizePlayback/, '要真的把轨迹聚成打法摘要');
assert.match(script, /\/api\/replay\/\$\{matchId\}/, '轨迹要复用现成的回放接口，别另开一条');
assert.match(script, /buildAnalysisMessages\(data, playback\)/, '聚好的打法要带进提示词');
assert.match(
	script,
	/if \(data\.source !== 'opendota'\) \{[\s\S]{0,260}playback = await loadPlayback\(data\.matchId\)/,
	'OpenDota 降级页点击分析时不能再次请求 STRATZ 轨迹',
);

const panelIds = new Set([...panel.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]));
const queriedIds = new Set([...script.matchAll(/element<[^>]*>\('([^']+)'\)/g)].map((match) => match[1]));
assert.ok(queriedIds.size >= 3, `只从脚本里解析出 ${queriedIds.size} 个 id，解析多半坏了`);
for (const id of queriedIds) {
	assert.ok(panelIds.has(id), `脚本在找 #${id}，但 MatchAnalysis.astro 里没有这个 id`);
}

// 两个入口都要指到复盘页的 #ai，而不是各自的第二份渲染。
for (const [file, label] of [
	['../src/pages/me/matches/[id].astro', '个人对局页'],
	['../src/pages/matches/[id].astro', '赛事对局页'],
] as const) {
	const page = readFileSync(new URL(file, import.meta.url), 'utf8');
	assert.match(page, /\/replay\/\$\{[^}]+\}#ai/, `${label}要有指向 #ai 的入口`);
	assert.ok(page.includes('AI 赛后分析'), `${label}的入口文案要写「AI 赛后分析」`);
}

console.log('matchAnalysis 全部断言通过');
