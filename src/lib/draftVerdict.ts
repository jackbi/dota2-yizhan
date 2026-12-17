import type { DraftData, DraftHero } from './draftData.ts';
import type { LaneData } from './draftLanes.ts';
import { laneEdgeEither, lanePartnerEdge, lanePartnerPosition } from './draftLanes.ts';
import type { DraftSide } from './draftOrder.ts';
import type { FoeForm } from './draftFoe.ts';
import { foeHeroOf, foeWinRate } from './draftFoe.ts';
import type { LineupReport } from './draftScore.ts';
import { COUNTER_WEIGHT, compositionDimensions, lineupReport } from './draftScore.ts';
import { matchupRate } from './draftMatchup.ts';

/**
 * 双方阵容都选完之后的那次对比。
 *
 * 这份东西和 `advise` 的分工：`advise` 是**还没选完**的时候给下一手出主意，所以它关心的是
 * 「现在拿还是以后补」；这里两边都定了，没有"以后"，只回答「哪边更强、强在哪」。
 * 两者共用同一套号位分配、结构画像与对位口径（都来自 `draftScore`），不会各算一套标准。
 *
 * ## 优势指数是怎么来的
 *
 * 它是**相对评分（0–100）**，不是校准过的获胜概率。当前没有历史回测能支持把评分换算成
 * 「赢多少场」。号位项只收达到样本门槛的位置，按先验做收缩；缺失样本不冒充实测 50%。
 * 对位项按 5×5 个方向的实际覆盖率收缩，并用与 BP 建议相同的 `COUNTER_WEIGHT` 对齐量级。
 *
 * 阵容结构、时间曲线、团战点仍只做横向对比：它们来自官方角色等级和人工名单，没有可用的
 * 胜率换算系数。界面与提示词必须同时展示可信度、覆盖范围，不能把 43 : 57 写成胜算。
 */

/** 相对评分的上下限；限制外推，不赋予它概率含义。 */
const SCORE_FLOOR = 15;
const SCORE_CEIL = 85;

export interface VerdictSide {
	label: string;
	heroes: DraftHero[];
	/** 按号位排好的人与该号位**本身**的胜率（不含对位加成，对位单独一行）。 */
	rows: { position: number; hero: DraftHero | null; rate: number | null; share: number | null; matches: number | null }[];
	/** 有样本位置的平均胜率；没有可靠样本时为 null。 */
	average: number | null;
	ratedPositions: number;
	positionSamples: number;
	/** 结构分：维度满意度减红线惩罚。只用于横向对比。 */
	structure: number;
	/**
	 * 每个英雄对另一套阵容的平均对位偏差（不乘权重、不求和）。
	 *
	 * 这里**必须是平均值而不是总和**，这是被实测抓出来的：留存的对位是「场次 ≥200」筛过的
	 * 约一千六百对，五个人的对位优势**加起来**能凑出 ±40 个百分点，那不是胜率该有的量级。
	 */
	counter: number;
	counterPairs: number;
}

export interface VerdictRow {
	key: string;
	label: string;
	ours: number;
	theirs: number;
	/** 参考值：达标线或基准线。 */
	target: number;
	/** 越小越好（近战数、纯核数这类上限）。 */
	lowerIsBetter?: boolean;
	/** 百分比展示（胜率、对位偏差）。 */
	percent?: boolean;
	better: 'ours' | 'theirs' | 'even';
	text: string;
}

export interface VerdictFoePick {
	hero: DraftHero;
	picks: number;
	decided: number;
	wins: number;
	rate: number | null;
}

/**
 * 一条线上的对位：**我们某个人打某个号位时，线上真的遇到的那几个人**。
 *
 * 为什么不按「我方几号位 vs 对方几号位」配对：Dota 的分路本来就不是同位对位——
 * 我们的优势路核心（一号位）在线上打的是对面的三、四号位。而 `laneOutcome` 的行天然记着
 * 「这个英雄打这个号位时，线上遇到的是谁」，把它与对面阵容求交集，得到的就是真实的对线对象。
 * 另一层原因：号位分配在并列时是任意的（实测对面五个人的样本相等时，一号位英雄会被分到二号位），
 * 靠号位对齐配对会配出根本不存在的对线。
 */
