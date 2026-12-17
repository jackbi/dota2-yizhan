import assert from 'node:assert/strict';
import type { DraftData, DraftHero } from '../src/lib/draftData.ts';
import type { LaneData } from '../src/lib/draftLanes.ts';
import { assignLineup } from '../src/lib/draftScore.ts';
import { buildVerdict } from '../src/lib/draftVerdict.ts';

/**
 * 双方阵容锁定后的对比自检。
 *
 * 这里的核心不是让指数「看起来准」，而是钉住数据口径：它是本站的相对指数，不是概率；
 * 缺失样本不冒充 50%；只有一边有样本时不计算号位差；结构、分路和熟手不偷偷计入指数。
 * 同时验证视角互换后镜像、同英雄不能上场两次，以及固定的收缩与覆盖算法。
 */
let cases = 0;
const ok = (label: string): void => {
	cases += 1;
	console.log(`  ✓ ${label}`);
};

function hero(
	id: number,
	name: string,
	rates: (number | null)[],
	options: { matches?: number; usage?: number[]; roles?: number[] } = {},
): DraftHero {
	const matches = options.matches ?? 1000;
	return {
		id,
		name,
		nameEn: `Hero${id}`,
		attr: 'UNI',
		img: '',
		positions: rates.map((rate) => (rate === null ? null : [matches, Math.round(rate * matches)])) as DraftHero['positions'],
		positionUsage: options.usage,
		pro: [0, 0, 0],
		roles: Array.from({ length: 9 }, (_, index) => options.roles?.[index] ?? 0),
		summon: false,
		aoe: false,
		teamfight: false,
		attack: 'melee',
		timeline: [0, 0],
	};
}

function onePosition(id: number, rate: number | null, matches = 1000, usage?: number[]): DraftHero {
	const slot = (id - 1) % 5;
	return hero(
		id,
		`英雄${id}`,
		Array.from({ length: 5 }, (_, index) => (index === slot ? rate : null)),
		{ matches, usage },
	);
}

const heroes = [
	onePosition(1, 0.54),
	onePosition(2, 0.52),
	onePosition(3, 0.53),
	onePosition(4, 0.5),
	onePosition(5, 0.51),
	onePosition(6, 0.48),
	onePosition(7, 0.47),
	onePosition(8, 0.49),
	onePosition(9, 0.5),
	onePosition(10, 0.46),
];

const data: DraftData = {
	updatedAt: '2026-09-18T00:00:00.000Z',
	bracketLabel: '超凡入圣及以上',
	windowDays: 7,
	windowLabel: '上一个完整统计周',
	patch: { version: '7.41f', date: '2026-09-15', straddles: false },
	minPositionMatches: 200,
	matchupMinGames: 200,
	laneMinGames: 50,
	heroes,
	proSample: { picks: 0, bans: 0 },
	matchups: {},
	matchupPairs: 0,
	hasPositionData: true,
	hasProData: false,
};

const strong = [1, 2, 3, 4, 5];
const weak = [6, 7, 8, 9, 10];
const base = { data, ourSide: 'radiant' as const, selfTeam: '我方队', foeTeam: '对面队' };

// 人数不足、单边重复或双方撞同一个英雄都不构成合法对局。
{
	assert.equal(buildVerdict({ ...base, ourIds: [1, 2, 3, 4], theirIds: weak }), null);
	assert.equal(buildVerdict({ ...base, ourIds: strong, theirIds: [6, 7] }), null);
	assert.equal(buildVerdict({ ...base, ourIds: [1, 1, 2, 3, 4], theirIds: weak }), null);
	assert.equal(buildVerdict({ ...base, ourIds: strong, theirIds: [1, 6, 7, 8, 9] }), null);
	ok('阵容缺人或出现重复英雄时拒绝比较');
}

// 相对指数、覆盖范围和可信度使用同一套契约，不再暴露「胜率」字段。
{
	const verdict = buildVerdict({ ...base, ourIds: strong, theirIds: weak });
	assert.ok(verdict);
	const v = verdict!;
	assert.equal(v.advantage.ours, 53, '号位优势应得到 53 的相对指数');
	assert.equal(v.advantage.theirs, 47, '两边指数互补为 100');
	assert.equal(v.advantage.leader, 'ours');
	assert.equal(v.advantage.label, '我方队小幅占优');
	assert.equal(v.advantage.confidence, 'medium', '只有号位数据且没有对位数据时可信度最多为中');
	assert.equal(v.advantage.positionCoverage.rated, 10);
	assert.equal(v.advantage.counterCoverage.pairs, 0);
	assert.ok(Math.abs((v.advantage.factors.position ?? 0) - 1 / 30) < 1e-12);
	assert.equal(v.advantage.factors.counter, null);
	assert.ok(!('winRate' in v) && !('edge' in v), '不能把相对指数继续命名为胜率');
	assert.ok(v.notes.some((note) => note.includes('不是获胜概率')));
	assert.ok(v.notes.some((note) => note.includes('统计窗口是上一个完整统计周')));
	assert.ok(!v.notes.some((note) => /近 \d+ 天/.test(note)));
	ok('相对指数 53 : 47，口径、覆盖与可信度一起输出');
}

