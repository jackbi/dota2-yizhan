import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { MILI_ITEM_CATALOG } from '../src/data/miliItemCatalog.ts';
import {
	MILI_HERO_AUGMENT_ALIASES,
	type RawHandbook,
	type RawHeroAugment,
	type RawStats,
	type RawTujian,
} from './miliGuideFixtures.ts';

/**
 * 从两份静态快照重建 `src/data/miliGuideData.ts`。
 *
 * 运行：node --experimental-strip-types scripts/buildMiliGuideData.ts
 *
 * 固定规则：
 * - 英雄核心装按通关携带率降序；同率时按样本人次降序；仍相同才按 key 升序。
 * - 高难构筑取最高难度；同难度取用时更长的一套；仍相同才按构筑 id 升序。
 * - 纪念品与强化优先展示难 5+ 公开胜利构筑里的选取率，它不是胜率。
 * - 任何未登记装备、未映射强化或缺失图鉴条目都会抛错，不静默跳过。
 */

const HERO_IDENTITIES: Record<string, { id: number; img: string }> = {
	npc_dota_hero_arc_warden: {
		id: 113,
		img: 'https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_arc_warden.png',
	},
	npc_dota_hero_keeper_of_the_light: {
		id: 90,
		img: 'https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_keeper_of_the_light.png',
	},
	npc_dota_hero_mirana: {
		id: 9,
		img: 'https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_mirana.png',
	},
	npc_dota_hero_marci: {
		id: 136,
		img: 'https://img.dota2.com.cn/dota2static/file/b5a9fc4a-123f-4797-95d0-5fa723d819b1.png',
	},
	npc_dota_hero_legion_commander: {
		id: 104,
		img: 'https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_legion_commander.png',
	},
	npc_dota_hero_largo: {
		id: 155,
		img: 'https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_largo.png',
	},
	npc_dota_hero_dark_seer: {
		id: 55,
		img: 'https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_dark_seer.png',
	},
	npc_dota_hero_kez: {
		id: 145,
		img: 'https://static.pwesports.cn/esportsadmin/DOTA2/2025-12-5/1e36f49d-5b85-4445-8f42-c35c83d438c5.png',
	},
	npc_dota_hero_techies: {
		id: 105,
		img: 'https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_techies.png',
	},
	npc_dota_hero_oracle: {
		id: 111,
		img: 'https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_oracle.png',
	},
	npc_dota_hero_void_spirit: {
		id: 126,
		img: 'https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_void_spirit.png',
	},
	npc_dota_hero_shredder: {
		id: 98,
		img: 'https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_shredder.png',
	},
	npc_dota_hero_dazzle: {
		id: 50,
		img: 'https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_dazzle.png',
	},
	npc_dota_hero_hoodwink: {
		id: 123,
		img: 'https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_hoodwink.png',
	},
	npc_dota_hero_ursa: {
		id: 70,
		img: 'https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_ursa.png',
	},
	npc_dota_hero_venomancer: {
		id: 40,
		img: 'https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_venomancer.png',
	},
	npc_dota_hero_axe: {
		id: 2,
		img: 'https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_axe.png',
	},
	npc_dota_hero_windrunner: {
		id: 21,
		img: 'https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_windrunner.png',
	},
	npc_dota_hero_bex: {
		id: 150,
		img: 'https://static.pwesports.cn/esportsadmin/DOTA2/bex2026/2026-12-10/middle.png',
	},
	npc_dota_hero_dawnbreaker: {
		id: 135,
		img: 'https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_dawnbreaker.png',
	},
	npc_dota_hero_mars: {
		id: 129,
		img: 'https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_mars.png',
	},
	npc_dota_hero_muerta: {
		id: 138,
		img: 'https://www.dota2.com.cn/images/heroes/muerta_hphover.png',
	},
	npc_dota_hero_troll_warlord: {
		id: 95,
		img: 'https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_troll_warlord.png',
	},
	npc_dota_hero_crystal_maiden: {
		id: 5,
		img: 'https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_crystal_maiden.png',
	},
	npc_dota_hero_kunkka: {
		id: 23,
		img: 'https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_kunkka.png',
	},
	npc_dota_hero_snapfire: {
		id: 128,
		img: 'https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_snapfire.png',
	},
	npc_dota_hero_sniper: {
		id: 35,
		img: 'https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_sniper.png',
	},
	npc_dota_hero_lina: {
		id: 25,
		img: 'https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_lina.png',
	},
	npc_dota_hero_gyrocopter: {
		id: 72,
		img: 'https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_gyrocopter.png',
	},
	npc_dota_hero_invoker: {
		id: 74,
		img: 'https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_invoker.png',
	},
	npc_dota_hero_spirit_breaker: {
		id: 71,
		img: 'https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_spirit_breaker.png',
	},
};

