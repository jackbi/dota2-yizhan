/**
 * 迷乱奇境攻略的静态结构化快照（生成文件，勿手改）。
 *
 * 运行 `node --experimental-strip-types scripts/buildMiliGuideData.ts` 从
 * `scripts/fixtures/midway-meta-stats-2026-12-18.json` 重建。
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

export const MILI_GUIDE_META = {
	"sampled": "2026-12-18",
	"steamMatches": 5000,
	"steamPlayers": 19995,
	"steamClearPlayers": 7739,
	"steamMatchWins": 1935,
	"overallClearRate": 38.7,
	"communityBuilds": 1745,
	"communityAllBuilds": 2396,
	"communityMinDifficulty": 5,
	"communityAsOf": "2026-12-17",
	"siteHeroCount": 31
} as const;

export const MILI_TIERS: readonly MiliTier[] = [
	{
		"key": "夯",
		"range": "通关率 ≥ 44%",
		"description": "明显高于全服均值，优先熟悉",
		"min": 44
	},
	{
		"key": "强",
		"range": "41% – 43.9%",
		"description": "高于全服均值，适合作为主力",
		"min": 41
	},
	{
		"key": "稳",
		"range": "38% – 40.9%",
		"description": "接近全服均值，看阵容与遗物",
		"min": 38
	},
	{
		"key": "弱",
		"range": "35% – 37.9%",
		"description": "低于均值，更吃熟练度和构筑",
		"min": 35
	},
	{
		"key": "拉",
		"range": "低于 35%",
		"description": "当前样本表现垫底，谨慎选择",
		"min": 0
	}
];

export const MILI_HEROES: readonly MiliHero[] = [
	{
		"rank": 1,
		"id": 113,
		"npc": "npc_dota_hero_arc_warden",
		"name": "天穹守望者",
		"img": "https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_arc_warden.png",
		"clear": 48.8,
		"matchRate": 6.1,
		"slots": 303,
		"hardWinBuilds": 58,
		"items": [
			{
				"key": "greater_crit",
				"name": "代达罗斯之殇",
				"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png",
				"carryRate": 73,
				"pickRate": 49.8,
				"sample": 151
			},
			{
				"key": "power_treads",
				"name": "动力鞋",
				"img": "https://www.dota2.com.cn/items/png/power_treads_png.png",
				"carryRate": 66.2,
				"pickRate": 61.7,
				"sample": 187
			},
			{
				"key": "hydras_breath",
				"name": "怪蛇之息",
				"img": "https://www.dota2.com.cn/items/png/hydras_breath_png.png",
				"carryRate": 50.7,
				"pickRate": 38,
				"sample": 115
			},
			{
				"key": "mjollnir",
				"name": "雷神之锤",
				"img": "https://www.dota2.com.cn/items/png/mjollnir_png.png",
				"carryRate": 45.3,
				"pickRate": 34.7,
				"sample": 105
			},
			{
				"key": "dc_trident",
				"name": "三叉戟",
				"img": "/events/mili/items/dc_trident.png",
				"carryRate": 33.8,
				"pickRate": 23.8,
				"sample": 72
			}
		],
		"build": {
			"difficulty": 7,
			"seconds": 2391,
			"items": [
				{
					"key": "hydras_breath",
					"name": "怪蛇之息",
					"img": "https://www.dota2.com.cn/items/png/hydras_breath_png.png"
				},
				{
					"key": "greater_crit",
					"name": "代达罗斯之殇",
					"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png"
				},
				{
					"key": "octarine_core",
					"name": "玲珑心",
					"img": "https://www.dota2.com.cn/items/png/octarine_core_png.png"
				},
				{
					"key": "power_treads",
					"name": "动力鞋",
					"img": "https://www.dota2.com.cn/items/png/power_treads_png.png"
				},
				{
					"key": "falcon_blade",
					"name": "猎鹰战刃",
					"img": "https://www.dota2.com.cn/items/png/falcon_blade_png.png"
				}
			]
		}
	},
	{
		"rank": 2,
		"id": 90,
		"npc": "npc_dota_hero_keeper_of_the_light",
		"name": "光之守卫",
		"img": "https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_keeper_of_the_light.png",
		"clear": 46.4,
		"matchRate": 5.3,
		"slots": 265,
		"hardWinBuilds": 35,
		"items": [
			{
				"key": "octarine_core",
				"name": "玲珑心",
				"img": "https://www.dota2.com.cn/items/png/octarine_core_png.png",
				"carryRate": 53.7,
				"pickRate": 38.1,
				"sample": 101
			},
			{
				"key": "wind_waker",
				"name": "风之杖",
				"img": "https://www.dota2.com.cn/items/png/wind_waker_png.png",
				"carryRate": 48,
				"pickRate": 35.5,
				"sample": 94
			},
			{
				"key": "ultimate_scepter",
				"name": "阿哈利姆神杖",
				"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png",
				"carryRate": 41.5,
				"pickRate": 31.7,
				"sample": 84
			},
			{
				"key": "dc_boots_of_bearing",
				"name": "宽容之靴",
				"img": "/events/mili/items/dc_boots_of_bearing.png",
				"carryRate": 37.4,
				"pickRate": 27.5,
				"sample": 73
			},
			{
				"key": "dc_spell_prism",
				"name": "法术棱镜",
				"img": "/events/mili/items/dc_spell_prism.png",
				"carryRate": 35,
				"pickRate": 19.6,
				"sample": 52
			}
		],
		"build": {
			"difficulty": 14,
			"seconds": 2619,
			"items": [
				{
					"key": "wand_of_the_brine",
					"name": "苍洋魔杖",
					"img": "/events/mili/items/wand_of_the_brine.png"
				},
				{
					"key": "dc_spell_prism",
					"name": "法术棱镜",
					"img": "/events/mili/items/dc_spell_prism.png"
				},
				{
					"key": "octarine_core",
					"name": "玲珑心",
					"img": "https://www.dota2.com.cn/items/png/octarine_core_png.png"
				},
				{
					"key": "ristuls_devotion",
					"name": "瑞斯图尔的奉献",
					"img": "https://www.dota2.com.cn/items/png/ristuls_devotion_png.png"
				},
				{
					"key": "blink",
					"name": "闪烁匕首",
					"img": "https://www.dota2.com.cn/items/png/blink_png.png"
				},
				{
					"key": "dc_tranquil_boots",
					"name": "静谧之鞋",
					"img": "/events/mili/items/dc_tranquil_boots.png"
				}
			]
		}
	},
	{
		"rank": 3,
		"id": 9,
		"npc": "npc_dota_hero_mirana",
		"name": "米拉娜",
		"img": "https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_mirana.png",
		"clear": 45.6,
		"matchRate": 6.6,
		"slots": 329,
		"hardWinBuilds": 21,
		"items": [
			{
				"key": "greater_crit",
				"name": "代达罗斯之殇",
				"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png",
				"carryRate": 69.3,
				"pickRate": 47.7,
				"sample": 157
			},
			{
				"key": "hydras_breath",
				"name": "怪蛇之息",
				"img": "https://www.dota2.com.cn/items/png/hydras_breath_png.png",
				"carryRate": 51.3,
				"pickRate": 34.3,
				"sample": 113
			},
			{
				"key": "treads_of_ermacor",
				"name": "艾莫克之鞋",
				"img": "/events/mili/items/treads_of_ermacor.webp",
				"carryRate": 40.7,
				"pickRate": 25.8,
				"sample": 85
			},
			{
				"key": "mjollnir",
				"name": "雷神之锤",
				"img": "https://www.dota2.com.cn/items/png/mjollnir_png.png",
				"carryRate": 37.3,
				"pickRate": 27.1,
				"sample": 89
			},
			{
				"key": "satanic",
				"name": "撒旦之邪力",
				"img": "https://www.dota2.com.cn/items/png/satanic_png.png",
				"carryRate": 30,
				"pickRate": 20.4,
				"sample": 67
			}
		],
		"build": {
			"difficulty": 11,
			"seconds": 2743,
			"items": [
				{
					"key": "slippers_of_the_abyss",
					"name": "深渊便鞋",
					"img": "/events/mili/items/slippers_of_the_abyss.webp"
				},
				{
					"key": "hydras_breath",
					"name": "怪蛇之息",
					"img": "https://www.dota2.com.cn/items/png/hydras_breath_png.png"
				},
				{
					"key": "greater_crit",
					"name": "代达罗斯之殇",
					"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png"
				},
				{
					"key": "octarine_core",
					"name": "玲珑心",
					"img": "https://www.dota2.com.cn/items/png/octarine_core_png.png"
				},
				{
					"key": "butterfly",
					"name": "蝴蝶",
					"img": "https://www.dota2.com.cn/items/png/butterfly_png.png"
				},
				{
					"key": "ristuls_devotion",
					"name": "瑞斯图尔的奉献",
					"img": "https://www.dota2.com.cn/items/png/ristuls_devotion_png.png"
				}
			]
		}
	},
	{
		"rank": 4,
		"id": 136,
		"npc": "npc_dota_hero_marci",
		"name": "玛西",
		"img": "https://img.dota2.com.cn/dota2static/file/b5a9fc4a-123f-4797-95d0-5fa723d819b1.png",
		"clear": 45.1,
		"matchRate": 7.9,
		"slots": 395,
		"hardWinBuilds": 50,
		"items": [
			{
				"key": "greater_crit",
				"name": "代达罗斯之殇",
				"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png",
				"carryRate": 87.6,
				"pickRate": 64.3,
				"sample": 254
			},
			{
				"key": "ultimate_scepter",
				"name": "阿哈利姆神杖",
				"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png",
				"carryRate": 66.9,
				"pickRate": 49.1,
				"sample": 194
			},
			{
				"key": "satanic",
				"name": "撒旦之邪力",
				"img": "https://www.dota2.com.cn/items/png/satanic_png.png",
				"carryRate": 41.6,
				"pickRate": 30.4,
				"sample": 120
			},
			{
				"key": "berserkers_sabatons",
				"name": "莫尔迪基安的护足",
				"img": "https://www.dota2.com.cn/items/png/berserkers_sabatons_png.png",
				"carryRate": 34.3,
				"pickRate": 27.3,
				"sample": 108
			},
			{
				"key": "echo_sabre",
				"name": "回音战刃",
				"img": "https://www.dota2.com.cn/items/png/echo_sabre_png.png",
				"carryRate": 30.3,
				"pickRate": 22.3,
				"sample": 88
			}
		],
		"build": {
			"difficulty": 37,
			"seconds": 2646,
			"items": [
				{
					"key": "dc_spell_prism",
					"name": "法术棱镜",
					"img": "/events/mili/items/dc_spell_prism.png"
				},
				{
					"key": "treads_of_ermacor",
					"name": "艾莫克之鞋",
					"img": "/events/mili/items/treads_of_ermacor.webp"
				},
				{
					"key": "greater_crit",
					"name": "代达罗斯之殇",
					"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png"
				},
				{
					"key": "ultimate_scepter",
					"name": "阿哈利姆神杖",
					"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png"
				},
				{
					"key": "sange_and_yasha",
					"name": "散夜对剑",
					"img": "https://www.dota2.com.cn/items/png/sange_and_yasha_png.png"
				},
				{
					"key": "maelstrom",
					"name": "漩涡",
					"img": "https://www.dota2.com.cn/items/png/maelstrom_png.png"
				}
			]
		}
	},
	{
		"rank": 5,
		"id": 104,
		"npc": "npc_dota_hero_legion_commander",
		"name": "军团指挥官",
		"img": "https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_legion_commander.png",
		"clear": 44.8,
		"matchRate": 28.7,
		"slots": 1433,
		"hardWinBuilds": 107,
		"items": [
			{
				"key": "greater_crit",
				"name": "代达罗斯之殇",
				"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png",
				"carryRate": 65.1,
				"pickRate": 46.5,
				"sample": 667
			},
			{
				"key": "assault",
				"name": "强袭胸甲",
				"img": "https://www.dota2.com.cn/items/png/assault_png.png",
				"carryRate": 44.9,
				"pickRate": 31.1,
				"sample": 445
			},
			{
				"key": "ristuls_devotion",
				"name": "瑞斯图尔的奉献",
				"img": "https://www.dota2.com.cn/items/png/ristuls_devotion_png.png",
				"carryRate": 41.3,
				"pickRate": 28.7,
				"sample": 411
			},
			{
				"key": "berserkers_sabatons",
				"name": "莫尔迪基安的护足",
				"img": "https://www.dota2.com.cn/items/png/berserkers_sabatons_png.png",
				"carryRate": 40.2,
				"pickRate": 26.9,
				"sample": 386
			},
			{
				"key": "satanic",
				"name": "撒旦之邪力",
				"img": "https://www.dota2.com.cn/items/png/satanic_png.png",
				"carryRate": 27.1,
				"pickRate": 21.4,
				"sample": 307
			}
		],
		"build": {
			"difficulty": 13,
			"seconds": 2837,
			"items": [
				{
					"key": "treads_of_ermacor",
					"name": "艾莫克之鞋",
					"img": "/events/mili/items/treads_of_ermacor.webp"
				},
				{
					"key": "greater_crit",
					"name": "代达罗斯之殇",
					"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png"
				},
				{
					"key": "assault",
					"name": "强袭胸甲",
					"img": "https://www.dota2.com.cn/items/png/assault_png.png"
				},
				{
					"key": "sange_and_yasha",
					"name": "散夜对剑",
					"img": "https://www.dota2.com.cn/items/png/sange_and_yasha_png.png"
				},
				{
					"key": "ristuls_devotion",
					"name": "瑞斯图尔的奉献",
					"img": "https://www.dota2.com.cn/items/png/ristuls_devotion_png.png"
				},
				{
					"key": "echo_sabre",
					"name": "回音战刃",
					"img": "https://www.dota2.com.cn/items/png/echo_sabre_png.png"
				}
			]
		}
	},
	{
		"rank": 6,
		"id": 155,
		"npc": "npc_dota_hero_largo",
		"name": "朗戈",
		"img": "https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_largo.png",
		"clear": 43.7,
		"matchRate": 5.5,
		"slots": 277,
		"hardWinBuilds": 14,
		"items": [
			{
				"key": "ultimate_scepter",
				"name": "阿哈利姆神杖",
				"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png",
				"carryRate": 71.9,
				"pickRate": 54.2,
				"sample": 150
			},
			{
				"key": "ristuls_devotion",
				"name": "瑞斯图尔的奉献",
				"img": "https://www.dota2.com.cn/items/png/ristuls_devotion_png.png",
				"carryRate": 53.7,
				"pickRate": 40.1,
				"sample": 111
			},
			{
				"key": "kaya_and_sange",
				"name": "散慧对剑",
				"img": "https://www.dota2.com.cn/items/png/kaya_and_sange_png.png",
				"carryRate": 45.5,
				"pickRate": 33.2,
				"sample": 92
			},
			{
				"key": "guardian_greaves",
				"name": "卫士胫甲",
				"img": "https://www.dota2.com.cn/items/png/guardian_greaves_png.png",
				"carryRate": 43.8,
				"pickRate": 36.1,
				"sample": 100
			},
			{
				"key": "wind_waker",
				"name": "风之杖",
				"img": "https://www.dota2.com.cn/items/png/wind_waker_png.png",
				"carryRate": 30.6,
				"pickRate": 20.2,
				"sample": 56
			}
		],
		"build": {
			"difficulty": 10,
			"seconds": 2780,
			"items": [
				{
					"key": "dc_vermillion_robe",
					"name": "朱红长袍",
					"img": "/events/mili/items/dc_vermillion_robe.png"
				},
				{
					"key": "dc_arcanists_armor",
					"name": "秘术师铠甲",
					"img": "/events/mili/items/dc_arcanists_armor.png"
				},
				{
					"key": "wand_of_the_brine",
					"name": "苍洋魔杖",
					"img": "/events/mili/items/wand_of_the_brine.png"
				},
				{
					"key": "guardian_greaves",
					"name": "卫士胫甲",
					"img": "https://www.dota2.com.cn/items/png/guardian_greaves_png.png"
				},
				{
					"key": "ristuls_devotion",
					"name": "瑞斯图尔的奉献",
					"img": "https://www.dota2.com.cn/items/png/ristuls_devotion_png.png"
				}
			]
		}
	},
	{
		"rank": 7,
		"id": 55,
		"npc": "npc_dota_hero_dark_seer",
		"name": "黑暗贤者",
		"img": "https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_dark_seer.png",
		"clear": 43.2,
		"matchRate": 10.6,
		"slots": 530,
		"hardWinBuilds": 35,
		"items": [
			{
				"key": "ultimate_scepter",
				"name": "阿哈利姆神杖",
				"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png",
				"carryRate": 55.9,
				"pickRate": 43,
				"sample": 228
			},
			{
				"key": "ristuls_devotion",
				"name": "瑞斯图尔的奉献",
				"img": "https://www.dota2.com.cn/items/png/ristuls_devotion_png.png",
				"carryRate": 44.5,
				"pickRate": 34.7,
				"sample": 184
			},
			{
				"key": "octarine_core",
				"name": "玲珑心",
				"img": "https://www.dota2.com.cn/items/png/octarine_core_png.png",
				"carryRate": 43.2,
				"pickRate": 30.2,
				"sample": 160
			},
			{
				"key": "wind_waker",
				"name": "风之杖",
				"img": "https://www.dota2.com.cn/items/png/wind_waker_png.png",
				"carryRate": 31,
				"pickRate": 20.8,
				"sample": 110
			},
			{
				"key": "dc_arcanists_armor",
				"name": "秘术师铠甲",
				"img": "/events/mili/items/dc_arcanists_armor.png",
				"carryRate": 28.8,
				"pickRate": 18.3,
				"sample": 97
			}
		],
		"build": {
			"difficulty": 10,
			"seconds": 2632,
			"items": [
				{
					"key": "dc_arcanists_armor",
					"name": "秘术师铠甲",
					"img": "/events/mili/items/dc_arcanists_armor.png"
				},
				{
					"key": "dc_paladin_sword",
					"name": "骑士剑",
					"img": "/events/mili/items/dc_paladin_sword.png"
				},
				{
					"key": "dc_timeless_relic",
					"name": "永恒遗物",
					"img": "/events/mili/items/dc_timeless_relic.png"
				},
				{
					"key": "starforge",
					"name": "锻星炉",
					"img": "https://www.dota2.com.cn/items/png/starforge_png.png"
				},
				{
					"key": "dc_boots_of_bearing",
					"name": "宽容之靴",
					"img": "/events/mili/items/dc_boots_of_bearing.png"
				},
				{
					"key": "ultimate_scepter",
					"name": "阿哈利姆神杖",
					"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png"
				}
			]
		}
	},
	{
		"rank": 8,
		"id": 145,
		"npc": "npc_dota_hero_kez",
		"name": "凯",
		"img": "https://static.pwesports.cn/esportsadmin/DOTA2/2025-12-5/1e36f49d-5b85-4445-8f42-c35c83d438c5.png",
		"clear": 42.3,
		"matchRate": 7,
		"slots": 352,
		"hardWinBuilds": 43,
		"items": [
			{
				"key": "greater_crit",
				"name": "代达罗斯之殇",
				"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png",
				"carryRate": 85.9,
				"pickRate": 58.2,
				"sample": 205
			},
			{
				"key": "satanic",
				"name": "撒旦之邪力",
				"img": "https://www.dota2.com.cn/items/png/satanic_png.png",
				"carryRate": 51,
				"pickRate": 33.2,
				"sample": 117
			},
			{
				"key": "watchers_gaze",
				"name": "守卫之眼",
				"img": "/events/mili/items/watchers_gaze.webp",
				"carryRate": 39.6,
				"pickRate": 22.7,
				"sample": 80
			},
			{
				"key": "treads_of_ermacor",
				"name": "艾莫克之鞋",
				"img": "/events/mili/items/treads_of_ermacor.webp",
				"carryRate": 36.2,
				"pickRate": 23.6,
				"sample": 83
			},
			{
				"key": "power_treads",
				"name": "动力鞋",
				"img": "https://www.dota2.com.cn/items/png/power_treads_png.png",
				"carryRate": 30.9,
				"pickRate": 34.7,
				"sample": 122
			}
		],
		"build": {
			"difficulty": 14,
			"seconds": 2592,
			"items": [
				{
					"key": "dc_trident",
					"name": "三叉戟",
					"img": "/events/mili/items/dc_trident.png"
				},
				{
					"key": "dc_vindicators_axe",
					"name": "正义之斧",
					"img": "/events/mili/items/dc_vindicators_axe.webp"
				},
				{
					"key": "watchers_gaze",
					"name": "守卫之眼",
					"img": "/events/mili/items/watchers_gaze.webp"
				},
				{
					"key": "treads_of_ermacor",
					"name": "艾莫克之鞋",
					"img": "/events/mili/items/treads_of_ermacor.webp"
				},
				{
					"key": "greater_crit",
					"name": "代达罗斯之殇",
					"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png"
				},
				{
					"key": "satanic",
					"name": "撒旦之邪力",
					"img": "https://www.dota2.com.cn/items/png/satanic_png.png"
				}
			]
		}
	},
	{
		"rank": 9,
		"id": 105,
		"npc": "npc_dota_hero_techies",
		"name": "工程师",
		"img": "https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_techies.png",
		"clear": 42.1,
		"matchRate": 6.1,
		"slots": 304,
		"hardWinBuilds": 25,
		"items": [
			{
				"key": "octarine_core",
				"name": "玲珑心",
				"img": "https://www.dota2.com.cn/items/png/octarine_core_png.png",
				"carryRate": 66.4,
				"pickRate": 47,
				"sample": 143
			},
			{
				"key": "wind_waker",
				"name": "风之杖",
				"img": "https://www.dota2.com.cn/items/png/wind_waker_png.png",
				"carryRate": 50.8,
				"pickRate": 28.3,
				"sample": 86
			},
			{
				"key": "dc_trident",
				"name": "三叉戟",
				"img": "/events/mili/items/dc_trident.png",
				"carryRate": 46.9,
				"pickRate": 27.6,
				"sample": 84
			},
			{
				"key": "ultimate_scepter",
				"name": "阿哈利姆神杖",
				"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png",
				"carryRate": 32.8,
				"pickRate": 24.3,
				"sample": 74
			},
			{
				"key": "dc_spell_prism",
				"name": "法术棱镜",
				"img": "/events/mili/items/dc_spell_prism.png",
				"carryRate": 32,
				"pickRate": 19.1,
				"sample": 58
			}
		],
		"build": {
			"difficulty": 6,
			"seconds": 2950,
			"items": [
				{
					"key": "dc_trident",
					"name": "三叉戟",
					"img": "/events/mili/items/dc_trident.png"
				},
				{
					"key": "dc_telescope",
					"name": "望远镜",
					"img": "/events/mili/items/dc_telescope.png"
				},
				{
					"key": "dc_spell_prism",
					"name": "法术棱镜",
					"img": "/events/mili/items/dc_spell_prism.png"
				},
				{
					"key": "bloodstone",
					"name": "血精石",
					"img": "https://www.dota2.com.cn/items/png/bloodstone_png.png"
				},
				{
					"key": "dc_boots_of_bearing",
					"name": "宽容之靴",
					"img": "/events/mili/items/dc_boots_of_bearing.png"
				},
				{
					"key": "cyclone",
					"name": "Eul的神圣法杖",
					"img": "https://www.dota2.com.cn/items/png/cyclone_png.png"
				}
			]
		}
	},
	{
		"rank": 10,
		"id": 111,
		"npc": "npc_dota_hero_oracle",
		"name": "神谕者",
		"img": "https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_oracle.png",
		"clear": 41.4,
		"matchRate": 4.9,
		"slots": 244,
		"hardWinBuilds": 25,
		"items": [
			{
				"key": "octarine_core",
				"name": "玲珑心",
				"img": "https://www.dota2.com.cn/items/png/octarine_core_png.png",
				"carryRate": 59.4,
				"pickRate": 43,
				"sample": 105
			},
			{
				"key": "wind_waker",
				"name": "风之杖",
				"img": "https://www.dota2.com.cn/items/png/wind_waker_png.png",
				"carryRate": 47.5,
				"pickRate": 29.5,
				"sample": 72
			},
			{
				"key": "guardian_greaves",
				"name": "卫士胫甲",
				"img": "https://www.dota2.com.cn/items/png/guardian_greaves_png.png",
				"carryRate": 43.6,
				"pickRate": 31.6,
				"sample": 77
			},
			{
				"key": "dc_spell_prism",
				"name": "法术棱镜",
				"img": "/events/mili/items/dc_spell_prism.png",
				"carryRate": 41.6,
				"pickRate": 25.8,
				"sample": 63
			},
			{
				"key": "ultimate_scepter",
				"name": "阿哈利姆神杖",
				"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png",
				"carryRate": 33.7,
				"pickRate": 21.7,
				"sample": 53
			}
		],
		"build": {
			"difficulty": 34,
			"seconds": 2606,
			"items": [
				{
					"key": "dc_arcanists_armor",
					"name": "秘术师铠甲",
					"img": "/events/mili/items/dc_arcanists_armor.png"
				},
				{
					"key": "wand_of_the_brine",
					"name": "苍洋魔杖",
					"img": "/events/mili/items/wand_of_the_brine.png"
				},
				{
					"key": "dc_spell_prism",
					"name": "法术棱镜",
					"img": "/events/mili/items/dc_spell_prism.png"
				},
				{
					"key": "necronomicon",
					"name": "死灵书",
					"img": "https://www.dota2.com.cn/items/png/necronomicon_png.png"
				},
				{
					"key": "octarine_core",
					"name": "玲珑心",
					"img": "https://www.dota2.com.cn/items/png/octarine_core_png.png"
				}
			]
		}
	},
	{
		"rank": 11,
		"id": 126,
		"npc": "npc_dota_hero_void_spirit",
		"name": "虚无之灵",
		"img": "https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_void_spirit.png",
		"clear": 40.3,
		"matchRate": 9.1,
		"slots": 457,
		"hardWinBuilds": 59,
		"items": [
			{
				"key": "dc_trident",
				"name": "三叉戟",
				"img": "/events/mili/items/dc_trident.png",
				"carryRate": 61.4,
				"pickRate": 40.5,
				"sample": 185
			},
			{
				"key": "greater_crit",
				"name": "代达罗斯之殇",
				"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png",
				"carryRate": 56.5,
				"pickRate": 35.4,
				"sample": 162
			},
			{
				"key": "ultimate_scepter",
				"name": "阿哈利姆神杖",
				"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png",
				"carryRate": 46.7,
				"pickRate": 37.6,
				"sample": 172
			},
			{
				"key": "octarine_core",
				"name": "玲珑心",
				"img": "https://www.dota2.com.cn/items/png/octarine_core_png.png",
				"carryRate": 44,
				"pickRate": 32.4,
				"sample": 148
			},
			{
				"key": "power_treads",
				"name": "动力鞋",
				"img": "https://www.dota2.com.cn/items/png/power_treads_png.png",
				"carryRate": 30.4,
				"pickRate": 28.9,
				"sample": 132
			}
		],
		"build": {
			"difficulty": 23,
			"seconds": 3811,
			"items": [
				{
					"key": "dc_trident",
					"name": "三叉戟",
					"img": "/events/mili/items/dc_trident.png"
				},
				{
					"key": "witch_blade",
					"name": "巫师之刃",
					"img": "https://www.dota2.com.cn/items/png/witch_blade_png.png"
				},
				{
					"key": "sange",
					"name": "散华",
					"img": "https://www.dota2.com.cn/items/png/sange_png.png"
				},
				{
					"key": "arcane_boots",
					"name": "奥术鞋",
					"img": "https://www.dota2.com.cn/items/png/arcane_boots_png.png"
				}
			]
		}
	},
	{
		"rank": 12,
		"id": 50,
		"npc": "npc_dota_hero_dazzle",
		"name": "戴泽",
		"img": "https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_dazzle.png",
		"clear": 39.9,
		"matchRate": 7.6,
		"slots": 378,
		"hardWinBuilds": 29,
		"items": [
			{
				"key": "octarine_core",
				"name": "玲珑心",
				"img": "https://www.dota2.com.cn/items/png/octarine_core_png.png",
				"carryRate": 67.5,
				"pickRate": 45.8,
				"sample": 173
			},
			{
				"key": "ultimate_scepter",
				"name": "阿哈利姆神杖",
				"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png",
				"carryRate": 53,
				"pickRate": 39.7,
				"sample": 150
			},
			{
				"key": "dc_spell_prism",
				"name": "法术棱镜",
				"img": "/events/mili/items/dc_spell_prism.png",
				"carryRate": 35.1,
				"pickRate": 22.8,
				"sample": 86
			},
			{
				"key": "guardian_greaves",
				"name": "卫士胫甲",
				"img": "https://www.dota2.com.cn/items/png/guardian_greaves_png.png",
				"carryRate": 33.8,
				"pickRate": 23.8,
				"sample": 90
			},
			{
				"key": "wind_waker",
				"name": "风之杖",
				"img": "https://www.dota2.com.cn/items/png/wind_waker_png.png",
				"carryRate": 33.8,
				"pickRate": 22.5,
				"sample": 85
			}
		],
		"build": {
			"difficulty": 23,
			"seconds": 2282,
			"items": [
				{
					"key": "dc_trident",
					"name": "三叉戟",
					"img": "/events/mili/items/dc_trident.png"
				},
				{
					"key": "watchers_gaze",
					"name": "守卫之眼",
					"img": "/events/mili/items/watchers_gaze.webp"
				},
				{
					"key": "greater_crit",
					"name": "代达罗斯之殇",
					"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png"
				},
				{
					"key": "octarine_core",
					"name": "玲珑心",
					"img": "https://www.dota2.com.cn/items/png/octarine_core_png.png"
				},
				{
					"key": "ultimate_scepter",
					"name": "阿哈利姆神杖",
					"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png"
				},
				{
					"key": "moon_shard",
					"name": "银月之晶",
					"img": "https://www.dota2.com.cn/items/png/moon_shard_png.png"
				}
			]
		}
	},
	{
		"rank": 13,
		"id": 98,
		"npc": "npc_dota_hero_shredder",
		"name": "伐木机",
		"img": "https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_shredder.png",
		"clear": 39.9,
		"matchRate": 15.5,
		"slots": 777,
		"hardWinBuilds": 54,
		"items": [
			{
				"key": "kaya_and_sange",
				"name": "散慧对剑",
				"img": "https://www.dota2.com.cn/items/png/kaya_and_sange_png.png",
				"carryRate": 53.2,
				"pickRate": 41.3,
				"sample": 321
			},
			{
				"key": "guardian_greaves",
				"name": "卫士胫甲",
				"img": "https://www.dota2.com.cn/items/png/guardian_greaves_png.png",
				"carryRate": 46.8,
				"pickRate": 36.2,
				"sample": 281
			},
			{
				"key": "ultimate_scepter",
				"name": "阿哈利姆神杖",
				"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png",
				"carryRate": 41.3,
				"pickRate": 31.9,
				"sample": 248
			},
			{
				"key": "octarine_core",
				"name": "玲珑心",
				"img": "https://www.dota2.com.cn/items/png/octarine_core_png.png",
				"carryRate": 37.4,
				"pickRate": 27.3,
				"sample": 212
			},
			{
				"key": "bloodstone",
				"name": "血精石",
				"img": "https://www.dota2.com.cn/items/png/bloodstone_png.png",
				"carryRate": 32.3,
				"pickRate": 22.7,
				"sample": 176
			}
		],
		"build": {
			"difficulty": 12,
			"seconds": 2973,
			"items": [
				{
					"key": "dc_timeless_relic",
					"name": "永恒遗物",
					"img": "/events/mili/items/dc_timeless_relic.png"
				},
				{
					"key": "guardian_greaves",
					"name": "卫士胫甲",
					"img": "https://www.dota2.com.cn/items/png/guardian_greaves_png.png"
				},
				{
					"key": "ultimate_scepter",
					"name": "阿哈利姆神杖",
					"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png"
				},
				{
					"key": "kaya_and_sange",
					"name": "散慧对剑",
					"img": "https://www.dota2.com.cn/items/png/kaya_and_sange_png.png"
				},
				{
					"key": "cyclone",
					"name": "Eul的神圣法杖",
					"img": "https://www.dota2.com.cn/items/png/cyclone_png.png"
				},
				{
					"key": "consecrated_wraps",
					"name": "圣化护服",
					"img": "https://www.dota2.com.cn/items/png/consecrated_wraps_png.png"
				}
			]
		}
	},
	{
		"rank": 14,
		"id": 123,
		"npc": "npc_dota_hero_hoodwink",
		"name": "森海飞霞",
		"img": "https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_hoodwink.png",
		"clear": 39.4,
		"matchRate": 18,
		"slots": 901,
		"hardWinBuilds": 71,
		"items": [
			{
				"key": "greater_crit",
				"name": "代达罗斯之殇",
				"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png",
				"carryRate": 81.4,
				"pickRate": 56.4,
				"sample": 508
			},
			{
				"key": "hydras_breath",
				"name": "怪蛇之息",
				"img": "https://www.dota2.com.cn/items/png/hydras_breath_png.png",
				"carryRate": 65.6,
				"pickRate": 44.7,
				"sample": 403
			},
			{
				"key": "mjollnir",
				"name": "雷神之锤",
				"img": "https://www.dota2.com.cn/items/png/mjollnir_png.png",
				"carryRate": 55.8,
				"pickRate": 41.8,
				"sample": 377
			},
			{
				"key": "power_treads",
				"name": "动力鞋",
				"img": "https://www.dota2.com.cn/items/png/power_treads_png.png",
				"carryRate": 40.3,
				"pickRate": 42,
				"sample": 378
			},
			{
				"key": "treads_of_ermacor",
				"name": "艾莫克之鞋",
				"img": "/events/mili/items/treads_of_ermacor.webp",
				"carryRate": 39.4,
				"pickRate": 25.7,
				"sample": 232
			}
		],
		"build": {
			"difficulty": 10,
			"seconds": 2919,
			"items": [
				{
					"key": "watchers_gaze",
					"name": "守卫之眼",
					"img": "/events/mili/items/watchers_gaze.webp"
				},
				{
					"key": "dc_force_boots",
					"name": "原力鞋",
					"img": "/events/mili/items/dc_force_boots.webp"
				},
				{
					"key": "dc_enchanted_quiver",
					"name": "魔力箭袋",
					"img": "/events/mili/items/dc_enchanted_quiver.png"
				},
				{
					"key": "greater_crit",
					"name": "代达罗斯之殇",
					"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png"
				},
				{
					"key": "octarine_core",
					"name": "玲珑心",
					"img": "https://www.dota2.com.cn/items/png/octarine_core_png.png"
				}
			]
		}
	},
	{
		"rank": 15,
		"id": 70,
		"npc": "npc_dota_hero_ursa",
		"name": "熊战士",
		"img": "https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_ursa.png",
		"clear": 39.2,
		"matchRate": 9.2,
		"slots": 459,
		"hardWinBuilds": 28,
		"items": [
			{
				"key": "greater_crit",
				"name": "代达罗斯之殇",
				"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png",
				"carryRate": 62.2,
				"pickRate": 41.4,
				"sample": 190
			},
			{
				"key": "satanic",
				"name": "撒旦之邪力",
				"img": "https://www.dota2.com.cn/items/png/satanic_png.png",
				"carryRate": 46.1,
				"pickRate": 27.5,
				"sample": 126
			},
			{
				"key": "ultimate_scepter",
				"name": "阿哈利姆神杖",
				"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png",
				"carryRate": 32.8,
				"pickRate": 20.3,
				"sample": 93
			},
			{
				"key": "bfury",
				"name": "狂战斧",
				"img": "https://www.dota2.com.cn/items/png/bfury_png.png",
				"carryRate": 29.4,
				"pickRate": 23.1,
				"sample": 106
			},
			{
				"key": "treads_of_ermacor",
				"name": "艾莫克之鞋",
				"img": "/events/mili/items/treads_of_ermacor.webp",
				"carryRate": 26.7,
				"pickRate": 15,
				"sample": 69
			}
		],
		"build": {
			"difficulty": 14,
			"seconds": 2595,
			"items": [
				{
					"key": "dc_apex",
					"name": "极",
					"img": "/events/mili/items/dc_apex.webp"
				},
				{
					"key": "dc_vindicators_axe",
					"name": "正义之斧",
					"img": "/events/mili/items/dc_vindicators_axe.webp"
				},
				{
					"key": "dc_spell_prism",
					"name": "法术棱镜",
					"img": "/events/mili/items/dc_spell_prism.png"
				},
				{
					"key": "berserkers_sabatons",
					"name": "莫尔迪基安的护足",
					"img": "https://www.dota2.com.cn/items/png/berserkers_sabatons_png.png"
				},
				{
					"key": "greater_crit",
					"name": "代达罗斯之殇",
					"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png"
				},
				{
					"key": "ristuls_devotion",
					"name": "瑞斯图尔的奉献",
					"img": "https://www.dota2.com.cn/items/png/ristuls_devotion_png.png"
				}
			]
		}
	},
	{
		"rank": 16,
		"id": 40,
		"npc": "npc_dota_hero_venomancer",
		"name": "剧毒术士",
		"img": "https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_venomancer.png",
		"clear": 39.1,
		"matchRate": 10.1,
		"slots": 504,
		"hardWinBuilds": 29,
		"items": [
			{
				"key": "octarine_core",
				"name": "玲珑心",
				"img": "https://www.dota2.com.cn/items/png/octarine_core_png.png",
				"carryRate": 53.3,
				"pickRate": 36.9,
				"sample": 186
			},
			{
				"key": "ultimate_scepter",
				"name": "阿哈利姆神杖",
				"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png",
				"carryRate": 48.2,
				"pickRate": 36.7,
				"sample": 185
			},
			{
				"key": "dc_trident",
				"name": "三叉戟",
				"img": "/events/mili/items/dc_trident.png",
				"carryRate": 34,
				"pickRate": 19.2,
				"sample": 97
			},
			{
				"key": "dc_boots_of_bearing",
				"name": "宽容之靴",
				"img": "/events/mili/items/dc_boots_of_bearing.png",
				"carryRate": 32,
				"pickRate": 21.6,
				"sample": 109
			},
			{
				"key": "wind_waker",
				"name": "风之杖",
				"img": "https://www.dota2.com.cn/items/png/wind_waker_png.png",
				"carryRate": 26.4,
				"pickRate": 18.5,
				"sample": 93
			}
		],
		"build": {
			"difficulty": 44,
			"seconds": 2799,
			"items": [
				{
					"key": "dc_trident",
					"name": "三叉戟",
					"img": "/events/mili/items/dc_trident.png"
				},
				{
					"key": "dc_trickster_cloak",
					"name": "欺诈师斗篷",
					"img": "/events/mili/items/dc_trickster_cloak.png"
				},
				{
					"key": "dc_vambrace",
					"name": "臂甲",
					"img": "/events/mili/items/dc_vambrace.png"
				},
				{
					"key": "octarine_core",
					"name": "玲珑心",
					"img": "https://www.dota2.com.cn/items/png/octarine_core_png.png"
				},
				{
					"key": "dc_boots_of_bearing",
					"name": "宽容之靴",
					"img": "/events/mili/items/dc_boots_of_bearing.png"
				},
				{
					"key": "pers",
					"name": "坚韧球",
					"img": "https://www.dota2.com.cn/items/png/pers_png.png"
				}
			]
		}
	},
	{
		"rank": 17,
		"id": 2,
		"npc": "npc_dota_hero_axe",
		"name": "斧王",
		"img": "https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_axe.png",
		"clear": 39,
		"matchRate": 17.8,
		"slots": 888,
		"hardWinBuilds": 74,
		"items": [
			{
				"key": "ultimate_scepter",
				"name": "阿哈利姆神杖",
				"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png",
				"carryRate": 61.3,
				"pickRate": 45.4,
				"sample": 403
			},
			{
				"key": "ristuls_devotion",
				"name": "瑞斯图尔的奉献",
				"img": "https://www.dota2.com.cn/items/png/ristuls_devotion_png.png",
				"carryRate": 50.3,
				"pickRate": 36.7,
				"sample": 326
			},
			{
				"key": "assault",
				"name": "强袭胸甲",
				"img": "https://www.dota2.com.cn/items/png/assault_png.png",
				"carryRate": 34.1,
				"pickRate": 25.2,
				"sample": 224
			},
			{
				"key": "berserkers_sabatons",
				"name": "莫尔迪基安的护足",
				"img": "https://www.dota2.com.cn/items/png/berserkers_sabatons_png.png",
				"carryRate": 30.1,
				"pickRate": 23.6,
				"sample": 210
			},
			{
				"key": "shivas_guard",
				"name": "希瓦的守护",
				"img": "https://www.dota2.com.cn/items/png/shivas_guard_png.png",
				"carryRate": 26.6,
				"pickRate": 19.6,
				"sample": 174
			}
		],
		"build": {
			"difficulty": 10,
			"seconds": 2749,
			"items": [
				{
					"key": "dc_giants_ring",
					"name": "巨人之戒",
					"img": "/events/mili/items/dc_giants_ring.png"
				},
				{
					"key": "dc_timeless_relic",
					"name": "永恒遗物",
					"img": "/events/mili/items/dc_timeless_relic.png"
				},
				{
					"key": "wind_waker",
					"name": "风之杖",
					"img": "https://www.dota2.com.cn/items/png/wind_waker_png.png"
				},
				{
					"key": "pipe",
					"name": "洞察烟斗",
					"img": "https://www.dota2.com.cn/items/png/pipe_png.png"
				},
				{
					"key": "blink",
					"name": "闪烁匕首",
					"img": "https://www.dota2.com.cn/items/png/blink_png.png"
				},
				{
					"key": "power_treads",
					"name": "动力鞋",
					"img": "https://www.dota2.com.cn/items/png/power_treads_png.png"
				}
			]
		}
	},
	{
		"rank": 18,
		"id": 21,
		"npc": "npc_dota_hero_windrunner",
		"name": "风行者",
		"img": "https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_windrunner.png",
		"clear": 38.8,
		"matchRate": 15.8,
		"slots": 789,
		"hardWinBuilds": 66,
		"items": [
			{
				"key": "greater_crit",
				"name": "代达罗斯之殇",
				"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png",
				"carryRate": 83,
				"pickRate": 58.7,
				"sample": 463
			},
			{
				"key": "hydras_breath",
				"name": "怪蛇之息",
				"img": "https://www.dota2.com.cn/items/png/hydras_breath_png.png",
				"carryRate": 62.1,
				"pickRate": 43,
				"sample": 339
			},
			{
				"key": "power_treads",
				"name": "动力鞋",
				"img": "https://www.dota2.com.cn/items/png/power_treads_png.png",
				"carryRate": 58.5,
				"pickRate": 51,
				"sample": 402
			},
			{
				"key": "satanic",
				"name": "撒旦之邪力",
				"img": "https://www.dota2.com.cn/items/png/satanic_png.png",
				"carryRate": 40.2,
				"pickRate": 26.4,
				"sample": 208
			},
			{
				"key": "mjollnir",
				"name": "雷神之锤",
				"img": "https://www.dota2.com.cn/items/png/mjollnir_png.png",
				"carryRate": 39.9,
				"pickRate": 29.9,
				"sample": 236
			}
		],
		"build": {
			"difficulty": 19,
			"seconds": 3203,
			"items": [
				{
					"key": "dc_trident",
					"name": "三叉戟",
					"img": "/events/mili/items/dc_trident.png"
				},
				{
					"key": "dc_ballista",
					"name": "弩炮",
					"img": "/events/mili/items/dc_ballista.webp"
				},
				{
					"key": "treads_of_ermacor",
					"name": "艾莫克之鞋",
					"img": "/events/mili/items/treads_of_ermacor.webp"
				},
				{
					"key": "greater_crit",
					"name": "代达罗斯之殇",
					"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png"
				},
				{
					"key": "blink",
					"name": "闪烁匕首",
					"img": "https://www.dota2.com.cn/items/png/blink_png.png"
				}
			]
		}
	},
	{
		"rank": 19,
		"id": 150,
		"npc": "npc_dota_hero_bex",
		"name": "贝格至友",
		"img": "https://static.pwesports.cn/esportsadmin/DOTA2/bex2026/2026-12-10/middle.png",
		"clear": 38.6,
		"matchRate": 9.4,
		"slots": 471,
		"hardWinBuilds": 35,
		"items": [
			{
				"key": "octarine_core",
				"name": "玲珑心",
				"img": "https://www.dota2.com.cn/items/png/octarine_core_png.png",
				"carryRate": 46.7,
				"pickRate": 32.3,
				"sample": 152
			},
			{
				"key": "ultimate_scepter",
				"name": "阿哈利姆神杖",
				"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png",
				"carryRate": 38.5,
				"pickRate": 32.9,
				"sample": 155
			},
			{
				"key": "wind_waker",
				"name": "风之杖",
				"img": "https://www.dota2.com.cn/items/png/wind_waker_png.png",
				"carryRate": 31.9,
				"pickRate": 20.6,
				"sample": 97
			},
			{
				"key": "ristuls_devotion",
				"name": "瑞斯图尔的奉献",
				"img": "https://www.dota2.com.cn/items/png/ristuls_devotion_png.png",
				"carryRate": 31.3,
				"pickRate": 21.9,
				"sample": 103
			},
			{
				"key": "dc_boots_of_bearing",
				"name": "宽容之靴",
				"img": "/events/mili/items/dc_boots_of_bearing.png",
				"carryRate": 26.4,
				"pickRate": 16.6,
				"sample": 78
			}
		],
		"build": {
			"difficulty": 7,
			"seconds": 2779,
			"items": [
				{
					"key": "dc_trickster_cloak",
					"name": "欺诈师斗篷",
					"img": "/events/mili/items/dc_trickster_cloak.png"
				},
				{
					"key": "dc_fairy_trinket",
					"name": "仙灵饰品",
					"img": "/events/mili/items/dc_fairy_trinket.png"
				},
				{
					"key": "wind_waker",
					"name": "风之杖",
					"img": "https://www.dota2.com.cn/items/png/wind_waker_png.png"
				},
				{
					"key": "octarine_core",
					"name": "玲珑心",
					"img": "https://www.dota2.com.cn/items/png/octarine_core_png.png"
				},
				{
					"key": "dc_boots_of_bearing",
					"name": "宽容之靴",
					"img": "/events/mili/items/dc_boots_of_bearing.png"
				},
				{
					"key": "ultimate_scepter",
					"name": "阿哈利姆神杖",
					"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png"
				}
			]
		}
	},
	{
		"rank": 20,
		"id": 135,
		"npc": "npc_dota_hero_dawnbreaker",
		"name": "破晓辰星",
		"img": "https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_dawnbreaker.png",
		"clear": 38.3,
		"matchRate": 9.9,
		"slots": 496,
		"hardWinBuilds": 38,
		"items": [
			{
				"key": "greater_crit",
				"name": "代达罗斯之殇",
				"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png",
				"carryRate": 58.9,
				"pickRate": 41.3,
				"sample": 205
			},
			{
				"key": "berserkers_sabatons",
				"name": "莫尔迪基安的护足",
				"img": "https://www.dota2.com.cn/items/png/berserkers_sabatons_png.png",
				"carryRate": 37.9,
				"pickRate": 25.6,
				"sample": 127
			},
			{
				"key": "ristuls_devotion",
				"name": "瑞斯图尔的奉献",
				"img": "https://www.dota2.com.cn/items/png/ristuls_devotion_png.png",
				"carryRate": 33.2,
				"pickRate": 27.8,
				"sample": 138
			},
			{
				"key": "watchers_gaze",
				"name": "守卫之眼",
				"img": "/events/mili/items/watchers_gaze.webp",
				"carryRate": 32.1,
				"pickRate": 19.4,
				"sample": 96
			},
			{
				"key": "assault",
				"name": "强袭胸甲",
				"img": "https://www.dota2.com.cn/items/png/assault_png.png",
				"carryRate": 31.1,
				"pickRate": 22.8,
				"sample": 113
			}
		],
		"build": {
			"difficulty": 11,
			"seconds": 2743,
			"items": [
				{
					"key": "dc_penta_edged_sword",
					"name": "五锋长剑",
					"img": "/events/mili/items/dc_penta_edged_sword.webp"
				},
				{
					"key": "watchers_gaze",
					"name": "守卫之眼",
					"img": "/events/mili/items/watchers_gaze.webp"
				},
				{
					"key": "berserkers_sabatons",
					"name": "莫尔迪基安的护足",
					"img": "https://www.dota2.com.cn/items/png/berserkers_sabatons_png.png"
				},
				{
					"key": "greater_crit",
					"name": "代达罗斯之殇",
					"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png"
				},
				{
					"key": "satanic",
					"name": "撒旦之邪力",
					"img": "https://www.dota2.com.cn/items/png/satanic_png.png"
				},
				{
					"key": "ultimate_scepter",
					"name": "阿哈利姆神杖",
					"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png"
				}
			]
		}
	},
	{
		"rank": 21,
		"id": 129,
		"npc": "npc_dota_hero_mars",
		"name": "玛尔斯",
		"img": "https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_mars.png",
		"clear": 38,
		"matchRate": 13,
		"slots": 652,
		"hardWinBuilds": 91,
		"items": [
			{
				"key": "ultimate_scepter",
				"name": "阿哈利姆神杖",
				"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png",
				"carryRate": 72.6,
				"pickRate": 51.1,
				"sample": 333
			},
			{
				"key": "ristuls_devotion",
				"name": "瑞斯图尔的奉献",
				"img": "https://www.dota2.com.cn/items/png/ristuls_devotion_png.png",
				"carryRate": 58.5,
				"pickRate": 42,
				"sample": 274
			},
			{
				"key": "berserkers_sabatons",
				"name": "莫尔迪基安的护足",
				"img": "https://www.dota2.com.cn/items/png/berserkers_sabatons_png.png",
				"carryRate": 35.1,
				"pickRate": 25.3,
				"sample": 165
			},
			{
				"key": "dc_spell_prism",
				"name": "法术棱镜",
				"img": "/events/mili/items/dc_spell_prism.png",
				"carryRate": 33.5,
				"pickRate": 21,
				"sample": 137
			},
			{
				"key": "dc_arcanists_armor",
				"name": "秘术师铠甲",
				"img": "/events/mili/items/dc_arcanists_armor.png",
				"carryRate": 28.2,
				"pickRate": 16.9,
				"sample": 110
			}
		],
		"build": {
			"difficulty": 22,
			"seconds": 2878,
			"items": [
				{
					"key": "dc_arcanists_armor",
					"name": "秘术师铠甲",
					"img": "/events/mili/items/dc_arcanists_armor.png"
				},
				{
					"key": "vampire_fangs",
					"name": "吸血鬼獠牙",
					"img": "https://www.dota2.com.cn/items/png/vampire_fangs_png.png"
				},
				{
					"key": "shivas_guard",
					"name": "希瓦的守护",
					"img": "https://www.dota2.com.cn/items/png/shivas_guard_png.png"
				},
				{
					"key": "ultimate_scepter",
					"name": "阿哈利姆神杖",
					"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png"
				},
				{
					"key": "crimson_guard",
					"name": "赤红甲",
					"img": "https://www.dota2.com.cn/items/png/crimson_guard_png.png"
				},
				{
					"key": "reaver",
					"name": "掠夺者之斧",
					"img": "https://www.dota2.com.cn/items/png/reaver_png.png"
				}
			]
		}
	},
	{
		"rank": 22,
		"id": 138,
		"npc": "npc_dota_hero_muerta",
		"name": "琼英碧灵",
		"img": "https://www.dota2.com.cn/images/heroes/muerta_hphover.png",
		"clear": 37.4,
		"matchRate": 16.9,
		"slots": 846,
		"hardWinBuilds": 87,
		"items": [
			{
				"key": "greater_crit",
				"name": "代达罗斯之殇",
				"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png",
				"carryRate": 85.1,
				"pickRate": 56.4,
				"sample": 477
			},
			{
				"key": "hydras_breath",
				"name": "怪蛇之息",
				"img": "https://www.dota2.com.cn/items/png/hydras_breath_png.png",
				"carryRate": 69.6,
				"pickRate": 46.2,
				"sample": 391
			},
			{
				"key": "mjollnir",
				"name": "雷神之锤",
				"img": "https://www.dota2.com.cn/items/png/mjollnir_png.png",
				"carryRate": 61.7,
				"pickRate": 42.4,
				"sample": 359
			},
			{
				"key": "power_treads",
				"name": "动力鞋",
				"img": "https://www.dota2.com.cn/items/png/power_treads_png.png",
				"carryRate": 33.5,
				"pickRate": 34.5,
				"sample": 292
			},
			{
				"key": "dc_ballista",
				"name": "弩炮",
				"img": "/events/mili/items/dc_ballista.webp",
				"carryRate": 30.4,
				"pickRate": 17.3,
				"sample": 146
			}
		],
		"build": {
			"difficulty": 10,
			"seconds": 2334,
			"items": [
				{
					"key": "dc_vindicators_axe",
					"name": "正义之斧",
					"img": "/events/mili/items/dc_vindicators_axe.webp"
				},
				{
					"key": "devastator",
					"name": "圣斧",
					"img": "https://www.dota2.com.cn/items/png/devastator_png.png"
				},
				{
					"key": "hydras_breath",
					"name": "怪蛇之息",
					"img": "https://www.dota2.com.cn/items/png/hydras_breath_png.png"
				},
				{
					"key": "mjollnir",
					"name": "雷神之锤",
					"img": "https://www.dota2.com.cn/items/png/mjollnir_png.png"
				},
				{
					"key": "greater_crit",
					"name": "代达罗斯之殇",
					"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png"
				},
				{
					"key": "blink",
					"name": "闪烁匕首",
					"img": "https://www.dota2.com.cn/items/png/blink_png.png"
				}
			]
		}
	},
	{
		"rank": 23,
		"id": 5,
		"npc": "npc_dota_hero_crystal_maiden",
		"name": "水晶室女",
		"img": "https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_crystal_maiden.png",
		"clear": 36.7,
		"matchRate": 12.7,
		"slots": 637,
		"hardWinBuilds": 43,
		"items": [
			{
				"key": "ultimate_scepter",
				"name": "阿哈利姆神杖",
				"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png",
				"carryRate": 71.4,
				"pickRate": 49.8,
				"sample": 317
			},
			{
				"key": "octarine_core",
				"name": "玲珑心",
				"img": "https://www.dota2.com.cn/items/png/octarine_core_png.png",
				"carryRate": 52.6,
				"pickRate": 37,
				"sample": 236
			},
			{
				"key": "wind_waker",
				"name": "风之杖",
				"img": "https://www.dota2.com.cn/items/png/wind_waker_png.png",
				"carryRate": 41,
				"pickRate": 26.7,
				"sample": 170
			},
			{
				"key": "dc_boots_of_bearing",
				"name": "宽容之靴",
				"img": "/events/mili/items/dc_boots_of_bearing.png",
				"carryRate": 32.5,
				"pickRate": 25.1,
				"sample": 160
			},
			{
				"key": "dc_spell_prism",
				"name": "法术棱镜",
				"img": "/events/mili/items/dc_spell_prism.png",
				"carryRate": 27.4,
				"pickRate": 17.7,
				"sample": 113
			}
		],
		"build": {
			"difficulty": 15,
			"seconds": 2992,
			"items": [
				{
					"key": "dc_arcanists_armor",
					"name": "秘术师铠甲",
					"img": "/events/mili/items/dc_arcanists_armor.png"
				},
				{
					"key": "wand_of_the_brine",
					"name": "苍洋魔杖",
					"img": "/events/mili/items/wand_of_the_brine.png"
				},
				{
					"key": "arcane_blink",
					"name": "秘奥闪光",
					"img": "https://www.dota2.com.cn/items/png/arcane_blink_png.png"
				},
				{
					"key": "assault",
					"name": "强袭胸甲",
					"img": "https://www.dota2.com.cn/items/png/assault_png.png"
				},
				{
					"key": "octarine_core",
					"name": "玲珑心",
					"img": "https://www.dota2.com.cn/items/png/octarine_core_png.png"
				},
				{
					"key": "dc_boots_of_bearing",
					"name": "宽容之靴",
					"img": "/events/mili/items/dc_boots_of_bearing.png"
				}
			]
		}
	},
	{
		"rank": 24,
		"id": 95,
		"npc": "npc_dota_hero_troll_warlord",
		"name": "巨魔战将",
		"img": "https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_troll_warlord.png",
		"clear": 36.7,
		"matchRate": 14.5,
		"slots": 727,
		"hardWinBuilds": 118,
		"items": [
			{
				"key": "greater_crit",
				"name": "代达罗斯之殇",
				"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png",
				"carryRate": 70.8,
				"pickRate": 44.6,
				"sample": 324
			},
			{
				"key": "satanic",
				"name": "撒旦之邪力",
				"img": "https://www.dota2.com.cn/items/png/satanic_png.png",
				"carryRate": 49.1,
				"pickRate": 31.8,
				"sample": 231
			},
			{
				"key": "butterfly",
				"name": "蝴蝶",
				"img": "https://www.dota2.com.cn/items/png/butterfly_png.png",
				"carryRate": 30.3,
				"pickRate": 18.7,
				"sample": 136
			},
			{
				"key": "watchers_gaze",
				"name": "守卫之眼",
				"img": "/events/mili/items/watchers_gaze.webp",
				"carryRate": 28.5,
				"pickRate": 16.9,
				"sample": 123
			},
			{
				"key": "sange_and_yasha",
				"name": "散夜对剑",
				"img": "https://www.dota2.com.cn/items/png/sange_and_yasha_png.png",
				"carryRate": 27.7,
				"pickRate": 16.8,
				"sample": 122
			}
		],
		"build": {
			"difficulty": 19,
			"seconds": 3790,
			"items": [
				{
					"key": "treads_of_ermacor",
					"name": "艾莫克之鞋",
					"img": "/events/mili/items/treads_of_ermacor.webp"
				},
				{
					"key": "dc_spell_prism",
					"name": "法术棱镜",
					"img": "/events/mili/items/dc_spell_prism.png"
				},
				{
					"key": "ultimate_scepter",
					"name": "阿哈利姆神杖",
					"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png"
				},
				{
					"key": "ristuls_devotion",
					"name": "瑞斯图尔的奉献",
					"img": "https://www.dota2.com.cn/items/png/ristuls_devotion_png.png"
				}
			]
		}
	},
	{
		"rank": 25,
		"id": 23,
		"npc": "npc_dota_hero_kunkka",
		"name": "昆卡",
		"img": "https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_kunkka.png",
		"clear": 36.3,
		"matchRate": 19.6,
		"slots": 979,
		"hardWinBuilds": 66,
		"items": [
			{
				"key": "ultimate_scepter",
				"name": "阿哈利姆神杖",
				"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png",
				"carryRate": 57.2,
				"pickRate": 41,
				"sample": 401
			},
			{
				"key": "greater_crit",
				"name": "代达罗斯之殇",
				"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png",
				"carryRate": 45.9,
				"pickRate": 32.6,
				"sample": 319
			},
			{
				"key": "ristuls_devotion",
				"name": "瑞斯图尔的奉献",
				"img": "https://www.dota2.com.cn/items/png/ristuls_devotion_png.png",
				"carryRate": 44.8,
				"pickRate": 30.1,
				"sample": 295
			},
			{
				"key": "octarine_core",
				"name": "玲珑心",
				"img": "https://www.dota2.com.cn/items/png/octarine_core_png.png",
				"carryRate": 36.9,
				"pickRate": 27.8,
				"sample": 272
			},
			{
				"key": "berserkers_sabatons",
				"name": "莫尔迪基安的护足",
				"img": "https://www.dota2.com.cn/items/png/berserkers_sabatons_png.png",
				"carryRate": 34.9,
				"pickRate": 23,
				"sample": 225
			}
		],
		"build": {
			"difficulty": 9,
			"seconds": 3345,
			"items": [
				{
					"key": "dc_penta_edged_sword",
					"name": "五锋长剑",
					"img": "/events/mili/items/dc_penta_edged_sword.webp"
				},
				{
					"key": "berserkers_sabatons",
					"name": "莫尔迪基安的护足",
					"img": "https://www.dota2.com.cn/items/png/berserkers_sabatons_png.png"
				},
				{
					"key": "greater_crit",
					"name": "代达罗斯之殇",
					"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png"
				},
				{
					"key": "satanic",
					"name": "撒旦之邪力",
					"img": "https://www.dota2.com.cn/items/png/satanic_png.png"
				},
				{
					"key": "bfury",
					"name": "狂战斧",
					"img": "https://www.dota2.com.cn/items/png/bfury_png.png"
				}
			]
		}
	},
	{
		"rank": 26,
		"id": 128,
		"npc": "npc_dota_hero_snapfire",
		"name": "电炎绝手",
		"img": "https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_snapfire.png",
		"clear": 36.1,
		"matchRate": 18.8,
		"slots": 939,
		"hardWinBuilds": 120,
		"items": [
			{
				"key": "greater_crit",
				"name": "代达罗斯之殇",
				"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png",
				"carryRate": 85.5,
				"pickRate": 59,
				"sample": 554
			},
			{
				"key": "hydras_breath",
				"name": "怪蛇之息",
				"img": "https://www.dota2.com.cn/items/png/hydras_breath_png.png",
				"carryRate": 57.8,
				"pickRate": 42.3,
				"sample": 397
			},
			{
				"key": "watchers_gaze",
				"name": "守卫之眼",
				"img": "/events/mili/items/watchers_gaze.webp",
				"carryRate": 45.7,
				"pickRate": 26.7,
				"sample": 251
			},
			{
				"key": "satanic",
				"name": "撒旦之邪力",
				"img": "https://www.dota2.com.cn/items/png/satanic_png.png",
				"carryRate": 40.7,
				"pickRate": 28.3,
				"sample": 266
			},
			{
				"key": "dc_ballista",
				"name": "弩炮",
				"img": "/events/mili/items/dc_ballista.webp",
				"carryRate": 31.3,
				"pickRate": 17.8,
				"sample": 167
			}
		],
		"build": {
			"difficulty": 44,
			"seconds": 2799,
			"items": [
				{
					"key": "dc_ballista",
					"name": "弩炮",
					"img": "/events/mili/items/dc_ballista.webp"
				},
				{
					"key": "dc_vindicators_axe",
					"name": "正义之斧",
					"img": "/events/mili/items/dc_vindicators_axe.webp"
				},
				{
					"key": "treads_of_ermacor",
					"name": "艾莫克之鞋",
					"img": "/events/mili/items/treads_of_ermacor.webp"
				},
				{
					"key": "dc_princes_knife",
					"name": "亲王短刀",
					"img": "/events/mili/items/dc_princes_knife.png"
				},
				{
					"key": "greater_crit",
					"name": "代达罗斯之殇",
					"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png"
				},
				{
					"key": "octarine_core",
					"name": "玲珑心",
					"img": "https://www.dota2.com.cn/items/png/octarine_core_png.png"
				}
			]
		}
	},
	{
		"rank": 27,
		"id": 35,
		"npc": "npc_dota_hero_sniper",
		"name": "狙击手",
		"img": "https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_sniper.png",
		"clear": 35.7,
		"matchRate": 30.2,
		"slots": 1509,
		"hardWinBuilds": 115,
		"items": [
			{
				"key": "greater_crit",
				"name": "代达罗斯之殇",
				"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png",
				"carryRate": 75.3,
				"pickRate": 50.7,
				"sample": 765
			},
			{
				"key": "hydras_breath",
				"name": "怪蛇之息",
				"img": "https://www.dota2.com.cn/items/png/hydras_breath_png.png",
				"carryRate": 67.9,
				"pickRate": 48.7,
				"sample": 735
			},
			{
				"key": "mjollnir",
				"name": "雷神之锤",
				"img": "https://www.dota2.com.cn/items/png/mjollnir_png.png",
				"carryRate": 41.2,
				"pickRate": 29.2,
				"sample": 440
			},
			{
				"key": "power_treads",
				"name": "动力鞋",
				"img": "https://www.dota2.com.cn/items/png/power_treads_png.png",
				"carryRate": 35.3,
				"pickRate": 35.4,
				"sample": 534
			},
			{
				"key": "satanic",
				"name": "撒旦之邪力",
				"img": "https://www.dota2.com.cn/items/png/satanic_png.png",
				"carryRate": 31.9,
				"pickRate": 22.3,
				"sample": 336
			}
		],
		"build": {
			"difficulty": 21,
			"seconds": 2691,
			"items": [
				{
					"key": "dc_apex",
					"name": "极",
					"img": "/events/mili/items/dc_apex.webp"
				},
				{
					"key": "watchers_gaze",
					"name": "守卫之眼",
					"img": "/events/mili/items/watchers_gaze.webp"
				},
				{
					"key": "treads_of_ermacor",
					"name": "艾莫克之鞋",
					"img": "/events/mili/items/treads_of_ermacor.webp"
				},
				{
					"key": "hydras_breath",
					"name": "怪蛇之息",
					"img": "https://www.dota2.com.cn/items/png/hydras_breath_png.png"
				},
				{
					"key": "greater_crit",
					"name": "代达罗斯之殇",
					"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png"
				},
				{
					"key": "satanic",
					"name": "撒旦之邪力",
					"img": "https://www.dota2.com.cn/items/png/satanic_png.png"
				}
			]
		}
	},
	{
		"rank": 28,
		"id": 25,
		"npc": "npc_dota_hero_lina",
		"name": "莉娜",
		"img": "https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_lina.png",
		"clear": 35.2,
		"matchRate": 24.2,
		"slots": 1212,
		"hardWinBuilds": 81,
		"items": [
			{
				"key": "greater_crit",
				"name": "代达罗斯之殇",
				"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png",
				"carryRate": 48.7,
				"pickRate": 33.2,
				"sample": 402
			},
			{
				"key": "hydras_breath",
				"name": "怪蛇之息",
				"img": "https://www.dota2.com.cn/items/png/hydras_breath_png.png",
				"carryRate": 41.7,
				"pickRate": 27.6,
				"sample": 335
			},
			{
				"key": "mjollnir",
				"name": "雷神之锤",
				"img": "https://www.dota2.com.cn/items/png/mjollnir_png.png",
				"carryRate": 36.5,
				"pickRate": 23.5,
				"sample": 285
			},
			{
				"key": "ultimate_scepter",
				"name": "阿哈利姆神杖",
				"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png",
				"carryRate": 28.6,
				"pickRate": 19.6,
				"sample": 238
			},
			{
				"key": "power_treads",
				"name": "动力鞋",
				"img": "https://www.dota2.com.cn/items/png/power_treads_png.png",
				"carryRate": 27.9,
				"pickRate": 27.6,
				"sample": 334
			}
		],
		"build": {
			"difficulty": 13,
			"seconds": 3056,
			"items": [
				{
					"key": "dc_ballista",
					"name": "弩炮",
					"img": "/events/mili/items/dc_ballista.webp"
				},
				{
					"key": "greater_crit",
					"name": "代达罗斯之殇",
					"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png"
				},
				{
					"key": "satanic",
					"name": "撒旦之邪力",
					"img": "https://www.dota2.com.cn/items/png/satanic_png.png"
				},
				{
					"key": "specialists_array",
					"name": "行家阵列",
					"img": "https://www.dota2.com.cn/items/png/specialists_array_png.png"
				},
				{
					"key": "power_treads",
					"name": "动力鞋",
					"img": "https://www.dota2.com.cn/items/png/power_treads_png.png"
				},
				{
					"key": "null_talisman",
					"name": "空灵挂件",
					"img": "https://www.dota2.com.cn/items/png/null_talisman_png.png"
				}
			]
		}
	},
	{
		"rank": 29,
		"id": 72,
		"npc": "npc_dota_hero_gyrocopter",
		"name": "矮人直升机",
		"img": "https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_gyrocopter.png",
		"clear": 34.9,
		"matchRate": 20.4,
		"slots": 1022,
		"hardWinBuilds": 65,
		"items": [
			{
				"key": "greater_crit",
				"name": "代达罗斯之殇",
				"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png",
				"carryRate": 61.1,
				"pickRate": 37.9,
				"sample": 387
			},
			{
				"key": "hydras_breath",
				"name": "怪蛇之息",
				"img": "https://www.dota2.com.cn/items/png/hydras_breath_png.png",
				"carryRate": 40.1,
				"pickRate": 26.9,
				"sample": 275
			},
			{
				"key": "satanic",
				"name": "撒旦之邪力",
				"img": "https://www.dota2.com.cn/items/png/satanic_png.png",
				"carryRate": 40.1,
				"pickRate": 25.1,
				"sample": 257
			},
			{
				"key": "ultimate_scepter",
				"name": "阿哈利姆神杖",
				"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png",
				"carryRate": 33.1,
				"pickRate": 20.5,
				"sample": 210
			},
			{
				"key": "power_treads",
				"name": "动力鞋",
				"img": "https://www.dota2.com.cn/items/png/power_treads_png.png",
				"carryRate": 32.5,
				"pickRate": 34.1,
				"sample": 349
			}
		],
		"build": {
			"difficulty": 11,
			"seconds": 2784,
			"items": [
				{
					"key": "watchers_gaze",
					"name": "守卫之眼",
					"img": "/events/mili/items/watchers_gaze.webp"
				},
				{
					"key": "vampire_fangs",
					"name": "吸血鬼獠牙",
					"img": "https://www.dota2.com.cn/items/png/vampire_fangs_png.png"
				},
				{
					"key": "berserkers_sabatons",
					"name": "莫尔迪基安的护足",
					"img": "https://www.dota2.com.cn/items/png/berserkers_sabatons_png.png"
				},
				{
					"key": "octarine_core",
					"name": "玲珑心",
					"img": "https://www.dota2.com.cn/items/png/octarine_core_png.png"
				},
				{
					"key": "kaya_and_sange",
					"name": "散慧对剑",
					"img": "https://www.dota2.com.cn/items/png/kaya_and_sange_png.png"
				},
				{
					"key": "soul_booster",
					"name": "振魂石",
					"img": "https://www.dota2.com.cn/items/png/soul_booster_png.png"
				}
			]
		}
	},
	{
		"rank": 30,
		"id": 74,
		"npc": "npc_dota_hero_invoker",
		"name": "祈求者",
		"img": "https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_invoker.png",
		"clear": 31.3,
		"matchRate": 8.1,
		"slots": 403,
		"hardWinBuilds": 37,
		"items": [
			{
				"key": "octarine_core",
				"name": "玲珑心",
				"img": "https://www.dota2.com.cn/items/png/octarine_core_png.png",
				"carryRate": 62.7,
				"pickRate": 40.4,
				"sample": 163
			},
			{
				"key": "ultimate_scepter",
				"name": "阿哈利姆神杖",
				"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png",
				"carryRate": 50,
				"pickRate": 35,
				"sample": 141
			},
			{
				"key": "dc_trident",
				"name": "三叉戟",
				"img": "/events/mili/items/dc_trident.png",
				"carryRate": 45.2,
				"pickRate": 22.8,
				"sample": 92
			},
			{
				"key": "wind_waker",
				"name": "风之杖",
				"img": "https://www.dota2.com.cn/items/png/wind_waker_png.png",
				"carryRate": 36.5,
				"pickRate": 21.8,
				"sample": 88
			},
			{
				"key": "dc_spell_prism",
				"name": "法术棱镜",
				"img": "/events/mili/items/dc_spell_prism.png",
				"carryRate": 36.5,
				"pickRate": 18.9,
				"sample": 76
			}
		],
		"build": {
			"difficulty": 25,
			"seconds": 4806,
			"items": [
				{
					"key": "dc_ballista",
					"name": "弩炮",
					"img": "/events/mili/items/dc_ballista.webp"
				},
				{
					"key": "ultimate_scepter",
					"name": "阿哈利姆神杖",
					"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png"
				},
				{
					"key": "kaya_and_sange",
					"name": "散慧对剑",
					"img": "https://www.dota2.com.cn/items/png/kaya_and_sange_png.png"
				},
				{
					"key": "orchid",
					"name": "紫怨",
					"img": "https://www.dota2.com.cn/items/png/orchid_png.png"
				}
			]
		}
	},
	{
		"rank": 31,
		"id": 71,
		"npc": "npc_dota_hero_spirit_breaker",
		"name": "裂魂人",
		"img": "https://img.dota2.com.cn/dota2static/herostatic/index/npc_dota_hero_spirit_breaker.png",
		"clear": 31.1,
		"matchRate": 10.3,
		"slots": 517,
		"hardWinBuilds": 26,
		"items": [
			{
				"key": "ultimate_scepter",
				"name": "阿哈利姆神杖",
				"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png",
				"carryRate": 66.5,
				"pickRate": 46.2,
				"sample": 239
			},
			{
				"key": "dc_trident",
				"name": "三叉戟",
				"img": "/events/mili/items/dc_trident.png",
				"carryRate": 47.2,
				"pickRate": 32.1,
				"sample": 166
			},
			{
				"key": "berserkers_sabatons",
				"name": "莫尔迪基安的护足",
				"img": "https://www.dota2.com.cn/items/png/berserkers_sabatons_png.png",
				"carryRate": 46,
				"pickRate": 29.2,
				"sample": 151
			},
			{
				"key": "octarine_core",
				"name": "玲珑心",
				"img": "https://www.dota2.com.cn/items/png/octarine_core_png.png",
				"carryRate": 40.4,
				"pickRate": 26.9,
				"sample": 139
			},
			{
				"key": "ristuls_devotion",
				"name": "瑞斯图尔的奉献",
				"img": "https://www.dota2.com.cn/items/png/ristuls_devotion_png.png",
				"carryRate": 33.5,
				"pickRate": 22.2,
				"sample": 115
			}
		],
		"build": {
			"difficulty": 25,
			"seconds": 4806,
			"items": [
				{
					"key": "dc_trident",
					"name": "三叉戟",
					"img": "/events/mili/items/dc_trident.png"
				},
				{
					"key": "wind_waker",
					"name": "风之杖",
					"img": "https://www.dota2.com.cn/items/png/wind_waker_png.png"
				},
				{
					"key": "berserkers_sabatons",
					"name": "莫尔迪基安的护足",
					"img": "https://www.dota2.com.cn/items/png/berserkers_sabatons_png.png"
				},
				{
					"key": "radiance",
					"name": "辉耀",
					"img": "https://www.dota2.com.cn/items/png/radiance_png.png"
				},
				{
					"key": "ultimate_scepter",
					"name": "阿哈利姆神杖",
					"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png"
				}
			]
		}
	}
];

export function miliTierOf(clearRate: number): MiliTier {
	return MILI_TIERS.find((tier) => clearRate >= tier.min) ?? MILI_TIERS[MILI_TIERS.length - 1]!;
}
