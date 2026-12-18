import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { MILI_ITEM_CATALOG } from '../src/data/miliItemCatalog.ts';

/**
 * 从原始统计快照重建 `src/data/miliGuideData.ts`。
 *
 * 运行：node --experimental-strip-types scripts/buildMiliGuideData.ts
 *
 * 固定规则：
 * - 英雄核心装按通关携带率降序；同率时按样本人次降序；仍相同才按 key 升序。
 * - 高难构筑取最高难度；同难度取用时更长的一套；仍相同才按构筑 id 升序。
 * - 任何未登记装备都会抛错，不因缺图跳过装备，也不静默丢弃构筑。
 */

interface RawBuild {
	id: string;
	diff: number;
	sec: number;
	items: string[];
}

interface RawHero {
	cn: string;
	n: number;
	wins: number;
	share: number;
	match_rate: number;
	clear: number;
	n5: number;
	items: Record<string, [number, number, number]>;
	builds: RawBuild[];
}

interface RawStats {
	meta: {
		sampled: string;
		steam: {
			matches: number;
			players: number;
			win_players: number;
			match_wins: number;
			clear_rate: number;
		};
		community: {
			builds: number;
			all_builds: number;
			min_difficulty: number;
			heroes: number;
			as_of: string;
		};
	};
	heroes: Record<string, RawHero>;
}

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

function catalogItem(rawKey: string): { key: string; name: string; img: string } {
	const key = rawKey.replace(/^item_/, '');
	const item = MILI_ITEM_CATALOG[key as keyof typeof MILI_ITEM_CATALOG];
	if (!item) throw new Error(`装备目录缺少 ${rawKey}（${key}）`);
	return { key, name: item.name, img: item.img };
}

const heroes = Object.entries(raw.heroes)
	.sort(([leftNpc, left], [rightNpc, right]) => right.clear - left.clear || leftNpc.localeCompare(rightNpc))
	.map(([npc, hero], index) => {
		const identity = HERO_IDENTITIES[npc];
		if (!identity) throw new Error(`英雄身份表缺少 ${npc}`);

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
		};
	});

if (heroes.length !== raw.meta.community.heroes) {
	throw new Error(`英雄数量不一致：快照 ${heroes.length}，meta ${raw.meta.community.heroes}`);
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
};

const tierSource = [
	{ key: '夯', range: '通关率 ≥ 44%', description: '明显高于全服均值，优先熟悉', min: 44 },
	{ key: '强', range: '41% – 43.9%', description: '高于全服均值，适合作为主力', min: 41 },
	{ key: '稳', range: '38% – 40.9%', description: '接近全服均值，看阵容与遗物', min: 38 },
	{ key: '弱', range: '35% – 37.9%', description: '低于均值，更吃熟练度和构筑', min: 35 },
	{ key: '拉', range: '低于 35%', description: '当前样本表现垫底，谨慎选择', min: 0 },
] as const;

const output = `/**
 * 迷乱奇境攻略的静态结构化快照（生成文件，勿手改）。
 *
 * 运行 \`node --experimental-strip-types scripts/buildMiliGuideData.ts\` 从
 * \`scripts/fixtures/midway-meta-stats-2026-12-18.json\` 重建。
 *
 * 数据来源：Onyu1551/dota2-midway_helper（MIT）的 meta_stats.json，采集日 2026-12-18。
 * - clear / matchRate 为 Steam 连续 5,000 局全模式通关率与每局出现率。
 * - items 的 carryRate 是该英雄通关局中携带该装备的比例，不是单件装备胜率。
 * - build 是该英雄社区公开胜利构筑中难度最高的一套，diff / seconds 为原站标注的难度与用时。
 * - 活动专属装备图标托管在 public/events/mili/items/，其余装备走官方装备库。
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
};

export type MiliTierKey = '夯' | '强' | '稳' | '弱' | '拉';

export type MiliTier = {
	key: MiliTierKey;
	range: string;
	description: string;
	min: number;
};

export const MILI_GUIDE_META = ${JSON.stringify(meta, null, '\t')} as const;

export const MILI_TIERS: readonly MiliTier[] = ${JSON.stringify(tierSource, null, '\t')};

export const MILI_HEROES: readonly MiliHero[] = ${JSON.stringify(heroes, null, '\t')};

export function miliTierOf(clearRate: number): MiliTier {
	return MILI_TIERS.find((tier) => clearRate >= tier.min) ?? MILI_TIERS[MILI_TIERS.length - 1]!;
}
`;

const target = fileURLToPath(new URL('../src/data/miliGuideData.ts', import.meta.url));
writeFileSync(target, output);
console.log(`miliGuideData.ts 已生成：${heroes.length} 位英雄，${Object.keys(MILI_ITEM_CATALOG).length} 件目录装备`);