const raw = JSON.parse(
	readFileSync(new URL('./fixtures/midway-meta-stats-2026-12-18.json', import.meta.url), 'utf8'),
) as RawStats;
const tujian = JSON.parse(
	readFileSync(new URL('./fixtures/midway-tujian-2026-12-17.json', import.meta.url), 'utf8'),
) as RawTujian;
const handbook = JSON.parse(
	readFileSync(new URL('./fixtures/midway-handbook-2026-12-30.json', import.meta.url), 'utf8'),
) as RawHandbook;

const handbookSouvenirByKey = new Map(handbook.souvenirs.map((item) => [item.key, item]));
for (const item of tujian.souvenirs) {
	if (!handbookSouvenirByKey.has(item.key)) {
		throw new Error(`图鉴 12-30 快照缺少纪念品效果：${item.key}`);
	}
}
if (handbook.souvenirs.length !== tujian.souvenirs.length) {
	throw new Error(
		`纪念品快照数量不一致：12-17 为 ${tujian.souvenirs.length}，12-30 为 ${handbook.souvenirs.length}`,
	);
}

function catalogItem(rawKey: string): { key: string; name: string; img: string } {
	const key = rawKey.replace(/^item_/, '');
	const item = MILI_ITEM_CATALOG[key as keyof typeof MILI_ITEM_CATALOG];
	if (!item) throw new Error(`装备目录缺少 ${rawKey}（${key}）`);
	return { key, name: item.name, img: item.img };
}

const antiqueByKey = new Map(tujian.antiques.map((item) => [item.key, item]));
const souvenirByKey = new Map(tujian.souvenirs.map((item) => [item.key, item]));
for (const [key, item] of antiqueByKey) {
	if (!item.name.trim() || !item.img.startsWith('/events/mili/antiques/')) {
		throw new Error(`古董目录条目不完整：${key}`);
	}
}
for (const [key, item] of souvenirByKey) {
	if (!item.name.trim() || !item.img.startsWith('/events/mili/souvenirs/')) {
		throw new Error(`纪念品目录条目不完整：${key}`);
	}
}

const HERO_AUGMENT_PREFIX = 'item_dark_carnival_affix_';

function resolveAugmentStats(
	heroName: string,
	sourceAugments: readonly RawHeroAugment[],
	stats: Record<string, [number, number]>,
) {
	const sourceIds = new Set(sourceAugments.map((augment) => augment.id));
	const byId = new Map<
		string,
		{ key: string; pickRate: number; sample: number; direct: boolean }
	>();
	for (const [rawKey, [pickRate, sample]] of Object.entries(stats)) {
		const exactId = `${HERO_AUGMENT_PREFIX}${rawKey}`;
		const targetId = MILI_HERO_AUGMENT_ALIASES[rawKey] ?? exactId;
		if (!sourceIds.has(targetId)) {
			throw new Error(`${heroName} 的强化统计 ${rawKey} 未映射到图鉴（${targetId}）`);
		}
		const direct = exactId === targetId;
		const existing = byId.get(targetId);
		// 正式 key 与热修别名同时出现时，只采用正式 key，避免同一强化重复展示。
		if (!existing || (direct && !existing.direct)) {
			byId.set(targetId, { key: rawKey, pickRate, sample, direct });
		}
	}
	return byId;
}

function topEntries<T>(
	record: Record<string, T>,
	compare: (left: [string, T], right: [string, T]) => number,
) {
	return Object.entries(record).sort(compare);
}

const antiques = [...tujian.antiques].sort(
	(left, right) => right.cost - left.cost || left.name.localeCompare(right.name, 'zh-CN'),
);

const souvenirs = tujian.souvenirs
	.map((item) => {
		const stat = raw.global.souvenirs[item.key];
		const overview = handbookSouvenirByKey.get(item.key)!;
		return {
			key: item.key,
			name: item.name,
			img: item.img,
			cost: item.cost,
			effect: overview.effect,
			flex: overview.flex,
			disabled: overview.disabled,
			upgrades: item.upgrades,
			globalPickRate: stat ? stat[0] : null,
			globalSample: stat ? stat[1] : null,
			globalTotal: stat ? stat[2] : null,
		};
	})
	.sort(
		(left, right) =>
			(right.globalPickRate ?? -1) - (left.globalPickRate ?? -1) ||
			(right.globalSample ?? -1) - (left.globalSample ?? -1) ||
			left.name.localeCompare(right.name, 'zh-CN'),
	);