export interface VerdictLaneEdge {
	side: 'ours' | 'theirs';
	position: number;
	hero: DraftHero;
	/** 这几个对手的净对线平均。 */
	net: number;
	/** 合计场次。 */
	matches: number;
	/** 真正在线上遇到过的对手，按场次降序。 */
	opponents: { hero: DraftHero; net: number; matches: number }[];
}

/** 常规分路上「和谁走一条线」：一号位 ↔ 五号位、三号位 ↔ 四号位。 */
export interface VerdictLanePartner {
	side: 'ours' | 'theirs';
	position: number;
	hero: DraftHero;
	partner: DraftHero;
	net: number;
	matches: number;
}

export interface DraftVerdict {
	ourSide: DraftSide;
	ours: VerdictSide;
	theirs: VerdictSide;
	rows: VerdictRow[];
	/** 0–100 的相对优势指数；数据不足时为 null。不是获胜概率。 */
	advantage: {
		ours: number | null;
		theirs: number | null;
		leader: 'ours' | 'theirs' | 'even';
		label: string;
		confidence: 'high' | 'medium' | 'low' | 'insufficient';
		confidenceLabel: string;
		positionCoverage: { rated: number; total: 10; samples: number };
		counterCoverage: { pairs: number; possible: 25; games: number };
		factors: { position: number | null; counter: number | null; combined: number | null };
	};
	/** 对面拿到了几个近期熟手——只列出来、不折算进优势指数。 */
	foePicks: VerdictFoePick[];
	/** 分路对位：我方与对面各号位在线上实际遇到的对位。没有可用数据时是空数组。 */
	laneEdges: VerdictLaneEdge[];
	/** 同路搭档（常规分路）。没有可用数据时是空数组。 */
	lanePartners: VerdictLanePartner[];
	/** 口径与限制，界面与提示词都要照实说。 */
	notes: string[];
}

export interface VerdictInput {
	data: DraftData;
	ourIds: readonly number[];
	theirIds: readonly number[];
	/** 手动排好的 1–5 号位；省略或无效时按位置使用率自动分配。 */
	ourOrder?: readonly (number | null)[];
	theirOrder?: readonly (number | null)[];
	ourSide: DraftSide;
	selfTeam: string;
	foeTeam: string;
	foeForm?: FoeForm | null;
	/**
	 * 线上对位（谁在线上打谁、和谁走一路）。**可选**：拿不到就不出「分路对位」这一行，
	 * 也不影响优势指数——它本来就只做横向对比，不进号位项与对位项。
	 */
	lanes?: LaneData | null;
}

const clamp = (value: number, low: number, high: number): number => Math.min(high, Math.max(low, value));

function sideFrom(report: LineupReport, label: string): VerdictSide {
	return {
		label,
		heroes: report.slots.map((slot) => slot.hero).filter((hero): hero is DraftHero => Boolean(hero)),
		rows: report.slots.map((slot) => ({
			position: slot.position,
			hero: slot.hero,
			// `slot.rate` 含对位加成；复盘这一行只展示该位置本身的样本胜率。
			rate: slot.reliable ? (slot.baseRate ?? slot.rate) : null,
			share: slot.positionShare ?? null,
			matches: slot.sampleMatches ?? null,
		})),
		average: report.ratedAverage,
		ratedPositions: report.ratedPositions,
		positionSamples: report.positionSamples,
		structure: report.structure,
		counter: 0,
		counterPairs: report.counter.pairs,
	};
}

/**
 * 以「我方英雄 × 对方英雄」的 25 格为固定分母。
 * 缺格不当作五五开，也不把仅有的少数格放大成整队优势；每格用场次向先验收缩。
 */
function counterSignal(
	matchups: VerdictInput['data']['matchups'],
	ours: readonly number[],
	theirs: readonly number[],
	minGames: number,
): { edge: number; rawMean: number; pairs: number; games: number; rows: { heroId: number; rate: number; games: number }[] } {
	const rows: { heroId: number; rate: number; games: number }[] = [];
	let shrunk = 0;
	let raw = 0;
	let pairs = 0;
	let games = 0;
	for (const heroId of ours) {
		for (const foeId of theirs) {
			const cell = matchupRate(matchups, heroId, foeId);
			if (!cell || cell.games <= 0) continue;
			const delta = cell.rate - 0.5;
			pairs += 1;
			games += cell.games;
			raw += delta;
			shrunk += delta * (cell.games / (cell.games + Math.max(1, minGames)));
			rows.push({ heroId, rate: cell.rate, games: cell.games });
		}
	}
	return {
		edge: (shrunk / 25) * COUNTER_WEIGHT,
		rawMean: pairs > 0 ? raw / pairs : 0,
		pairs,
		games,
		rows,
	};
}