// 缺失样本不按实测 50% 处理：双方都无样本时不制造一个看似确定的 50 : 50。
{
	const noSamples = heroes.map((entry) => ({ ...entry, positions: [null, null, null, null, null] }));
	const v = buildVerdict({ ...base, data: { ...data, heroes: noSamples }, ourIds: strong, theirIds: weak })!;
	assert.equal(v.advantage.ours, null);
	assert.equal(v.advantage.theirs, null);
	assert.equal(v.advantage.leader, 'even');
	assert.equal(v.advantage.label, '证据不足');
	assert.equal(v.advantage.confidence, 'insufficient');
	assert.equal(v.advantage.factors.position, null);
	assert.ok(v.ours.rows.every((row) => row.rate === null), '无样本位置不能显示为 50%');
	ok('无样本不冒充 50%，指数与可信度明确降级');
}

// 只有一边有号位样本时不能拿这一边与「另一边 0 信号」比较。
{
	const mixedHeroes = heroes.map((entry, index) => (index >= 5 ? { ...entry, positions: [null, null, null, null, null] } : entry));
	const v = buildVerdict({ ...base, data: { ...data, heroes: mixedHeroes }, ourIds: strong, theirIds: weak })!;
	assert.equal(v.advantage.factors.position, null, '单边有样本时号位项不可计算');
	assert.equal(v.advantage.ours, null);
	assert.equal(v.advantage.confidence, 'low');
	assert.ok(v.notes.some((note) => note.includes('至少一方')));
	ok('单边号位样本不参与差值比较');
}

// 统计画像完全镜像、英雄 id 不同：指数为 50 : 50，每个结构维度持平。
{
	const clones = strong.map((id, index) => ({
		...heroes[index]!,
		id: id + 10,
		name: `镜像${id}`,
		nameEn: `Mirror${id}`,
	}));
	const mirrorData: DraftData = { ...data, heroes: [...heroes, ...clones] };
	const mirrorIds = clones.map((entry) => entry.id);
	const v = buildVerdict({ ...base, data: mirrorData, ourIds: strong, theirIds: mirrorIds })!;
	assert.equal(v.advantage.ours, 50);
	assert.equal(v.advantage.theirs, 50);
	assert.equal(v.advantage.leader, 'even');
	assert.equal(v.advantage.factors.position, 0);
	assert.ok(v.rows.every((row) => row.better === 'even'));
	ok('镜像画像为 50 : 50，所有横向维度持平');
}

// 对位使用 25 格固定分母，并按场次收缩；不是把唯一有样本的一格放大成整队优势。
{
	const matchupData: DraftData = { ...data, matchups: { '1-6': [2000, 0.6] }, matchupPairs: 1 };
	const v = buildVerdict({ ...base, data: matchupData, ourIds: strong, theirIds: weak })!;
	const expected = (0.6 - 0.5) * (2000 / 2200) / 25 * 1.5;
	assert.ok(Math.abs((v.advantage.factors.counter ?? 0) - expected) < 1e-12);
	assert.equal(v.advantage.counterCoverage.pairs, 1);
	assert.equal(v.advantage.counterCoverage.games, 2000);
	assert.ok(Math.abs(v.ours.counter - 0.1) < 1e-12, '原始对位均值保留给证据明细');
	assert.equal(v.theirs.counter, -v.ours.counter, '两边对位按同一组数据镜像');
	assert.ok((v.advantage.factors.position ?? 0) > (v.advantage.factors.counter ?? 0), '单格对位不能压过整队号位信号');
	assert.ok(v.advantage.ours! > 50 && v.advantage.ours! < 60);
	ok('单格对位按 25 格分母与场次收缩，不放大极端值');
}

// 反转双方视角：号位、对位和最终指数全部精确镜像。
{
	const matchupData: DraftData = { ...data, matchups: { '1-6': [800, 0.6], '2-7': [1200, 0.4] }, matchupPairs: 2 };
	const forward = buildVerdict({ ...base, data: matchupData, ourIds: strong, theirIds: weak })!;
	const backward = buildVerdict({ ...base, data: matchupData, ourIds: weak, theirIds: strong, ourSide: 'dire' })!;
	assert.equal(forward.advantage.ours! + backward.advantage.ours!, 100);
	assert.equal(forward.advantage.factors.position, -backward.advantage.factors.position!);
	assert.equal(forward.advantage.factors.counter, -backward.advantage.factors.counter!);
	assert.equal(forward.advantage.leader === 'ours' ? 'theirs' : forward.advantage.leader === 'theirs' ? 'ours' : 'even', backward.advantage.leader);
	ok('视角互换后指数与因子精确镜像');
}