const topSouvenirs = souvenirs
	.filter((item) => item.globalPickRate !== null)
	.slice(0, 12)
	.map((item) => ({
		key: item.key,
		pickRate: item.globalPickRate!,
		sample: item.globalSample!,
		total: item.globalTotal!,
	}));

const genericAugments = tujian.genericAugments
	.map((item) => {
		const rawKey = item.id.replace(/^item_dark_carnival_affix_/, '');
		const stat = raw.global.generic_augments[rawKey];
		if (!stat) throw new Error(`通用强化 ${rawKey} 缺少统计`);
		return {
			id: item.id,
			rawKey,
			name: item.name,
			rows: item.rows,
			pickRate: stat[0],
			sample: stat[1],
			total: stat[2],
		};
	})
	.sort((left, right) => right.pickRate - left.pickRate || left.name.localeCompare(right.name, 'zh-CN'));

const heroes = Object.entries(raw.heroes)
	.sort(([leftNpc, left], [rightNpc, right]) => right.clear - left.clear || leftNpc.localeCompare(rightNpc))
	.map(([npc, hero], index) => {
		const identity = HERO_IDENTITIES[npc];
		if (!identity) throw new Error(`英雄身份表缺少 ${npc}`);
		const pool = tujian.heroPools[npc];
		if (!pool) throw new Error(`图鉴缺少英雄池：${npc}`);
		const augmentRecord = tujian.heroAugments[npc];
		if (!augmentRecord) throw new Error(`图鉴缺少英雄强化数据：${npc}`);
		const augmentStats = resolveAugmentStats(
			hero.cn,
			augmentRecord.augments,
			hero.augments,
		);
		for (const key of pool.antiques) {
			if (!antiqueByKey.has(key)) throw new Error(`${hero.cn} 的古董池包含未知条目 ${key}`);
		}
		for (const key of [...pool.souvenirs, ...pool.flexSouvenirs]) {
			if (!souvenirByKey.has(key)) throw new Error(`${hero.cn} 的纪念品池包含未知条目 ${key}`);
		}

		const items = Object.entries(hero.items)
			.map(([key, [carryRate, pickRate, sample]]) => ({
				key,
				carryRate,
				pickRate,
				sample,
			}))
			.sort(
				(left, right) =>
					right.carryRate - left.carryRate ||
					right.sample - left.sample ||
					left.key.localeCompare(right.key),
			)
			.slice(0, 5)
			.map(({ key, carryRate, pickRate, sample }) => ({
				...catalogItem(key),
				carryRate,
				pickRate,
				sample,
			}));
		if (items.length !== 5) throw new Error(`${hero.cn} 的有效装备不足 5 件`);

		const selectedBuild = [...hero.builds].sort(
			(left, right) => right.diff - left.diff || right.sec - left.sec || left.id.localeCompare(right.id),
		)[0];
		if (!selectedBuild) throw new Error(`${hero.cn} 缺少高难构筑`);

		const primarySouvenirSet = new Set(pool.souvenirs);
		const flexSouvenirSet = new Set(pool.flexSouvenirs);
		const pickedSouvenirs = topEntries(
			hero.souvenirs,
			(left, right) =>
				right[1][0] - left[1][0] || right[1][1] - left[1][1] || left[0].localeCompare(right[0]),
		)
			.map(([key, [pickRate, sample]]) => {
				if (!souvenirByKey.has(key)) throw new Error(`${hero.cn} 的纪念品统计包含未知条目 ${key}`);
				return {
					key,
					pickRate,
					sample,
					availability: primarySouvenirSet.has(key)
						? 'primary'
						: flexSouvenirSet.has(key)
							? 'flex'
							: 'outside',
				};
			});

		const allAugments = augmentRecord.augments
			.map((augment) => {
				const stat = augmentStats.get(augment.id);
				return {
					key: stat?.key ?? augment.id.slice(HERO_AUGMENT_PREFIX.length),
					id: augment.id,
					abilityName: augment.abilityName || '英雄强化',
					pickRate: stat?.pickRate ?? null,
					sample: stat?.sample ?? null,
					rows: augment.rows,
				};
			})
			.sort((left, right) => {
				const leftSampled = left.pickRate !== null;
				const rightSampled = right.pickRate !== null;
				if (leftSampled !== rightSampled) return leftSampled ? -1 : 1;
				if (leftSampled && rightSampled) {
					return (
						right.pickRate! - left.pickRate! ||
						right.sample! - left.sample! ||
						left.key.localeCompare(right.key)
					);
				}
				return (
					left.abilityName.localeCompare(right.abilityName, 'zh-CN') ||
					left.id.localeCompare(right.id)
				);
			});

		const sortedPoolAntiques = [...pool.antiques].sort((leftKey, rightKey) => {
			const left = antiqueByKey.get(leftKey)!;
			const right = antiqueByKey.get(rightKey)!;
			return right.cost - left.cost || left.name.localeCompare(right.name, 'zh-CN');
		});

		return {
			rank: index + 1,
			id: identity.id,
			npc,
			name: hero.cn,
			img: identity.img,
			clear: hero.clear,
			matchRate: hero.match_rate,
			slots: hero.n,
			hardWinBuilds: hero.n5,
			items,
			build: {
				difficulty: selectedBuild.diff,
				seconds: selectedBuild.sec,
				items: selectedBuild.items.map((key) => catalogItem(key)),
			},
			antiques: sortedPoolAntiques,
			souvenirPool: {
				primary: pool.souvenirs,
				flex: pool.flexSouvenirs,
			},
			souvenirs: pickedSouvenirs,
			augments: allAugments,
		};
	});