/** 一行对比：谁高谁低、参考值是多少。差值小于 0.5% 的按「持平」处理，免得把噪声写成结论。 */
function makeRow(input: {
	key: string;
	label: string;
	ours: number;
	theirs: number;
	target: number;
	lowerIsBetter?: boolean;
	percent?: boolean;
}): VerdictRow {
	const { ours, theirs, target, lowerIsBetter } = input;
	const gap = ours - theirs;
	const even = Math.abs(gap) < (input.percent ? 0.005 : 0.05);
	const oursBetter = lowerIsBetter ? gap < 0 : gap > 0;
	const fmt = (value: number): string => (input.percent ? `${(value * 100).toFixed(1)}%` : value.toFixed(0));
	return {
		...input,
		better: even ? 'even' : oursBetter ? 'ours' : 'theirs',
		text: `${input.label} ${fmt(ours)} : ${fmt(theirs)}（参考 ${fmt(target)}）`,
	};
}

/**
 * 生成对比。两边人数不足 5 时返回 null——没有「双方的阵容」可比，
 * 界面上那颗按钮本来也不该亮。
 */
export function buildVerdict(input: VerdictInput): DraftVerdict | null {
	if (input.ourIds.length < 5 || input.theirIds.length < 5) return null;
	if (new Set([...input.ourIds, ...input.theirIds]).size < 10) return null;
	const oursReport = lineupReport(input.data, input.ourIds, input.theirIds, input.ourOrder);
	const theirsReport = lineupReport(input.data, input.theirIds, input.ourIds, input.theirOrder);
	if (!oursReport || !theirsReport) return null;

	const byId = new Map(input.data.heroes.map((hero) => [hero.id, hero]));
	const ours = sideFrom(oursReport, input.selfTeam.trim() || '我方');
	const theirs = sideFrom(theirsReport, input.foeTeam.trim() || '对方');

	// 清场的要求看**全局**：只要有一边是幻象/召唤体系，另一边也得有清场能力，参考值统一取 2。
	const summonOverall = [...input.ourIds, ...input.theirIds].some((id) => byId.get(id)?.summon ?? false);
	const oursDims = compositionDimensions(oursReport.profile, summonOverall);
	const theirsDims = compositionDimensions(theirsReport.profile, summonOverall);

	const matchup = counterSignal(input.data.matchups, input.ourIds, input.theirIds, input.data.matchupMinGames);
	ours.counter = matchup.rawMean;
	theirs.counter = -matchup.rawMean;
	ours.counterPairs = matchup.pairs;
	theirs.counterPairs = matchup.pairs;
	const ratedTotal = oursReport.ratedPositions + theirsReport.ratedPositions;
	// 只有一边有样本时不能拿 0 当另一边的实测基线；号位项必须双方都有有效位置才计算。
	const positionAvailable = oursReport.ratedPositions > 0 && theirsReport.ratedPositions > 0;
	const counterAvailable = matchup.pairs > 0;
	const positionEdge = positionAvailable ? oursReport.positionSignal - theirsReport.positionSignal : null;
	const counterEdge = counterAvailable ? matchup.edge : null;

	// 两项都使用与 50% 的偏移量：按 75 / 25 归一并重新缩放成 0–100 的相对指数。
	let weighted = 0;
	let weight = 0;
	if (positionEdge !== null) {
		weighted += positionEdge * 0.75;
		weight += 0.75;
	}
	if (counterEdge !== null) {
		weighted += counterEdge * 0.25;
		weight += 0.25;
	}
	const combined = weight > 0 ? weighted / weight : null;
	const rawScore = combined === null ? null : 50 + combined * 100;
	const score = rawScore === null ? null : Math.round(clamp(rawScore, SCORE_FLOOR, SCORE_CEIL));
	const leader: 'ours' | 'theirs' | 'even' =
		score === null || score === 50 ? 'even' : score > 50 ? 'ours' : 'theirs';
	const strength = score === null ? 0 : Math.abs(score - 50);
	const tendency = strength < 2 ? '数据接近均势' : strength < 5 ? '小幅占优' : '占优';
	const favored = leader === 'ours' ? ours.label : leader === 'theirs' ? theirs.label : '';
	const label = score === null ? '证据不足' : strength < 2 ? '数据接近均势' : `${favored}${tendency}`;

	const slotQuality = (report: LineupReport): number =>
		report.slots.reduce((sum, slot) => {
			const matches = slot.sampleMatches ?? 0;
			return sum + (slot.reliable && matches > 0 ? Math.min(1, matches / (matches + 400)) : 0);
		}, 0);
	const positionQuality = (slotQuality(oursReport) + slotQuality(theirsReport)) / 10;
	const counterQuality = (matchup.pairs / 25) * (matchup.pairs > 0 ? Math.min(1, matchup.games / (matchup.pairs * 600)) : 0);
	const evidence = 0.75 * positionQuality + 0.25 * counterQuality;
	let confidence: DraftVerdict['advantage']['confidence'] =
		evidence >= 0.62 ? 'high' : evidence >= 0.32 ? 'medium' : evidence > 0 ? 'low' : 'insufficient';
	if (confidence === 'high' && (!positionAvailable || !counterAvailable)) confidence = 'medium';
	const confidenceLabel = { high: '高', medium: '中', low: '低', insufficient: '不足' }[confidence];
	const advantage: DraftVerdict['advantage'] = {
		ours: score,
		theirs: score === null ? null : 100 - score,
		leader,
		label,
		confidence,
		confidenceLabel,
		positionCoverage: { rated: ratedTotal, total: 10, samples: ours.positionSamples + theirs.positionSamples },
		counterCoverage: { pairs: matchup.pairs, possible: 25, games: matchup.games },
		factors: { position: positionEdge, counter: counterEdge, combined },
	};

	/*
	 * 分路对位：取「这个人打这个号位时**线上真的遇到过**的人」与对面阵容的交集，**不按号位同位配对**
	 * ——Dota 的分路本来就不是同位对位（我们的优势路核心打的是对面三、四号位），而且号位分配在并列时
	 * 是任意顺序的。线上搭档按常规分路取（1↔5、3↔4），中路没有固定搭档——那只是挑一个人的约定，
	 * 数字本身仍是实测的线上净胜。
	 */
	const lanes = input.lanes ?? null;
	const laneEdges: VerdictLaneEdge[] = [];
	for (const side of ['ours', 'theirs'] as const) {
		const rows = side === 'ours' ? ours.rows : theirs.rows;
		const foeRows = side === 'ours' ? theirs.rows : ours.rows;
		// 反方向查表要用对面的号位（见 `laneEdgeEither`）：两个方向的留存率差很多。
		const foes = foeRows.filter((row) => row.hero).map((row) => ({ id: row.hero!.id, position: row.position }));
		for (const row of rows) {
			if (!row.hero) continue;
			const edge = laneEdgeEither(lanes?.vs, row.hero.id, row.position, foes);
			if (!edge) continue;
			laneEdges.push({
				side,
				position: row.position,
				hero: row.hero,
				net: edge.net,
				matches: edge.matches,
				opponents: edge.cells
					.map((cell) => ({ hero: byId.get(cell.otherId) ?? null, net: cell.net, matches: cell.matches }))
					.filter((entry): entry is { hero: DraftHero; net: number; matches: number } => entry.hero !== null),
			});
		}
	}
	const average = (values: number[]): number | null => (values.length > 0 ? values.reduce((sum, value) => sum + value, 0) / values.length : null);
	const laneOurs = average(laneEdges.filter((edge) => edge.side === 'ours').map((edge) => edge.net));
	const laneTheirs = average(laneEdges.filter((edge) => edge.side === 'theirs').map((edge) => edge.net));
	const lanePartners: VerdictLanePartner[] = [];
	for (const side of ['ours', 'theirs'] as const) {
		const rows = side === 'ours' ? ours.rows : theirs.rows;
		for (const row of rows) {
			const partnerPosition = lanePartnerPosition(row.position);
			// 一号位 ↔ 五号位、三号位 ↔ 四号位会被两个号位各扫到一次（还有反方向兜底），
			// 只从号位小的那一端记，免得同一对搭档在面板与提示词里出现两遍。
			if (partnerPosition === null || partnerPosition < row.position || !row.hero) continue;
			const partner = rows.find((entry) => entry.position === partnerPosition)?.hero ?? null;
			if (!partner) continue;
			const edge = lanePartnerEdge(lanes?.with, row.hero.id, row.position, { id: partner.id, position: partnerPosition });
			if (!edge) continue;
			lanePartners.push({ side, position: row.position, hero: row.hero, partner, net: edge.net, matches: edge.matches });
		}
	}

	const rows: VerdictRow[] = [
		// 一边都没数据时不出这一行：写两个 0 会让人以为线上是打平的。
		...(laneOurs !== null || laneTheirs !== null
			? [
					makeRow({
						key: 'lane',
						label: '分路对位（线上）',
						// 两边各自取自己的行平均；某一侧在号位上完全没有采样时按镜像展示。
						ours: laneOurs ?? -(laneTheirs ?? 0),
						theirs: laneTheirs ?? -(laneOurs ?? 0),
						target: 0,
						percent: true,
					}),
				]
			: []),
		...oursDims.map((dim, index) =>
			makeRow({
				key: dim.key,
				label: dim.label,
				ours: dim.value,
				theirs: theirsDims[index]?.value ?? 0,
				target: dim.target,
			}),
		),
		makeRow({
			key: 'greedyCore',
			label: '纯核（上限 2）',
			ours: oursReport.profile.greedyCore,
			theirs: theirsReport.profile.greedyCore,
			target: 2,
			lowerIsBetter: true,
		}),
		makeRow({
			key: 'melee',
			label: '近战（上限 3）',
			ours: oursReport.profile.melee,
			theirs: theirsReport.profile.melee,
			target: 3,
			lowerIsBetter: true,
		}),
		makeRow({ key: 'structure', label: '结构分', ours: ours.structure, theirs: theirs.structure, target: 0.5 }),
	];

	const foePicks: VerdictFoePick[] = [];
	if (input.foeForm) {
		for (const heroId of input.theirIds) {
			const row = foeHeroOf(input.foeForm, heroId);
			if (!row || row.picks < 2) continue;
			const hero = byId.get(heroId);
			if (hero) foePicks.push({ hero, picks: row.picks, decided: row.decided, wins: row.wins, rate: foeWinRate(row) });
		}
	}

	const notes: string[] = [
		'优势指数是本站的相对评分，不是获胜概率；目前没有历史回测把它校准成胜算。',
		'号位项只统计达到门槛的位置并收缩偶然波动；对位项以双方 25 组对阵为分母，缺格和少样本都会降低信号，而非当作五五开。',
		'结构分、能力维度、时间曲线来自官方角色等级与人工名单，是启发式，只做横向对比，不进优势指数。',
		`对位表收录样本 ≥${input.data.matchupMinGames} 场的对偶（共 ${input.data.matchupPairs} 对，见 \`draftMatchup\`）；同一组对阵从两边看只有一个方向，故两边镜像展示。`,
		`号位胜率口径：${input.data.bracketLabel}，统计窗口是${input.data.windowLabel}，少于 ${input.data.minPositionMatches} 场的号位不算数${input.data.patch.version ? `；版本 ${input.data.patch.version}` : ''}。`,
	];
	if (input.data.patch.straddles) notes.push(`${input.data.windowLabel}的样本跨了一次版本更新，胜率是新旧版本混算的。`);
	if (!positionAvailable) notes.push('至少一方没有达到门槛的号位胜率样本，优势指数不比较号位项。');
	if (!counterAvailable) notes.push('这局没有任何可用对位数据，优势指数不含对位项。');
	if (laneEdges.length > 0) {
		notes.push(
			`分路对位是线上阶段的净胜（线上胜 − 线上负，平局只在分母里），取「这个人打这个号位时线上真的遇到过的对手」，` +
				`所以它天然按真实分路走（不是同位对位）；它按线上净胜单独展示，不进优势指数；两边的列采样不同，所以不是严格的反号。`,
		);
		if (lanePartners.length > 0) {
			notes.push('同路搭档按常规分路取（一号位 ↔ 五号位、三号位 ↔ 四号位），中路没有固定搭档，只作参考。');
		}
	} else if (lanes) {
		notes.push('这局的号位组合没有可用的线上对位数据（线上样本门槛见 `draftLanes`），分路对位这一项按缺失处理。');
	}
	if (foePicks.length > 0) {
		notes.push('对面拿到了近期熟手（见下），但**没有可信的换算系数**，所以只列出来、不折算进优势指数。');
	}
	return {
		ourSide: input.ourSide,
		ours,
		theirs,
		rows,
		advantage,
		foePicks,
		laneEdges,
		lanePartners,
		notes,
	};
}