// 报告里的位置胜率只展示该位置本身，不混入对位加成。
{
	const matchupData: DraftData = { ...data, matchups: { '1-6': [3000, 0.7] }, matchupPairs: 1 };
	const v = buildVerdict({ ...base, data: matchupData, ourIds: strong, theirIds: weak })!;
	const row = v.ours.rows.find((item) => item.position === 1)!;
	assert.equal(row.rate, 0.54, '显示的是号位原始样本胜率，不是叠加对位后的估值');
	assert.equal(row.matches, 1000);
	ok('号位样本展示不受对位加成污染');
}

// 低样本覆盖按要求降低可信度，不生成只有一位小数的伪概率。
{
	const thin = heroes.map((entry, index) => ({
		...entry,
		positions: entry.positions.map((cell) => ((index === 0 || index === 5) && cell ? [250, Math.round(250 * (cell[1] / cell[0]))] : null)) as DraftHero['positions'],
	}));
	const v = buildVerdict({ ...base, data: { ...data, heroes: thin }, ourIds: strong, theirIds: weak })!;
	assert.ok(v.advantage.ours !== null);
	assert.ok(Number.isInteger(v.advantage.ours), '指数是整数相对评分，不伪装成精确概率');
	assert.ok(['low', 'medium', 'insufficient'].includes(v.advantage.confidence));
	assert.equal(v.advantage.positionCoverage.rated, 2);
	ok('低覆盖场次降低可信度，不伪装成精确胜算');
}

// 结构、分路、熟手都不进入优势指数。
{
	const rosterData: DraftData = {
		...data,
		heroes: heroes.map((entry, index) => ({
			...entry,
			roles: index < 5 ? [3, 0, 3, 3, 0, 3, 0, 3, 3] : [0, 0, 0, 0, 0, 0, 0, 0, 0],
			summon: index === 0,
			aoe: index !== 1,
			teamfight: index < 4,
			attack: 'melee',
		})),
	};
	const lanes: LaneData = {
		vs: { '1|1|6': [1200, 260] },
		with: { '1|1|5': [900, 130] },
	};
	const plain = buildVerdict({ ...base, data: rosterData, ourIds: strong, theirIds: weak })!;
	const rich = buildVerdict({
		...base,
		data: rosterData,
		ourIds: strong,
		theirIds: weak,
		lanes,
		foeForm: {
			name: '对面队',
			windowDays: 30,
			matches: 10,
			decided: 8,
			wins: 5,
			heroes: [{ heroId: 6, picks: 6, decided: 5, wins: 4, bansAgainst: 3, bansBy: 1, averagePickOrder: 10 }],
		},
	})!;
	assert.equal(rich.advantage.ours, plain.advantage.ours);
	assert.deepEqual(rich.advantage.factors, plain.advantage.factors);
	assert.ok(rich.rows.find((row) => row.key === 'lane'), '分路对位仍应单独展示');
	assert.ok(rich.rows.some((row) => row.key === 'structure'), '结构仍应横向展示');
	assert.equal(rich.foePicks[0]?.hero.id, 6, '对面熟手单独列出');
	assert.ok(rich.notes.some((note) => note.includes('没有可信的换算系数')));
	assert.ok(rich.notes.some((note) => note.includes('不进优势指数')));
	ok('结构、分路对位和熟手只做证据展示，不改变指数');
}

// 默认位置分配优先使用本周真实位置使用率，而不是用无样本的 50% 或旧胜率硬排。
{
	const lineup = [
		hero(101, '一号', [0.52, 0.5, 0.5, 0.5, 0.5], { usage: [900, 40, 30, 20, 10] }),
		hero(102, '二号', [0.5, 0.53, 0.5, 0.5, 0.5], { usage: [20, 900, 50, 20, 10] }),
		hero(103, '三号', [0.5, 0.5, 0.51, 0.5, 0.5], { usage: [10, 20, 910, 40, 20] }),
		hero(104, '四号', [0.5, 0.5, 0.5, 0.52, 0.5], { usage: [10, 10, 30, 920, 30] }),
		hero(105, '五号', [0.5, 0.5, 0.5, 0.5, 0.53], { usage: [10, 10, 20, 20, 940] }),
	];
	const assigned = assignLineup({ ...data, heroes: lineup }, [103, 105, 101, 104, 102]);
	assert.deepEqual(
		assigned.sort((a, b) => a.position - b.position).map((item) => item.heroId),
		[101, 102, 103, 104, 105],
		'五个人应按真实主位置落到 1–5 号位',
	);
	ok('位置分配优先采用本周位置使用率');
}

console.log(`draftVerdict 全部断言通过（${cases} 组）`);