if (heroes.length !== raw.meta.community.heroes) {
	throw new Error(`英雄数量不一致：快照 ${heroes.length}，meta ${raw.meta.community.heroes}`);
}
if (antiques.length !== tujian.meta.counts.antiques) {
	throw new Error(`古董数量不一致：图鉴 ${antiques.length}，meta ${tujian.meta.counts.antiques}`);
}
if (souvenirs.length !== tujian.meta.counts.souvenirs) {
	throw new Error(`纪念品数量不一致：图鉴 ${souvenirs.length}，meta ${tujian.meta.counts.souvenirs}`);
}

const meta = {
	sampled: raw.meta.sampled,
	steamMatches: raw.meta.steam.matches,
	steamPlayers: raw.meta.steam.players,
	steamClearPlayers: raw.meta.steam.win_players,
	steamMatchWins: raw.meta.steam.match_wins,
	overallClearRate: raw.meta.steam.clear_rate,
	communityBuilds: raw.meta.community.builds,
	communityAllBuilds: raw.meta.community.all_builds,
	communityMinDifficulty: raw.meta.community.min_difficulty,
	communityAsOf: raw.meta.community.as_of,
	siteHeroCount: heroes.length,
	tujianBuilt: tujian.meta.built,
	tujianGameVersion: tujian.meta.gameVersion,
	antiqueCount: antiques.length,
	souvenirCount: souvenirs.length,
	heroAugmentCount: tujian.meta.counts.heroAugments,
	heroAugmentSampledCount: heroes.flatMap((hero) => hero.augments).filter((augment) => augment.pickRate !== null).length,
	heroAugmentUnsampledCount: heroes.flatMap((hero) => hero.augments).filter((augment) => augment.pickRate === null).length,
	souvenirWithoutUpgradeCount: souvenirs.filter((item) => item.upgrades.length === 0).length,
	genericAugmentCount: genericAugments.length,
	handbookBuilt: handbook.meta.built,
	handbookGameVersion: handbook.meta.gameVersion,
	equipmentCount: handbook.equipment.length,
	bossCount: handbook.stages.bosses.length,
	monsterCount: handbook.stages.monsters.length,
	npcCount: handbook.stages.npcs.length,
	cogNodeCount: handbook.cogs.nodeCount,
	tipCount: handbook.tips.length,
};

const output = `/**
 * 迷乱奇境攻略的静态结构化快照（生成文件，勿手改）。
 *
 * 运行 \`node --experimental-strip-types scripts/buildMiliGuideData.ts\` 重建。
 *
 * 统计来源：Onyu1551/dota2-midway_helper（MIT）的 meta_stats.json，采集日 2026-12-18。
 * 图鉴来源：https://miluantujian.com/ 的公开游戏资料；强化与池子为 2026-12-17 版本 7038 快照，
 * 纪念品效果、装备、英雄技能、关卡、齿轮与技巧为 2026-12-30 版本 7052 快照（见 miliAtlasData.ts）。
 * - clear / matchRate 为 Steam 连续 5,000 局全模式通关率与每局出现率。
 * - items 的 carryRate 是该英雄通关局中携带该装备的比例，不是单件装备胜率。
 * - souvenirs / augments 的 pickRate 是难 5+ 公开胜利构筑里的选取率，不是胜率；null 表示暂无样本。
 * - build 是该英雄社区公开胜利构筑中难度最高的一套，diff / seconds 为原站标注的难度与用时。
 * - 活动专属装备、古董、纪念品与强化数值为图鉴整理，具体数值以游戏内为准。
 *
 * 活动下线后随路由一起从构建产物移除；更新数据时同步核对日期、样本量与来源说明。
 */
export type MiliItem = {
	key: string;
	name: string;
	img: string;
	carryRate: number;
	pickRate: number;
	sample: number;
};

export type MiliBuildItem = Pick<MiliItem, 'key' | 'name' | 'img'>;

export type MiliBuild = {
	difficulty: number;
	seconds: number;
	items: MiliBuildItem[];
};

export type MiliUpgradeRow = {
	label: string;
	tiers: string[];
};

export type MiliUpgrade = {
	id: string;
	rows: MiliUpgradeRow[];
};

export type MiliSouvenirAvailability = 'primary' | 'flex' | 'outside';

export type MiliAntique = {
	key: string;
	name: string;
	img: string;
	cost: number;
};

export type MiliSouvenir = {
	key: string;
	name: string;
	img: string;
	cost: number;
	effect: string;
	flex: boolean;
	disabled: boolean;
	upgrades: MiliUpgrade[];
	globalPickRate: number | null;
	globalSample: number | null;
	globalTotal: number | null;
};

export type MiliSouvenirPick = {
	key: string;
	pickRate: number;
	sample: number;
	availability: MiliSouvenirAvailability;
	total?: number;
};

export type MiliHeroAugment = {
	key: string;
	id: string;
	abilityName: string;
	pickRate: number | null;
	sample: number | null;
	rows: MiliUpgradeRow[];
};

export type MiliGenericAugment = {
	id: string;
	rawKey: string;
	name: string;
	rows: MiliUpgradeRow[];
	pickRate: number;
	sample: number;
	total: number;
};

export type MiliHero = {
	rank: number;
	id: number;
	npc: string;
	name: string;
	img: string;
	clear: number;
	matchRate: number;
	slots: number;
	/** 社区公开的难 5+ 胜利构筑条数，不是 Steam 对局数。 */
	hardWinBuilds: number;
	items: MiliItem[];
	build: MiliBuild;
	/** 该英雄在游戏静态池里能刷到的全部古董 key。 */
	antiques: string[];
	/** 主纪念品池与可跨英雄拿到的扩展池。 */
	souvenirPool: {
		primary: string[];
		flex: string[];
	};
	/** 难 5+ 公开胜利构筑里出现过的纪念品；availability 用于区分当前池外历史样本。 */
	souvenirs: MiliSouvenirPick[];
	/** 图鉴收录的完整英雄强化；有公开样本的排在前，缺失样本保留 null。 */
	augments: MiliHeroAugment[];
};

export const MILI_GUIDE_META = ${JSON.stringify(meta, null, '\t')} as const;

export const MILI_ANTIQUES: readonly MiliAntique[] = ${JSON.stringify(antiques, null, '\t')};

export const MILI_SOUVENIRS: readonly MiliSouvenir[] = ${JSON.stringify(souvenirs, null, '\t')};

export const MILI_TOP_SOUVENIRS: readonly MiliSouvenirPick[] = ${JSON.stringify(topSouvenirs, null, '\t')};

export const MILI_GENERIC_AUGMENTS: readonly MiliGenericAugment[] = ${JSON.stringify(genericAugments, null, '\t')};

export const MILI_HEROES: readonly MiliHero[] = ${JSON.stringify(heroes, null, '\t')};
`;

const target = fileURLToPath(new URL('../src/data/miliGuideData.ts', import.meta.url));
writeFileSync(target, output);
console.log(
	`miliGuideData.ts 已生成：${heroes.length} 位英雄，${antiques.length} 件古董，${souvenirs.length} 件纪念品，${Object.keys(MILI_ITEM_CATALOG).length} 件目录装备`,
);
