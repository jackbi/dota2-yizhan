/**
 * 迷乱奇境攻略的静态结构化快照（生成文件，勿手改）。
 *
 * 运行 `node --experimental-strip-types scripts/buildMiliGuideData.ts` 重建。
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
	"siteHeroCount": 31,
	"tujianBuilt": "2026-12-17",
	"tujianGameVersion": "7038",
	"antiqueCount": 25,
	"souvenirCount": 186,
	"heroAugmentCount": 569,
	"heroAugmentSampledCount": 553,
	"heroAugmentUnsampledCount": 16,
	"souvenirWithoutUpgradeCount": 3,
	"genericAugmentCount": 5,
	"handbookBuilt": "2026-12-30",
	"handbookGameVersion": "7052",
	"equipmentCount": 183,
	"bossCount": 9,
	"monsterCount": 33,
	"npcCount": 16,
	"cogNodeCount": 64,
	"tipCount": 30
} as const;

export const MILI_ANTIQUES: readonly MiliAntique[] = [
	{
		"key": "item_dc_vermillion_robe",
		"name": "朱红长袍",
		"img": "/events/mili/antiques/dc_vermillion_robe.webp",
		"cost": 9425
	},
	{
		"key": "item_dc_devils_will",
		"name": "魔鬼意志",
		"img": "/events/mili/antiques/dc_devils_will.webp",
		"cost": 8500
	},
	{
		"key": "item_dc_arcanists_armor",
		"name": "秘术师铠甲",
		"img": "/events/mili/antiques/dc_arcanists_armor.webp",
		"cost": 8250
	},
	{
		"key": "item_dc_apex",
		"name": "极",
		"img": "/events/mili/antiques/dc_apex.webp",
		"cost": 7800
	},
	{
		"key": "item_dc_trident",
		"name": "三叉戟",
		"img": "/events/mili/antiques/dc_trident.webp",
		"cost": 7000
	},
	{
		"key": "item_dc_ballista",
		"name": "弩炮",
		"img": "/events/mili/antiques/dc_ballista.webp",
		"cost": 6500
	},
	{
		"key": "item_dc_penta_edged_sword",
		"name": "五锋长剑",
		"img": "/events/mili/antiques/dc_penta_edged_sword.webp",
		"cost": 6500
	},
	{
		"key": "item_necronomicon_4",
		"name": "冥灵书",
		"img": "/events/mili/antiques/necronomicon_4.webp",
		"cost": 6450
	},
	{
		"key": "item_dc_vindicators_axe",
		"name": "正义之斧",
		"img": "/events/mili/antiques/dc_vindicators_axe.webp",
		"cost": 6250
	},
	{
		"key": "item_watchers_gaze",
		"name": "守卫之眼",
		"img": "/events/mili/antiques/watchers_gaze.webp",
		"cost": 5975
	},
	{
		"key": "item_dc_trickster_cloak",
		"name": "欺诈师斗篷",
		"img": "/events/mili/antiques/dc_trickster_cloak.webp",
		"cost": 5925
	},
	{
		"key": "item_slippers_of_the_abyss",
		"name": "深渊便鞋",
		"img": "/events/mili/antiques/slippers_of_the_abyss.webp",
		"cost": 5800
	},
	{
		"key": "item_dc_giants_ring",
		"name": "巨人之戒",
		"img": "/events/mili/antiques/dc_giants_ring.webp",
		"cost": 5700
	},
	{
		"key": "item_dc_telescope",
		"name": "望远镜",
		"img": "/events/mili/antiques/dc_telescope.webp",
		"cost": 5675
	},
	{
		"key": "item_wand_of_the_brine",
		"name": "苍洋魔杖",
		"img": "/events/mili/antiques/wand_of_the_brine.webp",
		"cost": 5500
	},
	{
		"key": "item_dc_elven_tunic",
		"name": "精灵外衣",
		"img": "/events/mili/antiques/dc_elven_tunic.webp",
		"cost": 5500
	},
	{
		"key": "item_treads_of_ermacor",
		"name": "艾莫克之鞋",
		"img": "/events/mili/antiques/treads_of_ermacor.webp",
		"cost": 5400
	},
	{
		"key": "item_dc_spell_prism",
		"name": "法术棱镜",
		"img": "/events/mili/antiques/dc_spell_prism.webp",
		"cost": 5400
	},
	{
		"key": "item_dc_havoc_hammer",
		"name": "浩劫巨锤",
		"img": "/events/mili/antiques/dc_havoc_hammer.webp",
		"cost": 5300
	},
	{
		"key": "item_dc_paladin_sword",
		"name": "骑士剑",
		"img": "/events/mili/antiques/dc_paladin_sword.webp",
		"cost": 4950
	},
	{
		"key": "item_dc_force_boots",
		"name": "原力鞋",
		"img": "/events/mili/antiques/dc_force_boots.webp",
		"cost": 4800
	},
	{
		"key": "item_dc_princes_knife",
		"name": "亲王短刀",
		"img": "/events/mili/antiques/dc_princes_knife.webp",
		"cost": 4700
	},
	{
		"key": "item_dc_timeless_relic",
		"name": "永恒遗物",
		"img": "/events/mili/antiques/dc_timeless_relic.webp",
		"cost": 4650
	},
	{
		"key": "item_dc_khanda",
		"name": "绝刃",
		"img": "/events/mili/antiques/dc_khanda.webp",
		"cost": 4600
	},
	{
		"key": "item_dc_minotaur_horn",
		"name": "恶牛角",
		"img": "/events/mili/antiques/dc_minotaur_horn.webp",
		"cost": 3925
	}
];

export const MILI_SOUVENIRS: readonly MiliSouvenir[] = [
	{
		"key": "item_dark_carnival_relic_spread_shooter",
		"name": "散射铁手",
		"img": "/events/mili/souvenirs/spread_shooter.webp",
		"cost": 4000,
		"effect": "霹雳铁手的攻击还会额外攻击2个敌人。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_spread_shooter_extra_targets",
				"rows": [
					{
						"label": "额外目标数",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		],
		"globalPickRate": 4.5,
		"globalSample": 78,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_deploy_turrets",
		"name": "基恩信标",
		"img": "/events/mili/souvenirs/deploy_turrets.webp",
		"cost": 3600,
		"effect": "每施放3个技能就会有2座炮塔在自身周围降落。降落会对250范围内的敌人造成50点魔法伤害并将其击退。每座炮塔在9秒内每隔1秒发射一枚导弹。导弹会造成40 + 50%自身智力值的魔法伤害，并对200范围内的敌人造成50%的溅射伤害。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_deploy_turrets_turrets",
				"rows": [
					{
						"label": "炮塔数量",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					},
					{
						"label": "炮塔持续时间",
						"tiers": [
							"0",
							"0",
							"5",
							"6"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_deploy_turrets_damage",
				"rows": [
					{
						"label": "导弹伤害",
						"tiers": [
							"0",
							"0",
							"45",
							"60"
						]
					},
					{
						"label": "导弹间隔",
						"tiers": [
							"0",
							"0",
							"12",
							"15"
						]
					}
				]
			}
		],
		"globalPickRate": 4.4,
		"globalSample": 77,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
		"name": "阿格隆的幸运胫骨",
		"img": "/events/mili/souvenirs/aggrons_lucky_tibia.webp",
		"cost": 4400,
		"effect": "技能施法后，有25%的几率刷新该技能。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_aggrons_lucky_tibia_chance",
				"rows": [
					{
						"label": "刷新概率",
						"tiers": [
							"0",
							"0",
							"7%",
							"12%"
						]
					}
				]
			}
		],
		"globalPickRate": 4.2,
		"globalSample": 73,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_side_gunner",
		"name": "侧翼机枪",
		"img": "/events/mili/souvenirs/side_gunner.webp",
		"cost": 5200,
		"effect": "获得1个侧翼机枪，每1.5秒用你的攻击对敌人进行攻击。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_side_gunner_gunners",
				"rows": [
					{
						"label": "侧翼机枪数量",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_side_gunner_fire_rate",
				"rows": [
					{
						"label": "攻击间隔",
						"tiers": [
							"0",
							"0",
							"15",
							"20"
						]
					}
				]
			}
		],
		"globalPickRate": 4.1,
		"globalSample": 71,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_berserkers_blood",
		"name": "虚无之矛",
		"img": "/events/mili/souvenirs/berserkers_blood.webp",
		"cost": 3600,
		"effect": "你不再拥有魔法。你的技能消耗1.5倍魔法消耗的生命。获得等同于4%自身力量值的生命恢复。你的攻击会灼烧敌人，在8秒内每秒造成12点魔法伤害。每次攻击增加一层叠加效果。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_berserkers_blood_burn",
				"rows": [
					{
						"label": "每层叠加灼烧伤害",
						"tiers": [
							"0",
							"0",
							"9",
							"18"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_berserkers_blood_regen",
				"rows": [
					{
						"label": "来自力量的生命恢复",
						"tiers": [
							"0",
							"0",
							"3%",
							"4%"
						]
					}
				]
			}
		],
		"globalPickRate": 3.8,
		"globalSample": 67,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_moon_glaive",
		"name": "银夜战刃",
		"img": "/events/mili/souvenirs/moon_glaive.webp",
		"cost": 4400,
		"effect": "你的攻击会产生战刃，在500距离内的敌人之间弹跳3次，每次弹跳造成的伤害降低50%。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_moon_glaive_bounces",
				"rows": [
					{
						"label": "弹跳次数",
						"tiers": [
							"0",
							"0",
							"2",
							"3"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_moon_glaive_falloff",
				"rows": [
					{
						"label": "每次弹跳伤害损失",
						"tiers": [
							"0",
							"0",
							"8%",
							"10%"
						]
					},
					{
						"label": "弹跳范围",
						"tiers": [
							"0",
							"0",
							"75",
							"100"
						]
					}
				]
			}
		],
		"globalPickRate": 3.7,
		"globalSample": 65,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_shopkeepers_favor",
		"name": "神秘商人的恩惠",
		"img": "/events/mili/souvenirs/shopkeepers_favor.webp",
		"cost": 3600,
		"effect": "每关的前2次商店重选是免费的，不会提高重选价格。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_shopkeepers_favor_rerolls",
				"rows": [
					{
						"label": "免费重选次数",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		],
		"globalPickRate": 3.5,
		"globalSample": 61,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_gatling_core",
		"name": "加特林核心",
		"img": "/events/mili/souvenirs/gatling_core.webp",
		"cost": 4400,
		"effect": "每次攻击时获得一层20攻击速度（最高为10层）。移动会移除所有层数。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_gatling_core_attack_speed",
				"rows": [
					{
						"label": "每层叠加攻速加成",
						"tiers": [
							"0",
							"0",
							"15",
							"20"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_gatling_core_stacks",
				"rows": [
					{
						"label": "最大叠加层数",
						"tiers": [
							"0",
							"0",
							"7",
							"10"
						]
					}
				]
			}
		],
		"globalPickRate": 3.4,
		"globalSample": 60,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_goblins_greed",
		"name": "拉泽尔的迈达斯补剂",
		"img": "/events/mili/souvenirs/goblins_greed.webp",
		"cost": 3600,
		"effect": "击杀单位会掉落金袋，可获得2-5金钱。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_goblins_greed_gold",
				"rows": [
					{
						"label": "最低金钱",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					},
					{
						"label": "最高金钱",
						"tiers": [
							"0",
							"0",
							"3",
							"3"
						]
					}
				]
			}
		],
		"globalPickRate": 3.4,
		"globalSample": 60,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_colosseum",
		"name": "大角斗场",
		"img": "/events/mili/souvenirs/colosseum.webp",
		"cost": 4000,
		"effect": "热血竞技场会升起2道同心圆墙。每道墙都有各自的长矛，而单位所处的每一道墙内获得的加成都会叠加。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_colosseum_ring_count",
				"rows": [
					{
						"label": "额外竞技场持续时间",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		],
		"globalPickRate": 3.3,
		"globalSample": 57,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_nishai_totem",
		"name": "尼西埃图腾",
		"img": "/events/mili/souvenirs/nishai_totem.webp",
		"cost": 4400,
		"effect": "施放技能会眩晕350范围内的敌人1.1秒，并造成90点伤害。被你的技能击杀的敌人会被击飞，对其穿过的敌人造成100 + 50%自身力量值的魔法伤害，并将其眩晕1.1秒。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_nishai_totem_stun_damage",
				"rows": [
					{
						"label": "眩晕时间",
						"tiers": [
							"0",
							"0",
							"0.2",
							"0.3"
						]
					},
					{
						"label": "眩晕伤害",
						"tiers": [
							"0",
							"0",
							"70",
							"90"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_nishai_totem_launch_damage",
				"rows": [
					{
						"label": "击飞伤害",
						"tiers": [
							"0",
							"0",
							"75",
							"100"
						]
					},
					{
						"label": "击飞力量伤害",
						"tiers": [
							"0",
							"0",
							"25%",
							"50%"
						]
					}
				]
			}
		],
		"globalPickRate": 3.3,
		"globalSample": 57,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_eldwurms_heart",
		"name": "斯莱瑞克之心",
		"img": "/events/mili/souvenirs/eldwurms_heart.webp",
		"cost": 4400,
		"effect": "击杀20个敌人后变身为远程攻击的龙，持续15秒。变为巨龙时获得35移动速度，300攻击距离和150技能施法距离。另外你的攻击会对275范围内的敌人造成35%溅射伤害。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_eldwurms_heart_duration",
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"0",
							"0",
							"2",
							"3"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_eldwurms_heart_splash",
				"rows": [
					{
						"label": "溅射范围",
						"tiers": [
							"0",
							"0",
							"50",
							"75"
						]
					},
					{
						"label": "溅射伤害",
						"tiers": [
							"0",
							"0",
							"25%",
							"35%"
						]
					}
				]
			}
		],
		"globalPickRate": 3.3,
		"globalSample": 57,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_gorgons_gem",
		"name": "蛇发女妖宝石",
		"img": "/events/mili/souvenirs/gorgons_gem.webp",
		"cost": 4400,
		"effect": "你的100%基础力量会转化为智力。魔法变为全伤害护盾。技能会恢复相当于其所造成伤害的15%的魔法。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_gorgons_gem_mana_leech",
				"rows": [
					{
						"label": "魔法吸取",
						"tiers": [
							"0",
							"0",
							"10%",
							"15%"
						]
					}
				]
			}
		],
		"globalPickRate": 3.2,
		"globalSample": 56,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_tag_team",
		"name": "钴蓝雪球",
		"img": "/events/mili/souvenirs/tag_team.webp",
		"cost": 3600,
		"effect": "350范围内的敌人被减速10%，失去40攻击速度并且承受的物理伤害增加10%。你的攻击有20%几率触发海象神拳，造成250%致命一击，还有5%几率触发海象飞踢，造成150%致命一击。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_tag_team_slow",
				"rows": [
					{
						"label": "移动速度减缓",
						"tiers": [
							"0",
							"0",
							"10%",
							"20%"
						]
					},
					{
						"label": "海象飞踢暴击伤害",
						"tiers": [
							"0",
							"0",
							"50%",
							"100%"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_tag_team_damage",
				"rows": [
					{
						"label": "承受物理伤害",
						"tiers": [
							"0",
							"0",
							"10%",
							"20%"
						]
					},
					{
						"label": "攻击速度减少",
						"tiers": [
							"0",
							"0",
							"30",
							"60"
						]
					}
				]
			}
		],
		"globalPickRate": 3.1,
		"globalSample": 54,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_raging_rotor",
		"name": "狂暴旋翼",
		"img": "/events/mili/souvenirs/raging_rotor.webp",
		"cost": 4000,
		"effect": "反击螺旋可以主动激活，消耗60点魔法。2秒内激活技能5次会使斧王进入癫狂状态，他会起飞，并且每0.25秒自动释放一次反击螺旋，持续3秒。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_raging_rotor_frenzy_duration",
				"rows": [
					{
						"label": "癫狂持续时间",
						"tiers": [
							"0",
							"0",
							"1",
							"1.5"
						]
					}
				]
			}
		],
		"globalPickRate": 3.1,
		"globalSample": 54,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_jaw_of_the_vile",
		"name": "邪恶之颚",
		"img": "/events/mili/souvenirs/jaw_of_the_vile.webp",
		"cost": 3600,
		"effect": "给予18%吸血。每击杀10个小兵，永久获得1点最大生命值，每击杀一名队长，永久获得10点最大生命值。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_jaw_of_the_vile_lifesteal",
				"rows": [
					{
						"label": "吸血",
						"tiers": [
							"0",
							"0",
							"7%",
							"9%"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_jaw_of_the_vile_health",
				"rows": [
					{
						"label": "每个队长最大生命值",
						"tiers": [
							"0",
							"0",
							"4",
							"5"
						]
					},
					{
						"label": "击杀小兵获得生命上限",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		],
		"globalPickRate": 3,
		"globalSample": 53,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_kazurai_katana",
		"name": "陆行太刀",
		"img": "/events/mili/souvenirs/kazurai_katana.webp",
		"cost": 3600,
		"effect": "攻击会对敌人施加可叠加的流血效果，每秒造成相当于原攻击伤害4%的物理伤害，持续7秒。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_kazurai_katana_bleed",
				"rows": [
					{
						"label": "流血每秒伤害",
						"tiers": [
							"0",
							"0",
							"3%",
							"4%"
						]
					}
				]
			}
		],
		"globalPickRate": 2.9,
		"globalSample": 50,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_clasureme_cloak",
		"name": "超维视界披风",
		"img": "/events/mili/souvenirs/clasureme_cloak.webp",
		"cost": 3600,
		"effect": "受到伤害时拥有20%几率获得相位移动，无敌状态和1000移动速度，持续1.5秒，每5秒触发一次。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_clasureme_cloak_chance",
				"rows": [
					{
						"label": "触发几率",
						"tiers": [
							"0",
							"0",
							"5%",
							"10%"
						]
					},
					{
						"label": "持续时间",
						"tiers": [
							"0",
							"0",
							"0.25",
							"0.5"
						]
					},
					{
						"label": "移动速度",
						"tiers": [
							"0",
							"0",
							"300",
							"400"
						]
					}
				]
			}
		],
		"globalPickRate": 2.7,
		"globalSample": 47,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_seed_repeater",
		"name": "种子连发器",
		"img": "/events/mili/souvenirs/seed_repeater.webp",
		"cost": 4000,
		"effect": "你的攻击拥有24%几率向目标发射爆栗出击。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_seed_repeater_chance",
				"rows": [
					{
						"label": "爆栗出击几率",
						"tiers": [
							"0",
							"0",
							"9%",
							"12%"
						]
					}
				]
			}
		],
		"globalPickRate": 2.7,
		"globalSample": 47,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_lightning_hands",
		"name": "奥林匹斯护手",
		"img": "/events/mili/souvenirs/lightning_hands.webp",
		"cost": 3600,
		"effect": "你的攻击有50%几率会释放一道弧形闪电，造成10点加上50%智力值的魔法伤害，并在450范围内的最多6个敌人之间跳跃。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_lightning_hands_damage",
				"rows": [
					{
						"label": "基础伤害",
						"tiers": [
							"0",
							"0",
							"10",
							"20"
						]
					},
					{
						"label": "智力转为伤害",
						"tiers": [
							"0",
							"0",
							"25%",
							"50%"
						]
					},
					{
						"label": "触发几率",
						"tiers": [
							"0",
							"0",
							"5%",
							"10%"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_lightning_hands_jumps",
				"rows": [
					{
						"label": "弹跳次数",
						"tiers": [
							"0",
							"0",
							"2",
							"4"
						]
					},
					{
						"label": "弹跳范围",
						"tiers": [
							"0",
							"0",
							"50",
							"75"
						]
					}
				]
			}
		],
		"globalPickRate": 2.6,
		"globalSample": 46,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_frostbite_skull",
		"name": "霜燃颅骨",
		"img": "/events/mili/souvenirs/frostbite_skull.webp",
		"cost": 3600,
		"effect": "对敌人造成魔法伤害或纯粹伤害时，会施加一层冻伤效果，持续4秒。该减益效果会造成10点基础伤害，每层还会减速3%，并且每秒额外造成相当于自身10%智力的魔法伤害。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_frostbite_skull_slow",
				"rows": [
					{
						"label": "每层叠加移速减缓",
						"tiers": [
							"0",
							"0",
							"2%",
							"3%"
						]
					},
					{
						"label": "叠加效果持续时间",
						"tiers": [
							"0",
							"0",
							"1.5",
							"2"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_frostbite_skull_damage",
				"rows": [
					{
						"label": "每秒伤害",
						"tiers": [
							"0",
							"0",
							"7",
							"10"
						]
					},
					{
						"label": "智力转为伤害",
						"tiers": [
							"0",
							"0",
							"2.5%",
							"5%"
						]
					}
				]
			}
		],
		"globalPickRate": 2.6,
		"globalSample": 46,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_arcane_bolt",
		"name": "天裔之杖",
		"img": "/events/mili/souvenirs/arcane_bolt.webp",
		"cost": 3600,
		"effect": "每1.2秒，对1200范围内的一个最近的敌人发射一个奥法鹰隼。鹰隼造成25 + 150%自身智力值的魔法伤害。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_arcane_bolt_damage",
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"0",
							"0",
							"20",
							"25"
						]
					},
					{
						"label": "智力转为伤害",
						"tiers": [
							"0",
							"0",
							"10%",
							"15%"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_arcane_bolt_cooldown",
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"0",
							"0",
							"14",
							"20"
						]
					}
				]
			}
		],
		"globalPickRate": 2.5,
		"globalSample": 44,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_dancing_dragon",
		"name": "龙翼",
		"img": "/events/mili/souvenirs/dancing_dragon.webp",
		"cost": 4000,
		"effect": "龙破斩获得100施法距离。龙破斩每行进250距离，就会召唤一个50%范围和伤害的光击阵。龙破斩设为多样施法（右键点击技能栏图标）时，莉娜会乘着龙破斩前往目标位置，期间处于无敌状态并脱离世界，直到抵达为止。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_dancing_dragon_cast_range",
				"rows": [
					{
						"label": "施法距离加成",
						"tiers": [
							"0",
							"0",
							"250",
							"500"
						]
					},
					{
						"label": "光击阵威力",
						"tiers": [
							"0",
							"0",
							"10%",
							"20%"
						]
					}
				]
			}
		],
		"globalPickRate": 2.5,
		"globalSample": 43,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_veil_of_avernus",
		"name": "魔霭面纱",
		"img": "/events/mili/souvenirs/veil_of_avernus.webp",
		"cost": 3600,
		"effect": "自身最大生命值的20%转为全伤害护盾。每22秒获得一个强驱散效果和一个新护盾。护盾被完全耗尽或替换后会引爆，对675范围内敌人造成等同于80%护盾最大数值的伤害。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_veil_of_avernus_barrier",
				"rows": [
					{
						"label": "最大生命值护盾",
						"tiers": [
							"0",
							"0",
							"15%",
							"20%"
						]
					},
					{
						"label": "冷却时间降低",
						"tiers": [
							"0",
							"0",
							"14",
							"20"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_veil_of_avernus_explosion",
				"rows": [
					{
						"label": "护盾转为伤害",
						"tiers": [
							"0",
							"0",
							"30%",
							"40%"
						]
					},
					{
						"label": "爆炸范围",
						"tiers": [
							"0",
							"0",
							"100",
							"150"
						]
					}
				]
			}
		],
		"globalPickRate": 2.4,
		"globalSample": 42,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_caustic_finale",
		"name": "王之钳",
		"img": "/events/mili/souvenirs/caustic_finale.webp",
		"cost": 3600,
		"effect": "对敌人施加减益效果时，会向其注入毒液，持续6秒。中毒的敌人死亡时会爆炸，对400范围内的敌人造成50 + 20%自身属性总和的魔法伤害。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_caustic_finale_damage",
				"rows": [
					{
						"label": "属性总和转为伤害",
						"tiers": [
							"0",
							"0",
							"5%",
							"10%"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_caustic_finale_radius",
				"rows": [
					{
						"label": "爆炸范围",
						"tiers": [
							"0",
							"0",
							"100",
							"150"
						]
					}
				]
			}
		],
		"globalPickRate": 2.3,
		"globalSample": 40,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_supernova",
		"name": "凤凰余烬",
		"img": "/events/mili/souvenirs/supernova.webp",
		"cost": 5200,
		"effect": "阵亡时，化为一颗燃烧的恒星，每秒对附近的敌人造成40 + 100%自身力量值的魔法伤害。6秒后，恒星会爆炸，使附近的敌人眩晕1.5秒，并使你以满生命和魔法，还有已刷新的技能复活。恒星拥有10格生命。每回合只能触发一次。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_supernova_burn",
				"rows": [
					{
						"label": "每秒烧灼伤害",
						"tiers": [
							"0",
							"0",
							"25",
							"50"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_supernova_egg",
				"rows": [
					{
						"label": "眩晕时间",
						"tiers": [
							"0",
							"0",
							"1",
							"1.5"
						]
					},
					{
						"label": "生命格数",
						"tiers": [
							"0",
							"0",
							"4",
							"6"
						]
					}
				]
			}
		],
		"globalPickRate": 2.2,
		"globalSample": 38,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_captains_wheel",
		"name": "船长舵轮",
		"img": "/events/mili/souvenirs/captains_wheel.webp",
		"cost": 4000,
		"effect": "幽灵船可在1级时学习，且最高等级+1。幽灵船撞毁后，每隔0.25秒在撞毁地点300范围内的随机位置爆发洪流，持续3秒。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_captains_wheel_duration",
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		],
		"globalPickRate": 2.1,
		"globalSample": 37,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_blade_dance",
		"name": "尤涅若的太刀",
		"img": "/events/mili/souvenirs/blade_dance.webp",
		"cost": 3600,
		"effect": "你的攻击有15%的几率造成致命一击。致命一击造成100% + 1% * 敏捷值的伤害。你的下一次攻击会触发迅风斩，持续2秒，提供50攻击速度。迅风斩期间的每次攻击都会造成致命一击。结束后0.3秒内无敌。冷却时间：15秒",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_blade_dance_chance",
				"rows": [
					{
						"label": "致命一击概率",
						"tiers": [
							"0",
							"0",
							"4%",
							"5%"
						]
					},
					{
						"label": "致命一击伤害的敏捷系数",
						"tiers": [
							"0",
							"0",
							"0.4%",
							"0.5%"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_blade_dance_swiftslash",
				"rows": [
					{
						"label": "迅风斩攻击速度",
						"tiers": [
							"0",
							"0",
							"25",
							"35"
						]
					},
					{
						"label": "冷却时间降低",
						"tiers": [
							"0",
							"0",
							"14",
							"20"
						]
					}
				]
			}
		],
		"globalPickRate": 2.1,
		"globalSample": 36,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_blastfire_wraith",
		"name": "爆火幽魂",
		"img": "/events/mili/souvenirs/blastfire_wraith.webp",
		"cost": 4000,
		"effect": "闪光幽魂变为被动技能。每攻击3次就会向距离你的目标最近的敌人发射一个造成100%伤害的闪光幽魂。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_blastfire_wraith_num_attacks",
				"rows": [
					{
						"label": "闪光幽魂伤害",
						"tiers": [
							"0",
							"25%",
							"50%",
							"75%"
						]
					}
				]
			}
		],
		"globalPickRate": 2,
		"globalSample": 35,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_curiosity",
		"name": "大魔导师法杖",
		"img": "/events/mili/souvenirs/curiosity.webp",
		"cost": 3600,
		"effect": "每当你或800范围内一个友方单位施放技能，都会获得1层奇心，持续10秒。使用技能击杀队长会获得1层永久奇心。每层奇心提供1点基础攻击力，0.5%增益和减益持续时间和2作用范围加成。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_curiosity_amp",
				"rows": [
					{
						"label": "每层奇心增益/减益持续时间",
						"tiers": [
							"0",
							"0",
							"0.4%",
							"0.5%"
						]
					},
					{
						"label": "每层奇心作用范围加成",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_curiosity_gain",
				"rows": [
					{
						"label": "每次施法奇心",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					},
					{
						"label": "每次击杀队长永久奇心",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			}
		],
		"globalPickRate": 2,
		"globalSample": 35,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_wingmans_badge",
		"name": "僚机徽章",
		"img": "/events/mili/souvenirs/wingmans_badge.webp",
		"cost": 4000,
		"effect": "召唤飞弹可在1级时学习，且最高等级+1。每次召唤飞弹的攻击都会召唤2架僚机飞越战场，用火箭弹幕打击范围内的每个敌人。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_wingmans_badge_count",
				"rows": [
					{
						"label": "僚机数量",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		],
		"globalPickRate": 2,
		"globalSample": 35,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_training_scope",
		"name": "训练瞄准镜",
		"img": "/events/mili/souvenirs/training_scope.webp",
		"cost": 4000,
		"effect": "暗杀可在1级时学习，且最高等级+1。暗杀会穿透目标身后的锥形区域，对区域内的所有单位造成60%的伤害。暗杀每击杀一个队长，狙击手就会永久+3敏捷、+30点暗杀伤害，并减少5%暗杀施法前摇，最高为50%。每个关卡最多计入5次队长击杀。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_training_scope_captain_agility_gain",
				"rows": [
					{
						"label": "每个队长阵亡获得敏捷",
						"tiers": [
							"0",
							"0",
							"2",
							"3"
						]
					},
					{
						"label": "锥形伤害",
						"tiers": [
							"0",
							"0",
							"25%",
							"33%"
						]
					},
					{
						"label": "每个队长阵亡额外暗杀伤害",
						"tiers": [
							"0",
							"0",
							"20",
							"30"
						]
					},
					{
						"label": "每次击杀队长减少施法前摇",
						"tiers": [
							"0",
							"0",
							"2.5%",
							"5%"
						]
					}
				]
			}
		],
		"globalPickRate": 2,
		"globalSample": 35,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_pyrebrand",
		"name": "焚火烙印",
		"img": "/events/mili/souvenirs/pyrebrand.webp",
		"cost": 4000,
		"effect": "强攻会提供1%最大生命值恢复，灼烧600距离内的敌人，每秒造成相当于增益下单位100%总生命恢复的魔法伤害。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_pyrebrand_damage",
				"rows": [
					{
						"label": "恢复转为伤害",
						"tiers": [
							"0",
							"0",
							"50%",
							"100%"
						]
					},
					{
						"label": "最大生命值恢复",
						"tiers": [
							"0",
							"0",
							"0.5%",
							"1%"
						]
					}
				]
			}
		],
		"globalPickRate": 1.9,
		"globalSample": 34,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_dark_rift_scythe",
		"name": "艾兹尤格镰刀",
		"img": "/events/mili/souvenirs/dark_rift_scythe.webp",
		"cost": 4400,
		"effect": "击杀敌人会给予分裂效果，每次击杀使分裂距离延展35，（击杀队长则延展4倍）。每次延展持续8秒。近战攻击会分裂，造成40%的伤害。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_dark_rift_scythe_growth",
				"rows": [
					{
						"label": "每次击杀分裂延展",
						"tiers": [
							"0",
							"0",
							"25",
							"35"
						]
					},
					{
						"label": "持续时间",
						"tiers": [
							"0",
							"0",
							"4",
							"5"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_dark_rift_scythe_cleave",
				"rows": [
					{
						"label": "分裂伤害",
						"tiers": [
							"0",
							"0",
							"30%",
							"40%"
						]
					}
				]
			}
		],
		"globalPickRate": 1.9,
		"globalSample": 33,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_counter_helix",
		"name": "斧王",
		"img": "/events/mili/souvenirs/counter_helix.webp",
		"cost": 3600,
		"effect": "每发动或受到5次攻击，会旋转并对275范围内的敌人造成50%攻击伤害的纯粹伤害。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_counter_helix_damage",
				"rows": [
					{
						"label": "螺旋伤害",
						"tiers": [
							"0",
							"0",
							"40%",
							"50%"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_counter_helix_radius",
				"rows": [
					{
						"label": "螺旋范围",
						"tiers": [
							"0",
							"0",
							"50",
							"75"
						]
					}
				]
			}
		],
		"globalPickRate": 1.8,
		"globalSample": 32,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_old_pebble",
		"name": "老石头",
		"img": "/events/mili/souvenirs/old_pebble.webp",
		"cost": 4400,
		"effect": "获得后以及每次完成战斗关卡时都会长大7%，永久获得1点护甲，20点基础攻击力和4移动速度，但损失5%攻击速度。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_old_pebble_defense",
				"rows": [
					{
						"label": "每次长大护甲",
						"tiers": [
							"0",
							"0",
							"0.75",
							"1"
						]
					},
					{
						"label": "每次长大移动速度",
						"tiers": [
							"0",
							"0",
							"3",
							"4"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_old_pebble_damage",
				"rows": [
					{
						"label": "每次长大基础攻击力",
						"tiers": [
							"0",
							"0",
							"15",
							"20"
						]
					}
				]
			}
		],
		"globalPickRate": 1.8,
		"globalSample": 32,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_shadow_wave",
		"name": "暗影牧师的祭披",
		"img": "/events/mili/souvenirs/shadow_wave.webp",
		"cost": 3600,
		"effect": "你或700范围内的一个友军单次受到超过200点伤害时，会向其释放一道暗影波，最多弹跳5次。被击中的友军会治疗125点生命，被击中的敌人会受到125点物理伤害。被击中的友军会获得4点护甲，被击中的敌人会失去4点护甲，持续5秒。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_shadow_wave_damage",
				"rows": [
					{
						"label": "治疗/伤害",
						"tiers": [
							"0",
							"0",
							"100",
							"125"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_shadow_wave_armor",
				"rows": [
					{
						"label": "护甲改变",
						"tiers": [
							"0",
							"0",
							"2",
							"3"
						]
					},
					{
						"label": "最大目标数",
						"tiers": [
							"0",
							"0",
							"2",
							"3"
						]
					}
				]
			}
		],
		"globalPickRate": 1.7,
		"globalSample": 30,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_dimensional_blade",
		"name": "跨维度之刃",
		"img": "/events/mili/souvenirs/dimensional_blade.webp",
		"cost": 4000,
		"effect": "太虚之径可在1级时学习，且最高等级+1。施放太虚之径后，虚无之灵接下来的3次攻击会在他前方700距离内分裂。分裂范围的每个敌人会被太虚之径打击并标记。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_dimensional_blade_cleave_size",
				"rows": [
					{
						"label": "分裂距离",
						"tiers": [
							"0",
							"0",
							"200",
							"300"
						]
					},
					{
						"label": "分裂末端宽度",
						"tiers": [
							"0",
							"0",
							"100",
							"150"
						]
					},
					{
						"label": "分裂攻击次数",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		],
		"globalPickRate": 1.7,
		"globalSample": 30,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_drum_magazine",
		"name": "弹鼓",
		"img": "/events/mili/souvenirs/drum_magazine.webp",
		"cost": 4000,
		"effect": "开启瞄准后，狙击手发动的每次攻击都会在剩余持续时间内获得一个可叠加的+50攻击速度。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_drum_magazine_attack_speed",
				"rows": [
					{
						"label": "每次攻击攻击速度",
						"tiers": [
							"0",
							"0",
							"20",
							"30"
						]
					}
				]
			}
		],
		"globalPickRate": 1.7,
		"globalSample": 29,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_commanders_warhorn",
		"name": "指挥官战号",
		"img": "/events/mili/souvenirs/commanders_warhorn.webp",
		"cost": 4000,
		"effect": "格斗士集结！可在1级时学习，且最高等级+1。格斗士集结会召唤3名无敌的石堂城步兵，在持续时间内与竞技场内的敌人战斗。每个步兵的基础攻击力为20 + 3 * 军团指挥官每次施放格斗士集结的最高永久攻击力 + 军团指挥官从格斗士集结获得的全部永久额外攻击力。步兵达成的击杀会使竞技场内所有友军获得格斗士集结的奖励。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_commanders_warhorn_troopers",
				"rows": [
					{
						"label": "步兵数量",
						"tiers": [
							"0",
							"0",
							"2",
							"3"
						]
					}
				]
			}
		],
		"globalPickRate": 1.7,
		"globalSample": 29,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_tailwind",
		"name": "扎茹吉娜披风",
		"img": "/events/mili/souvenirs/tailwind.webp",
		"cost": 3600,
		"effect": "每次攻击给予一层叠加效果，每层提供6%移动速度和3%闪避，持续6秒。移动速度没有上限。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_tailwind_speed",
				"rows": [
					{
						"label": "每层叠加移动速度",
						"tiers": [
							"0",
							"0",
							"5%",
							"6%"
						]
					},
					{
						"label": "每层叠加闪避",
						"tiers": [
							"0",
							"0",
							"1%",
							"1.5%"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_tailwind_duration",
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"0",
							"0",
							"2",
							"3"
						]
					}
				]
			}
		],
		"globalPickRate": 1.6,
		"globalSample": 28,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_fatal_bonds",
		"name": "秘湮地狱锁链",
		"img": "/events/mili/souvenirs/fatal_bonds.webp",
		"cost": 3600,
		"effect": "对敌人施加减益效果时，会使其产生持续8秒的致命连接。对任意致命连接下的敌人造成伤害时，其他所有被你致命连接的敌人会受到该伤害的15%。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_fatal_bonds_share",
				"rows": [
					{
						"label": "共享伤害",
						"tiers": [
							"0",
							"0",
							"11%",
							"15%"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_fatal_bonds_duration",
				"rows": [
					{
						"label": "连接持续时间",
						"tiers": [
							"0",
							"0",
							"2",
							"3"
						]
					}
				]
			}
		],
		"globalPickRate": 1.5,
		"globalSample": 27,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_death_ward",
		"name": "巫毒法杖",
		"img": "/events/mili/souvenirs/death_ward.webp",
		"cost": 4000,
		"effect": "施放终极技能会在所在位置召唤一个死亡守卫，持续7秒。守卫攻击附近敌人，造成75点纯粹伤害，而且攻击会在575范围内的敌人之间弹跳6次。冷却时间：20",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_death_ward_damage",
				"rows": [
					{
						"label": "每次攻击伤害",
						"tiers": [
							"0",
							"0",
							"50",
							"75"
						]
					},
					{
						"label": "最大弹跳次数",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_death_ward_duration",
				"rows": [
					{
						"label": "守卫持续时间",
						"tiers": [
							"0",
							"0",
							"2",
							"3"
						]
					}
				]
			}
		],
		"globalPickRate": 1.5,
		"globalSample": 27,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_proximity_mine",
		"name": "爆炸靴",
		"img": "/events/mili/souvenirs/proximity_mine.webp",
		"cost": 3600,
		"effect": "你每行走1000距离就会布置一枚感应地雷。地雷在1秒后进入待命状态，并在敌人进入175范围内后爆炸，对300范围内的敌人造成200点魔法伤害。被击中的敌人会获得可叠加的减益效果，使其魔法抗性降低10%，持续5秒。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_proximity_mine_damage",
				"rows": [
					{
						"label": "地雷伤害",
						"tiers": [
							"0",
							"0",
							"150",
							"200"
						]
					},
					{
						"label": "魔法抗性降低",
						"tiers": [
							"0",
							"0",
							"7%",
							"10%"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_proximity_mine_frequency",
				"rows": [
					{
						"label": "每颗地雷距离",
						"tiers": [
							"0",
							"0",
							"20",
							"40"
						]
					}
				]
			}
		],
		"globalPickRate": 1.5,
		"globalSample": 26,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_tempest_wraps",
		"name": "风暴束衣",
		"img": "/events/mili/souvenirs/tempest_wraps.webp",
		"cost": 4000,
		"effect": "怒拳破可在1级时学习，且最高等级+1。每当玛西完成一次狂怒连技，她会获得500移动速度，持续2.5秒。该速度无视移动速度上限。每个击中敌人的怒拳破脉冲会使玛西非大招的剩余冷却时间减少2秒。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_tempest_wraps_cooldown_reduction",
				"rows": [
					{
						"label": "脉冲冷却时间减少",
						"tiers": [
							"0",
							"0",
							"0.5",
							"0.75"
						]
					}
				]
			}
		],
		"globalPickRate": 1.5,
		"globalSample": 26,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_whirling_death",
		"name": "瑞兹拉克的电锯",
		"img": "/events/mili/souvenirs/whirling_death.webp",
		"cost": 3600,
		"effect": "施放技能会在周围旋转出极为锋利的刃片，对325范围内敌人造成100 + 10*自身护甲值的纯粹伤害，并砍倒树木，每棵砍倒的树木为16点额外伤害。被攻击会获得10秒的活性护甲叠加效果，最高为10层。每层叠加提供1点护甲和0.5点/秒生命恢复。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_whirling_death_damage",
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"0",
							"0",
							"75",
							"150"
						]
					},
					{
						"label": "每棵树提供额外伤害",
						"tiers": [
							"0",
							"0",
							"8",
							"12"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_whirling_death_attributes",
				"rows": [
					{
						"label": "每层叠加护甲",
						"tiers": [
							"0",
							"0",
							"0.5",
							"1"
						]
					},
					{
						"label": "每层生命恢复",
						"tiers": [
							"0",
							"0",
							"0.5",
							"1"
						]
					}
				]
			}
		],
		"globalPickRate": 1.5,
		"globalSample": 26,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_stonehall_gauntlet",
		"name": "石堂城护手",
		"img": "/events/mili/souvenirs/stonehall_gauntlet.webp",
		"cost": 4000,
		"effect": "你的攻击有25%的几率触发勇气之霎，不会重置其计数。友方英雄的攻击有一半的几率触发属于他们自己的勇气之霎反击。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_stonehall_gauntlet_chance",
				"rows": [
					{
						"label": "几率",
						"tiers": [
							"0",
							"0",
							"9%",
							"12%"
						]
					}
				]
			}
		],
		"globalPickRate": 1.5,
		"globalSample": 26,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_bronze_legion_emblem",
		"name": "古铜军团徽章",
		"img": "/events/mili/souvenirs/bronze_legion_emblem.webp",
		"cost": 4000,
		"effect": "当敌人处于压倒性优势的作用范围内，每3秒都会有25%大小的压倒性优势打击范围内一个随机敌人。提供25%的攻击速度和魔晶护盾。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_bronze_legion_emblem_strikes",
				"rows": [
					{
						"label": "优势效果",
						"tiers": [
							"0",
							"0",
							"10%",
							"15%"
						]
					},
					{
						"label": "冷却时间降低",
						"tiers": [
							"0",
							"0",
							"10",
							"20"
						]
					}
				]
			}
		],
		"globalPickRate": 1.4,
		"globalSample": 25,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_strygwyrs_tooth",
		"name": "史德利古尔之牙",
		"img": "/events/mili/souvenirs/strygwyrs_tooth.webp",
		"cost": 3600,
		"effect": "击杀单位时治疗1%最大生命值。施放你的第一个技能会在目标处画出一个600范围的血祭。2.6秒后，对其中的敌人造成150 + 10%自身当前生命值的纯粹伤害。冷却时间：10秒",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_strygwyrs_tooth_heal",
				"rows": [
					{
						"label": "击杀时最大生命值治疗",
						"tiers": [
							"0",
							"0",
							"1%",
							"1.25%"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_strygwyrs_tooth_blood_rite",
				"rows": [
					{
						"label": "血祭伤害",
						"tiers": [
							"0",
							"0",
							"90",
							"125"
						]
					},
					{
						"label": "冷却时间降低",
						"tiers": [
							"0",
							"0",
							"18",
							"25"
						]
					}
				]
			}
		],
		"globalPickRate": 1.4,
		"globalSample": 25,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_spectral_prowlers",
		"name": "幽影潜行者",
		"img": "/events/mili/souvenirs/spectral_prowlers.webp",
		"cost": 3600,
		"effect": "永久获得相位状态，并获得20%移动速度。移动时会留下持续1秒的幽灵轨迹。轨迹上的友军会进入相位状态，并获得相同的移动速度。轨迹上的敌人每秒受到20 + 50%自身敏捷的纯粹伤害。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_spectral_prowlers_speed",
				"rows": [
					{
						"label": "移动速度加成",
						"tiers": [
							"0",
							"0",
							"10%",
							"12%"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_spectral_prowlers_damage",
				"rows": [
					{
						"label": "每秒伤害",
						"tiers": [
							"0",
							"0",
							"16",
							"20"
						]
					},
					{
						"label": "敏捷伤害系数",
						"tiers": [
							"0",
							"0",
							"10%",
							"15%"
						]
					}
				]
			}
		],
		"globalPickRate": 1.4,
		"globalSample": 24,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_bladed_fletchettes",
		"name": "带刃箭羽",
		"img": "/events/mili/souvenirs/bladed_fletchettes.webp",
		"cost": 4000,
		"effect": "风行现在是全地图光环，影响所有友方英雄。只要风行者或拥有风行效果的友军闪避了攻击，她就会向攻击者回敬一支箭，造成70%攻击伤害并施加攻击特效。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_bladed_fletchettes_attack_damage_pct",
				"rows": [
					{
						"label": "攻击伤害",
						"tiers": [
							"15%",
							"25%",
							"35%",
							"45%"
						]
					}
				]
			}
		],
		"globalPickRate": 1.3,
		"globalSample": 23,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_bone_guard",
		"name": "骷髅魔典",
		"img": "/events/mili/souvenirs/bone_guard.webp",
		"cost": 3600,
		"effect": "每次击杀都会召唤一名骷髅战士或骷髅弓手，持续10秒。骷髅会自行战斗，无法被控制。骷髅战士拥有200点生命，造成30点伤害。骷髅弓手拥有150点生命，造成25点伤害。最大骷髅数量：20",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_bone_guard_warriors",
				"rows": [
					{
						"label": "战士生命值",
						"tiers": [
							"0",
							"0",
							"300",
							"450"
						]
					},
					{
						"label": "战士攻击力",
						"tiers": [
							"0",
							"0",
							"45",
							"60"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_bone_guard_archers",
				"rows": [
					{
						"label": "射手生命值",
						"tiers": [
							"0",
							"0",
							"200",
							"300"
						]
					},
					{
						"label": "射手攻击力",
						"tiers": [
							"0",
							"0",
							"35",
							"50"
						]
					}
				]
			}
		],
		"globalPickRate": 1.3,
		"globalSample": 23,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_scattering_prism",
		"name": "散射棱镜",
		"img": "/events/mili/souvenirs/scattering_prism.webp",
		"cost": 4000,
		"effect": "集中火力可以对自身施法来施放旋风，对她攻击距离 + 150范围内的随机敌人发动攻击，而非单个目标。旋风每秒发动固定次数的攻击，并且每4箭才会命中一次同个敌人，以英雄优先。旋风的持续时间为集中火力的75%。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_scattering_prism_attacks_per_second",
				"rows": [
					{
						"label": "每秒箭矢数",
						"tiers": [
							"0",
							"0",
							"3",
							"4"
						]
					}
				]
			}
		],
		"globalPickRate": 1.3,
		"globalSample": 23,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_wizards_staff",
		"name": "巫师法杖",
		"img": "/events/mili/souvenirs/wizards_staff.webp",
		"cost": 4000,
		"effect": "灵魂形态可在1级时学习，且最高等级+1。处于灵魂形态时，光之守卫拥有相位移动，每秒对250范围内的敌人造成10 + 15%智力的魔法伤害。施放技能会使伤害和作用范围提高50%，持续6秒。可独立叠加。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_wizards_staff_empower_pct",
				"rows": [
					{
						"label": "每次施法伤害和范围",
						"tiers": [
							"0",
							"0",
							"40%",
							"50%"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_wizards_staff_empower_duration",
				"rows": [
					{
						"label": "增强持续时间",
						"tiers": [
							"0",
							"0",
							"2",
							"3"
						]
					}
				]
			}
		],
		"globalPickRate": 1.3,
		"globalSample": 23,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_mark",
		"name": "翔影短刀",
		"img": "/events/mili/souvenirs/mark.webp",
		"cost": 3600,
		"effect": "700范围内血量最高的敌人会被标记，持续10秒。攻击被标记的目标会造成175%暴击伤害，并使其与250范围内的所有敌人眩晕0.6秒。下一次标记将在4秒后施加。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_mark_crit",
				"rows": [
					{
						"label": "致命一击伤害",
						"tiers": [
							"0",
							"0",
							"125%",
							"175%"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_mark_stun_radius",
				"rows": [
					{
						"label": "眩晕时间",
						"tiers": [
							"0",
							"0",
							"0.4",
							"0.6"
						]
					},
					{
						"label": "范围",
						"tiers": [
							"0",
							"0",
							"100",
							"150"
						]
					}
				]
			}
		],
		"globalPickRate": 1.3,
		"globalSample": 23,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_kraken_shell",
		"name": "鱼竿",
		"img": "/events/mili/souvenirs/kraken_shell.webp",
		"cost": 3600,
		"effect": "每次受到攻击都会格挡20点物理伤害。每次受到600点伤害都会对自身施加强驱散。击杀队长，或者有队长在你的减益下阵亡都会掉落一条鱼。吃掉鱼会永久获得5攻击距离和2伤害格挡。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_kraken_shell_block",
				"rows": [
					{
						"label": "伤害格挡",
						"tiers": [
							"0",
							"0",
							"15",
							"20"
						]
					},
					{
						"label": "每次驱散需要伤害",
						"tiers": [
							"0",
							"0",
							"12",
							"15"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_kraken_shell_fish",
				"rows": [
					{
						"label": "每条鱼伤害格挡",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					},
					{
						"label": "每条鱼攻击距离",
						"tiers": [
							"0",
							"0",
							"3",
							"5"
						]
					}
				]
			}
		],
		"globalPickRate": 1.3,
		"globalSample": 23,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_veilwalkers_shroud",
		"name": "越界行者之衣",
		"img": "/events/mili/souvenirs/veilwalkers_shroud.webp",
		"cost": 4000,
		"effect": "越界可在1级时学习，且最高等级+1。在越界生效期间，琼英碧灵获得20%移动速度和飞行移动状态。每次击杀都会使越界的持续时间延长0.1秒，击杀队长或首领为2秒。额外持续时间最高为200%基础持续时间。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_veilwalkers_shroud_extension",
				"rows": [
					{
						"label": "队长击杀延长",
						"tiers": [
							"0",
							"0",
							"1.5",
							"2"
						]
					},
					{
						"label": "击杀延长",
						"tiers": [
							"0",
							"0",
							"0.05",
							"0.1"
						]
					}
				]
			}
		],
		"globalPickRate": 1.3,
		"globalSample": 23,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_splintered_bolt",
		"name": "碎裂之矢",
		"img": "/events/mili/souvenirs/splintered_bolt.webp",
		"cost": 4000,
		"effect": "神灭斩可在1级时学习，且最高等级+1。神灭斩额外造成200伤害。施法时，还会向莉娜前方锥形范围内血量最高的敌人发射2道额外光束，每0.4秒发射一道。如果周围没有其他目标，额外光束可以命中同个目标。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_splintered_bolt_damage",
				"rows": [
					{
						"label": "额外光束数量",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		],
		"globalPickRate": 1.3,
		"globalSample": 22,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_stormcrafters_armor",
		"name": "风暴术师的护甲",
		"img": "/events/mili/souvenirs/stormcrafters_armor.webp",
		"cost": 3600,
		"effect": "受到的伤害超过15%最大生命值会将400范围内的敌人击退到该距离外50的距离，并对他们造成该击退量的100% + 300%自身智力值的魔法伤害。你会在0.4秒内进入无敌状态。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_stormcrafters_armor_invulnerability_knockback",
				"rows": [
					{
						"label": "无敌持续时间",
						"tiers": [
							"0",
							"0",
							"0",
							"0.3"
						]
					},
					{
						"label": "击退距离",
						"tiers": [
							"0",
							"0",
							"0",
							"50"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_stormcrafters_armor_damage",
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"0",
							"0",
							"75%",
							"100%"
						]
					},
					{
						"label": "智力转为伤害",
						"tiers": [
							"0",
							"0",
							"100%",
							"150%"
						]
					}
				]
			}
		],
		"globalPickRate": 1.2,
		"globalSample": 21,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_froglings",
		"name": "青蛙铃铛",
		"img": "/events/mili/souvenirs/froglings.webp",
		"cost": 3600,
		"effect": "对友军施放技能或施加增益会召唤一只小青蛙，持续10秒，每隔2秒演奏一首乐曲。每只新的小青蛙会依次演奏下一首乐曲。巨腹闪电战：对附近敌人造成30点魔法伤害并使友方英雄获得25%攻击力的额外魔法伤害，和8%技能增强。疾步生风：使友军获得12%移动速度和75%减速抗性。大屿灵药：治疗友方英雄40点生命。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_froglings_damage",
				"rows": [
					{
						"label": "巨腹闪电战伤害",
						"tiers": [
							"0",
							"0",
							"45",
							"60"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_froglings_support",
				"rows": [
					{
						"label": "movespeed_bonus_burst",
						"tiers": [
							"0",
							"0",
							"6",
							"8"
						]
					},
					{
						"label": "大屿灵药治疗",
						"tiers": [
							"0",
							"0",
							"30",
							"40"
						]
					}
				]
			}
		],
		"globalPickRate": 1.2,
		"globalSample": 21,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_bristleback",
		"name": "瑞格沃的背甲",
		"img": "/events/mili/souvenirs/bristleback.webp",
		"cost": 3600,
		"effect": "受到来自侧面的伤害降低10%，来自背后的伤害降低25%。每过3秒，以及每受到200点来自背后的伤害，释放一次刺针扫射，对650范围内的敌人造成40点物理伤害。每次击中会使该敌人在之后受到的刺针扫射伤害增加15点，持续14秒，最多增加至400。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_bristleback_reduction",
				"rows": [
					{
						"label": "侧面伤害减少",
						"tiers": [
							"0",
							"0",
							"3%",
							"5%"
						]
					},
					{
						"label": "背后伤害减少",
						"tiers": [
							"0",
							"0",
							"5%",
							"10%"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_bristleback_quills",
				"rows": [
					{
						"label": "刺针伤害",
						"tiers": [
							"0",
							"0",
							"30",
							"40"
						]
					},
					{
						"label": "刺针叠加伤害",
						"tiers": [
							"0",
							"0",
							"12",
							"15"
						]
					}
				]
			}
		],
		"globalPickRate": 1.2,
		"globalSample": 21,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_healing_hammer",
		"name": "完人之锤",
		"img": "/events/mili/souvenirs/healing_hammer.webp",
		"cost": 4400,
		"effect": "你对敌人的攻击会造成相当于你20%攻击力的额外纯粹伤害，并获得一层热忱。拥有热忱时，你可以攻击友军并消耗一层热忱，治疗相当于你75%攻击力的生命值。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_healing_hammer_heal",
				"rows": [
					{
						"label": "攻击力转为治疗",
						"tiers": [
							"0",
							"0",
							"50%",
							"75%"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_healing_hammer_damage",
				"rows": [
					{
						"label": "攻击力转为纯粹伤害",
						"tiers": [
							"0",
							"0",
							"10%",
							"15%"
						]
					}
				]
			}
		],
		"globalPickRate": 1.2,
		"globalSample": 21,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_fire_remnant",
		"name": "炘之烈焰",
		"img": "/events/mili/souvenirs/fire_remnant.webp",
		"cost": 4000,
		"effect": "自身300范围内的敌人每秒受到50%主属性的魔法伤害。传送或者被友方技能或物品移动后，会留下一个自身的残焰，持续60秒。右键点击残焰会向其冲去，在450范围内发生爆炸。经过和爆炸波及的所有单位都会受到500%自身主属性的魔法伤害。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_fire_remnant_damage",
				"rows": [
					{
						"label": "主属性转为冲刺伤害",
						"tiers": [
							"0",
							"0",
							"400%",
							"500%"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_fire_remnant_radius",
				"rows": [
					{
						"label": "主属性转为伤害",
						"tiers": [
							"0",
							"0",
							"40%",
							"50%"
						]
					}
				]
			}
		],
		"globalPickRate": 1.2,
		"globalSample": 21,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_chaotic_sacrifice",
		"name": "混沌献身",
		"img": "/events/mili/souvenirs/chaotic_sacrifice.webp",
		"cost": 3600,
		"effect": "关卡开始、自身阵亡或友方英雄阵亡时，会召唤一个可控制的地狱火，持续360秒。地狱火拥有500点最大生命值，5/秒生命恢复，8点护甲，50点攻击力。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_chaotic_sacrifice_golem_health",
				"rows": [
					{
						"label": "地狱火生命值",
						"tiers": [
							"0",
							"0",
							"1500",
							"2250"
						]
					},
					{
						"label": "地狱火生命恢复",
						"tiers": [
							"0",
							"0",
							"10",
							"15"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_chaotic_sacrifice_golem_damage",
				"rows": [
					{
						"label": "地狱火攻击力",
						"tiers": [
							"0",
							"0",
							"150",
							"200"
						]
					},
					{
						"label": "地狱火护甲",
						"tiers": [
							"0",
							"0",
							"4",
							"6"
						]
					}
				]
			}
		],
		"globalPickRate": 1.1,
		"globalSample": 20,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_claddish_cutlass",
		"name": "铁帆弯刀",
		"img": "/events/mili/souvenirs/claddish_cutlass.webp",
		"cost": 4000,
		"effect": "潮汐使者获得2点能量点数。潮汐使者的分裂效果每击中一个敌人，都会获得4%移动速度和攻击力加成，持续5秒，最多叠加10次。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_claddish_cutlass_speed_stacks",
				"rows": [
					{
						"label": "每层移速和攻击力",
						"tiers": [
							"0",
							"0",
							"2%",
							"3%"
						]
					},
					{
						"label": "最大叠加层数",
						"tiers": [
							"0",
							"0",
							"5",
							"10"
						]
					},
					{
						"label": "潮汐使者能量点数",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		],
		"globalPickRate": 1.1,
		"globalSample": 20,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_conifer_caltrops",
		"name": "针叶铁蒺藜",
		"img": "/events/mili/souvenirs/conifer_caltrops.webp",
		"cost": 4000,
		"effect": "密林奔走生效时会立刻种下一棵树，并且每行进400距离都会种下一棵。树木会立刻向附近500范围内的一个敌人发射爆栗出击，弹跳次数为爆栗出击的25%。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_conifer_caltrops_distance",
				"rows": [
					{
						"label": "树木距离",
						"tiers": [
							"0",
							"0",
							"10",
							"20"
						]
					},
					{
						"label": "爆栗出击弹跳次数",
						"tiers": [
							"0",
							"0",
							"13%",
							"25%"
						]
					}
				]
			}
		],
		"globalPickRate": 1.1,
		"globalSample": 20,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_bloated_bilesac",
		"name": "胆囊肿胀",
		"img": "/events/mili/souvenirs/bloated_bilesac.webp",
		"cost": 4000,
		"effect": "寰宇魔物阵亡时会爆炸，对冲击范围内所有敌人造成100%寰宇魔物冲击伤害和疯狂值。被击中的敌人减速100%，持续0.2秒。低阶魔物爆炸造成50%伤害、疯狂值和减速时间。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_bloated_bilesac_impact_pct",
				"rows": [
					{
						"label": "冲击伤害和疯狂值",
						"tiers": [
							"0",
							"0",
							"10%",
							"20%"
						]
					},
					{
						"label": "减速持续时间",
						"tiers": [
							"0",
							"0",
							"0.1",
							"0.2"
						]
					}
				]
			}
		],
		"globalPickRate": 1.1,
		"globalSample": 19,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_flak_bombs",
		"name": "高射炮弹",
		"img": "/events/mili/souvenirs/flak_bombs.webp",
		"cost": 4000,
		"effect": "在榴霰弹效果下阵亡的敌人会爆炸，对325范围内敌人造成1秒眩晕和所受榴霰弹伤害的50%。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_flak_bombs_damage_pct_stun_duration",
				"rows": [
					{
						"label": "所受榴霰弹伤害",
						"tiers": [
							"0",
							"0",
							"45%",
							"65%"
						]
					},
					{
						"label": "眩晕时间",
						"tiers": [
							"0",
							"0",
							"1",
							"1.25"
						]
					}
				]
			}
		],
		"globalPickRate": 1.1,
		"globalSample": 19,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_purification",
		"name": "全能之神的圆环",
		"img": "/events/mili/souvenirs/purification.webp",
		"cost": 3600,
		"effect": "治疗单位时，会对450范围内的敌人造成相当于治疗量75%的魔法伤害。生命恢复加成也视为治疗。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_purification_damage",
				"rows": [
					{
						"label": "治疗转为伤害",
						"tiers": [
							"0",
							"0",
							"50%",
							"75%"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_purification_radius",
				"rows": [
					{
						"label": "范围",
						"tiers": [
							"0",
							"0",
							"100",
							"150"
						]
					}
				]
			}
		],
		"globalPickRate": 1.1,
		"globalSample": 19,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_gummy_vitamin",
		"name": "维生素软糖",
		"img": "/events/mili/souvenirs/gummy_vitamin.webp",
		"cost": 5200,
		"effect": "攻击敌人时，召唤1个僵尸，僵尸造成20 + 自身10%力量的伤害，持续4秒。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_gummy_vitamin_zombies",
				"rows": [
					{
						"label": "僵尸",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					},
					{
						"label": "僵尸持续时间",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_gummy_vitamin_damage",
				"rows": [
					{
						"label": "僵尸攻击力",
						"tiers": [
							"0",
							"0",
							"15",
							"20"
						]
					},
					{
						"label": "来自力量的僵尸伤害",
						"tiers": [
							"0",
							"0",
							"5%",
							"10%"
						]
					}
				]
			}
		],
		"globalPickRate": 1.1,
		"globalSample": 19,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_tether",
		"name": "基本法则之线",
		"img": "/events/mili/souvenirs/tether.webp",
		"cost": 5200,
		"effect": "自动与600距离内最近的1名友方英雄建立羁绊，为双方提供8%移动速度加成。你回复生命或魔法时，羁绊单位会获得回复量的40%。与友方单位的距离超过1000时，羁绊会断开。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_tether_speed_restore",
				"rows": [
					{
						"label": "移动速度加成",
						"tiers": [
							"0",
							"0",
							"6%",
							"8%"
						]
					},
					{
						"label": "共享生命和魔法",
						"tiers": [
							"0",
							"0",
							"40%",
							"60%"
						]
					},
					{
						"label": "tether_mana_amp",
						"tiers": [
							"0",
							"0",
							"40",
							"60"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_tether_reach",
				"rows": [
					{
						"label": "最大连接数",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					},
					{
						"label": "连接范围",
						"tiers": [
							"0",
							"0",
							"0",
							"100"
						]
					},
					{
						"label": "失效距离",
						"tiers": [
							"0",
							"0",
							"0",
							"100"
						]
					}
				]
			}
		],
		"globalPickRate": 1,
		"globalSample": 18,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_wild_raptors",
		"name": "斯洛姆哨声",
		"img": "/events/mili/souvenirs/wild_raptors.webp",
		"cost": 3600,
		"effect": "获得2只环绕你飞行的猛禽，它们每3秒会俯冲攻击附近的敌人，造成5 + 75%自身力量值的伤害，并将其缠绕0.8秒。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_wild_raptors_hawks",
				"rows": [
					{
						"label": "猛禽数量",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_wild_raptors_dive",
				"rows": [
					{
						"label": "俯冲伤害",
						"tiers": [
							"0",
							"0",
							"10",
							"20"
						]
					},
					{
						"label": "来自力量的俯冲伤害",
						"tiers": [
							"0",
							"0",
							"50%",
							"75%"
						]
					}
				]
			}
		],
		"globalPickRate": 1,
		"globalSample": 18,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_wisp_spirits",
		"name": "光之球",
		"img": "/events/mili/souvenirs/wisp_spirits.webp",
		"cost": 4000,
		"effect": "每2秒召唤一个幽魂，最多为3个。幽魂击中队长时爆炸，造成125 + 20%属性总和的伤害，并且穿过普通单位时造成50%爆炸伤害。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_wisp_spirits_count",
				"rows": [
					{
						"label": "最高幽魂数量",
						"tiers": [
							"0",
							"0",
							"2",
							"3"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_wisp_spirits_damage",
				"rows": [
					{
						"label": "爆炸伤害",
						"tiers": [
							"0",
							"0",
							"120",
							"150"
						]
					},
					{
						"label": "属性总和爆炸伤害",
						"tiers": [
							"0",
							"0",
							"5%",
							"10%"
						]
					}
				]
			}
		],
		"globalPickRate": 1,
		"globalSample": 17,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_berserkers_kit",
		"name": "狂战士器具",
		"img": "/events/mili/souvenirs/berserkers_kit.webp",
		"cost": 4000,
		"effect": "旋风飞斧会对命中的每个敌人触发一次造成50%伤害的即时攻击，并且始终施加狂战士之怒的效果，其伤害和持续时间为正常的50%。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_berserkers_kit_rage_effect_pct",
				"rows": [
					{
						"label": "攻击和残废/诱捕效果",
						"tiers": [
							"0",
							"0",
							"25%",
							"50%"
						]
					}
				]
			}
		],
		"globalPickRate": 1,
		"globalSample": 17,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_sunward_armor",
		"name": "向阳铠甲",
		"img": "/events/mili/souvenirs/sunward_armor.webp",
		"cost": 4000,
		"effect": "被攻击，或受到超过100点技能伤害，破晓辰星都会有17%几率以星破天惊的挥击进行反击。熠熠生辉的强力攻击变成星破天惊的撞击。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_sunward_armor_counter_chance",
				"rows": [
					{
						"label": "反击几率",
						"tiers": [
							"0",
							"0",
							"10%",
							"20%"
						]
					}
				]
			}
		],
		"globalPickRate": 1,
		"globalSample": 17,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_oyo_malt_draught",
		"name": "奥尤社麦芽生啤",
		"img": "/events/mili/souvenirs/oyo_malt_draught.webp",
		"cost": 3600,
		"effect": "获得20%状态抗性。每1秒在25%移动速度加成与10%移动速度减速之间交替。生命低于25%时，获得2%最大生命值恢复。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_oyo_malt_draught_threshold_status_resist",
				"rows": [
					{
						"label": "生命临界值",
						"tiers": [
							"0",
							"0",
							"8%",
							"10%"
						]
					},
					{
						"label": "状态抗性加成",
						"tiers": [
							"0",
							"0",
							"15%",
							"20%"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_oyo_malt_draught_regen_speed",
				"rows": [
					{
						"label": "最大生命值恢复",
						"tiers": [
							"0",
							"0",
							"1.5%",
							"2%"
						]
					},
					{
						"label": "移动速度加成",
						"tiers": [
							"0",
							"0",
							"15%",
							"20%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.9,
		"globalSample": 16,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_napalm_array",
		"name": "燃油阵列",
		"img": "/events/mili/souvenirs/napalm_array.webp",
		"cost": 4000,
		"effect": "高射火炮前1次攻击的每发炮弹都会沿其路径留下火焰路径，持续4秒，每0.5秒对路径中的敌人造成等同于矮人直升机40%攻击力的伤害。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_napalm_array_damage",
				"rows": [
					{
						"label": "燃烧伤害",
						"tiers": [
							"0",
							"0",
							"20%",
							"40%"
						]
					},
					{
						"label": "路径持续时间",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					},
					{
						"label": "燃油攻击次数",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			}
		],
		"globalPickRate": 0.9,
		"globalSample": 16,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_deadeye_flintlocks",
		"name": "神枪手燧发枪",
		"img": "/events/mili/souvenirs/deadeye_flintlocks.webp",
		"cost": 4000,
		"effect": "神枪在手触发时，被击中的目标会发射一次弹无虚发，伤害为正常伤害的50%。冷却时间：2秒",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_deadeye_flintlocks_bounce_strength",
				"rows": [
					{
						"label": "弹跳威力",
						"tiers": [
							"0",
							"0",
							"10%",
							"15%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.9,
		"globalSample": 16,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_barbed_plate",
		"name": "带刺护板",
		"img": "/events/mili/souvenirs/barbed_plate.webp",
		"cost": 4000,
		"effect": "锯齿飞轮可在1级时学习。每有10层活性护甲，就会有一个迷你锯齿飞轮环绕伐木机，对其穿过的敌人造成等同于锯齿飞轮穿越伤害50%的纯粹伤害。每个锯齿飞轮每0.5秒可击中同个敌人一次。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_barbed_plate_damage",
				"rows": [
					{
						"label": "锯齿飞轮经过伤害",
						"tiers": [
							"0",
							"0",
							"40%",
							"50%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.9,
		"globalSample": 15,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_spare_coil",
		"name": "备用线圈",
		"img": "/events/mili/souvenirs/spare_coil.webp",
		"cost": 4000,
		"effect": "活性电击的爆炸范围增加200，并且每1秒会周期性地电击活性电击爆炸范围内附近的敌人。活性电击还可以以地面为目标，放置一个特斯拉线圈来电击敌人，其持续时间为活性电击持续时间的两倍，结束时会爆炸。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_spare_coil_attack_rate",
				"rows": [
					{
						"label": "攻击间隔",
						"tiers": [
							"0",
							"0",
							"10",
							"20"
						]
					}
				]
			}
		],
		"globalPickRate": 0.8,
		"globalSample": 14,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_trample_hooves",
		"name": "踏之爪",
		"img": "/events/mili/souvenirs/trample_hooves.webp",
		"cost": 4400,
		"effect": "每移动350距离，就会对附近300的敌人造成相当于自身60%攻击力的伤害。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_trample_hooves_damage",
				"rows": [
					{
						"label": "攻击伤害",
						"tiers": [
							"0",
							"0",
							"45%",
							"60%"
						]
					},
					{
						"label": "范围",
						"tiers": [
							"0",
							"0",
							"50",
							"75"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_trample_hooves_distance",
				"rows": [
					{
						"label": "每次践踏距离",
						"tiers": [
							"0",
							"0",
							"12",
							"18"
						]
					}
				]
			}
		],
		"globalPickRate": 0.8,
		"globalSample": 14,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_imperators_regalia",
		"name": "统帅华服",
		"img": "/events/mili/souvenirs/imperators_regalia.webp",
		"cost": 4000,
		"effect": "威吓作用下每行进480距离，裂魂人都会留下一个灵魂克隆体。敌人首次进入克隆体190距离内，克隆体会对500范围内所有敌人施加65%威力的巨力重击，然后消失。克隆体最多持续40秒。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_imperators_regalia_effectiveness",
				"rows": [
					{
						"label": "重击威力",
						"tiers": [
							"0",
							"0",
							"18%",
							"24%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.8,
		"globalSample": 14,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_legion_standard",
		"name": "军团战旗",
		"img": "/events/mili/souvenirs/legion_standard.webp",
		"cost": 4000,
		"effect": "护身甲盾生效期间，4名无敌的士兵会与玛尔斯组成阵型一同移动。每次激活护身甲盾时，阵型会在两侧一字排开、将其围住的方形以及位于其身后的V字形之间循环。护身甲盾生效期间玛尔斯施放战神迅矛或神之谴戒时，阵型同样会循环切换。每名士兵每秒会对其面前的所有敌人发动一次攻击，造成玛尔斯的攻击力 + 75点伤害，将其击退325距离，并使其减速30%，持续1秒。每次攻击中，每个敌人只会被一名士兵命中。士兵的攻击无法暴击、分裂、吸血或触发击中效果。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_legion_standard_scepter_bonus_damage",
				"rows": [
					{
						"label": "士兵额外伤害",
						"tiers": [
							"0",
							"0",
							"75",
							"100"
						]
					}
				]
			}
		],
		"globalPickRate": 0.7,
		"globalSample": 13,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_springstep_boots",
		"name": "弹跳之靴",
		"img": "/events/mili/souvenirs/springstep_boots.webp",
		"cost": 4000,
		"effect": "怒拳破可在1级时学习。如果玛西已学习怒拳破，回身踢落地后她会获得一次50%威力的完整狂怒连技。如果怒拳破已在生效，则改为持续时间延长3秒。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_springstep_boots_fury_hits_duration",
				"rows": [
					{
						"label": "狂怒威力",
						"tiers": [
							"0",
							"0",
							"20%",
							"30%"
						]
					},
					{
						"label": "怒拳破延长",
						"tiers": [
							"0",
							"0",
							"1",
							"1.5"
						]
					}
				]
			}
		],
		"globalPickRate": 0.7,
		"globalSample": 12,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_hypnotic_salts",
		"name": "迷幻盐",
		"img": "/events/mili/souvenirs/hypnotic_salts.webp",
		"cost": 4000,
		"effect": "战斗专注可在1级时学习，且最高等级+1。当巨魔战将在战斗专注期间击杀敌人时，其持续时间延长0.1秒，击杀队长和首领为2秒。额外持续时间最高为200%基础持续时间。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_hypnotic_salts_duration_per_kill",
				"rows": [
					{
						"label": "每次击杀持续时间",
						"tiers": [
							"0",
							"0",
							"0.05",
							"0.1"
						]
					},
					{
						"label": "每个队长阵亡持续时间",
						"tiers": [
							"0",
							"0",
							"1.5",
							"2"
						]
					}
				]
			}
		],
		"globalPickRate": 0.7,
		"globalSample": 12,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_overload",
		"name": "闪电将军之帽",
		"img": "/events/mili/souvenirs/overload.webp",
		"cost": 3600,
		"effect": "施放技能后，你接下来的3次攻击会在300范围内造成等同于10%自身最大魔法值的伤害。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_overload_damage",
				"rows": [
					{
						"label": "最大魔法值伤害",
						"tiers": [
							"0",
							"0",
							"8%",
							"10%"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_overload_area",
				"rows": [
					{
						"label": "范围",
						"tiers": [
							"0",
							"0",
							"70",
							"100"
						]
					},
					{
						"label": "攻击次数",
						"tiers": [
							"0",
							"0",
							"2",
							"3"
						]
					}
				]
			}
		],
		"globalPickRate": 0.7,
		"globalSample": 12,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_gleaming_hammer",
		"name": "闪光重锤",
		"img": "/events/mili/souvenirs/gleaming_hammer.webp",
		"cost": 4000,
		"effect": "天光现世可在1级时学习。上界重锤会在地面上停留10秒，或直到破晓辰星使用会合将其召回。停留期间，它会散发天光现世光环，范围为50%天光现世范围，脉冲效果为40%天光现世的伤害和治疗量。重锤停留在地面时可以施放星破天惊。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_gleaming_hammer_solar_guardian_pct",
				"rows": [
					{
						"label": "天光现世威力",
						"tiers": [
							"0",
							"0",
							"20%",
							"40%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.7,
		"globalSample": 12,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_false_prophets_manuscripts",
		"name": "虚妄先知的手稿",
		"img": "/events/mili/souvenirs/false_prophets_manuscripts.webp",
		"cost": 4000,
		"effect": "虚妄之诺可在1级时学习。虚妄之诺在一名英雄身上结束后，或者每当友方英雄阵亡再复活，他们都会获得15%移动速度和15%伤害增强，持续到关卡结束，可以叠加。神谕者获得1.5倍加成效果。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_false_prophets_manuscripts_damage_amp",
				"rows": [
					{
						"label": "每层叠加伤害增强",
						"tiers": [
							"0",
							"0",
							"5%",
							"10%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.7,
		"globalSample": 12,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_aether_echoes",
		"name": "以太回响",
		"img": "/events/mili/souvenirs/aether_echoes.webp",
		"cost": 4000,
		"effect": "太虚之径可在1级时学习。每当虚无之灵传送（包括使用太虚之径和异化），他会在传送的起点和终点各留下一个残阴，两个残阴彼此相对。这些残阴持续4秒，拥有70%的残阴伤害和牵引持续时间。需要已学习残阴。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_aether_echoes_remnant_effectiveness_pct",
				"rows": [
					{
						"label": "残阴威力",
						"tiers": [
							"0",
							"0",
							"20%",
							"30%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.7,
		"globalSample": 12,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_serpent_locket",
		"name": "毒蛇挂坠",
		"img": "/events/mili/souvenirs/serpent_locket.webp",
		"cost": 4000,
		"effect": "蛇吻效果下的友军发动的攻击会立刻造成40%目标剩余毒刺伤害，将其消耗。如果目标身上没有毒刺效果，则攻击会施加毒刺。蛇吻还会牺牲自己，对接下来敌人施加给目标的1个负面效果施加强驱散。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_serpent_locket_burst_damage_pct",
				"rows": [
					{
						"label": "爆发伤害",
						"tiers": [
							"0",
							"0",
							"15%",
							"30%"
						]
					},
					{
						"label": "驱散的负面效果数量",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		],
		"globalPickRate": 0.6,
		"globalSample": 11,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_emberfall_gauntlets",
		"name": "盖斯特的聚焦透镜",
		"img": "/events/mili/souvenirs/emberfall_gauntlets.webp",
		"cost": 4000,
		"effect": "灵动迅捷的持续时间延长3秒，并使攻击变为火球。火球击中目标后会继续飞行700距离，对每个敌人造成100%原攻击伤害，并且烧灼他们，每秒伤害为20%阳炎冲击伤害，持续3秒。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_emberfall_gauntlets_attack_damage_burn_duration",
				"rows": [
					{
						"label": "攻击伤害",
						"tiers": [
							"0",
							"0",
							"20%",
							"30%"
						]
					},
					{
						"label": "额外灼烧持续时间",
						"tiers": [
							"0",
							"0",
							"2",
							"3"
						]
					},
					{
						"label": "额外灵动迅捷持续时间",
						"tiers": [
							"0",
							"0",
							"2",
							"3"
						]
					}
				]
			}
		],
		"globalPickRate": 0.6,
		"globalSample": 11,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_boomstick",
		"name": "猎枪",
		"img": "/events/mili/souvenirs/boomstick.webp",
		"cost": 4000,
		"effect": "战神迅矛到达行进的终点时会爆炸，造成150%战神迅矛伤害，并击退600范围内的敌人。敌人会被击退200距离。刺中的敌人会被随机抛向任意方向。战神迅矛刺中最大数量的队长后，之后击中的队长会各自单独爆炸。每个敌人每次战神迅矛只会被一次爆炸击中。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_boomstick_explosion_damage_pct",
				"rows": [
					{
						"label": "基于迅矛伤害的爆炸伤害",
						"tiers": [
							"0",
							"0",
							"75%",
							"100%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.6,
		"globalSample": 11,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_dragon_shells",
		"name": "龙炎炮弹",
		"img": "/events/mili/souvenirs/dragon_shells.webp",
		"cost": 4000,
		"effect": "蜥蜴绝吻可在1级时学习。电光石火获得2点能量。被电光石火击中的敌人会被击退300距离，并在蜥蜴绝吻的炎洼持续期间被灼烧。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_dragon_shells_charges",
				"rows": [
					{
						"label": "攻击次数",
						"tiers": [
							"0",
							"0",
							"2",
							"3"
						]
					}
				]
			}
		],
		"globalPickRate": 0.6,
		"globalSample": 11,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_warped_saw",
		"name": "扭曲锯刃",
		"img": "/events/mili/souvenirs/warped_saw.webp",
		"cost": 4000,
		"effect": "锯齿飞轮可在1级时学习，且最高等级+1。学习锯齿飞轮后还会获得锯齿轮旋，该技能会发射第二个独立的锯齿飞轮，沿弧形路径飞行并返回伐木机，对途经的敌人造成伤害并使其减速。",
		"flex": false,
		"disabled": false,
		"upgrades": [],
		"globalPickRate": 0.6,
		"globalSample": 11,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_double_bubble",
		"name": "双倍泡泡",
		"img": "/events/mili/souvenirs/double_bubble.webp",
		"cost": 4000,
		"effect": "磁场拥有2点能量点数。磁场的攻击速度加成与自身叠加，而每个磁场还会提供可叠加的+50 攻击力和+50 攻击距离。近战单位获得25%攻击距离加成。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_double_bubble_bonus_charges",
				"rows": [
					{
						"label": "额外攻击伤害",
						"tiers": [
							"0",
							"15",
							"25",
							"35"
						]
					},
					{
						"label": "攻击距离加成",
						"tiers": [
							"0",
							"15",
							"25",
							"35"
						]
					}
				]
			}
		],
		"globalPickRate": 0.6,
		"globalSample": 11,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_solar_battery",
		"name": "太阳能电池",
		"img": "/events/mili/souvenirs/solar_battery.webp",
		"cost": 4000,
		"effect": "熠熠生辉可以施放，消耗25点魔法，冷却时间为15秒。5秒内，破晓辰星获得100攻击速度，并且每次攻击都是熠熠生辉的强力攻击。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_solar_battery_bonuses",
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					},
					{
						"label": "攻击速度加成",
						"tiers": [
							"0",
							"0",
							"40",
							"60"
						]
					}
				]
			}
		],
		"globalPickRate": 0.6,
		"globalSample": 11,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_admirals_cutlass",
		"name": "统帅的弯刀",
		"img": "/events/mili/souvenirs/admirals_cutlass.webp",
		"cost": 4400,
		"effect": "下一次攻击造成35 + 150%自身力量值的额外伤害，并在长度为775，宽度为550的区域内造成150%分裂伤害。冷却时间：10秒",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_admirals_cutlass_damage_cleave",
				"rows": [
					{
						"label": "额外攻击力",
						"tiers": [
							"0",
							"0",
							"35",
							"70"
						]
					},
					{
						"label": "分裂伤害",
						"tiers": [
							"0",
							"0",
							"75%",
							"150%"
						]
					},
					{
						"label": "冷却时间降低",
						"tiers": [
							"0",
							"0",
							"10",
							"20"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_admirals_cutlass_cleave_size",
				"rows": [
					{
						"label": "分裂距离",
						"tiers": [
							"0",
							"0",
							"250",
							"375"
						]
					},
					{
						"label": "分裂宽度",
						"tiers": [
							"0",
							"0",
							"100",
							"150"
						]
					}
				]
			}
		],
		"globalPickRate": 0.6,
		"globalSample": 11,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_revenant_charm",
		"name": "亡魂护符",
		"img": "/events/mili/souvenirs/revenant_charm.webp",
		"cost": 4000,
		"effect": "唤魂不再形成圆环。而是亡魂会化为无敌的幽魂，追击附近的敌人，移动速度等同于唤魂的作用范围。每个亡魂的攻击都会造成唤魂的伤害，并施加其沉默和减速效果。亡魂持续时间与唤魂相同，每1.75秒攻击一次。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_revenant_charm_base_attack_time",
				"rows": [
					{
						"label": "亡魂基础攻击间隔",
						"tiers": [
							"0",
							"0",
							"5",
							"10"
						]
					}
				]
			}
		],
		"globalPickRate": 0.6,
		"globalSample": 11,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_hexbloom_orchid",
		"name": "咒术兰华",
		"img": "/events/mili/souvenirs/hexbloom_orchid.webp",
		"cost": 4000,
		"effect": "攻击剧毒之触作用下的单位有25%几率造成额外100点物理伤害，对目标重新施加编织，并把剧毒之触扩散给450范围内的所有敌人。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_hexbloom_orchid_chance",
				"rows": [
					{
						"label": "触发几率",
						"tiers": [
							"0",
							"0",
							"20%",
							"25%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.6,
		"globalSample": 11,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_autocannon",
		"name": "自动火炮",
		"img": "/events/mili/souvenirs/autocannon.webp",
		"cost": 4000,
		"effect": "蜥蜴绝吻可在1级时学习，且最高等级+1。蜥蜴绝吻激活时，电炎绝手每0.75秒会用电光石火轰击565内范围最近的敌人。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_autocannon_interval",
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"0",
							"0",
							"25",
							"40"
						]
					}
				]
			}
		],
		"globalPickRate": 0.6,
		"globalSample": 11,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_juxtapose",
		"name": "阿兹瑞斯的长矛",
		"img": "/events/mili/souvenirs/juxtapose.webp",
		"cost": 4000,
		"effect": "你的攻击有40%的几率制造一个幻象，该幻象会攻击你的目标，持续7秒。幻象造成40%的伤害，并承受300%的伤害。幻象有9%的几率制造持续时间减半的幻象。同一时间最多可存在6个幻象。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_juxtapose_illusions",
				"rows": [
					{
						"label": "幻象数量上限",
						"tiers": [
							"0",
							"0",
							"2",
							"3"
						]
					},
					{
						"label": "几率",
						"tiers": [
							"0",
							"0",
							"7%",
							"10%"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_juxtapose_damage",
				"rows": [
					{
						"label": "illusion_damage_out_pct",
						"tiers": [
							"0",
							"0",
							"10",
							"15"
						]
					},
					{
						"label": "幻象造成伤害",
						"tiers": [
							"0",
							"0",
							"10%",
							"15%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.6,
		"globalSample": 10,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_trick_hatchets",
		"name": "飞斧戏法",
		"img": "/events/mili/souvenirs/trick_hatchets.webp",
		"cost": 4000,
		"effect": "切换为远程形态后，巨魔战将的第一次攻击还会向875范围内最多2个不同的随机敌人投掷一把旋风飞斧（远程）。切换为近战形态后，他的第一次攻击还会释放一把旋风飞斧（近战）环绕自己。冷却时间：2.25秒",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_trick_hatchets_radius_bonus_pct_axe_count",
				"rows": [
					{
						"label": "近战飞斧环绕半径",
						"tiers": [
							"0",
							"0",
							"25%",
							"50%"
						]
					},
					{
						"label": "远程飞斧数量",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					},
					{
						"label": "冷却时间降低",
						"tiers": [
							"0",
							"0",
							"25",
							"50"
						]
					}
				]
			}
		],
		"globalPickRate": 0.6,
		"globalSample": 10,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_pocket_mirror",
		"name": "袖珍镜",
		"img": "/events/mili/souvenirs/pocket_mirror.webp",
		"cost": 4000,
		"effect": "复制之墙可在1级时学习，且最高等级+1。每当施放技能，会创造一个持续12秒的复制之墙幻象。这些幻象承受的伤害为复制之墙幻象的2倍。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_pocket_mirror_duration",
				"rows": [
					{
						"label": "幻象持续时间",
						"tiers": [
							"0",
							"0",
							"4",
							"6"
						]
					}
				]
			}
		],
		"globalPickRate": 0.6,
		"globalSample": 10,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_attunement_core",
		"name": "调谐核心",
		"img": "/events/mili/souvenirs/attunement_core.webp",
		"cost": 4000,
		"effect": "风暴双雄可在1级时学习，且最高等级+1。风暴双雄不再有任何惩罚，持续时间延长6秒。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_attunement_core_duration_AbilityCooldown",
				"rows": [
					{
						"label": "额外持续时间",
						"tiers": [
							"0",
							"0",
							"4",
							"6"
						]
					},
					{
						"label": "冷却时间降低",
						"tiers": [
							"0",
							"0",
							"6",
							"9"
						]
					}
				]
			}
		],
		"globalPickRate": 0.5,
		"globalSample": 9,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_royal_escort_sash",
		"name": "皇家护卫肩带",
		"img": "/events/mili/souvenirs/royal_escort_sash.webp",
		"cost": 4000,
		"effect": "护卫术不再需要目标进行施法，而是变为光环，施加给玛西400范围内的所有附近友军。护盾完全共享，数值为其基础值的175%。友军对队长造成伤害时可以补充护盾。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_royal_escort_sash_barrier_multiplier",
				"rows": [
					{
						"label": "护盾系数",
						"tiers": [
							"0",
							"0",
							"25%",
							"50%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.5,
		"globalSample": 9,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_rage_band",
		"name": "狂暴乐队",
		"img": "/events/mili/souvenirs/rage_band.webp",
		"cost": 4000,
		"effect": "巨魔战将切换目标时，热血战魂会保留50%叠加层数。热血战魂的目标阵亡时，每有一层热血战魂，他就会对攻击距离内一个不同的随机敌人发动一次远程攻击，造成50%伤害。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_rage_band_rage_attack_damage_pct",
				"rows": [
					{
						"label": "狂暴攻击伤害",
						"tiers": [
							"0",
							"0",
							"20%",
							"30%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.5,
		"globalSample": 9,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_frenzied_whistle",
		"name": "狂乱哨声",
		"img": "/events/mili/souvenirs/frenzied_whistle.webp",
		"cost": 4000,
		"effect": "到达目标后，只要裂魂人有足够的魔法，暗影冲刺会自动对至少2000距离外的一个随机有效敌人再次施放（如果该距离之外没有敌人，则对最远的有效敌人施放）。每次重新施放都会消耗暗影冲刺的魔法，最多可额外冲刺2次。每次额外冲刺会使裂魂人的移动速度提升25，直到连锁结束。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_frenzied_whistle_charges",
				"rows": [
					{
						"label": "最大额外冲刺次数",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		],
		"globalPickRate": 0.5,
		"globalSample": 9,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_total_rebuke",
		"name": "全面谴戒",
		"img": "/events/mili/souvenirs/total_rebuke.webp",
		"cost": 4000,
		"effect": "玛尔斯闪烁到神之谴戒的目标位置，并在自己的前方和后方同时释放神之谴戒。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_total_rebuke_bonus_knockback_distance",
				"rows": [
					{
						"label": "额外距离",
						"tiers": [
							"0",
							"0",
							"95",
							"125"
						]
					}
				]
			}
		],
		"globalPickRate": 0.5,
		"globalSample": 9,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_brightest_core",
		"name": "最亮核心",
		"img": "/events/mili/souvenirs/brightest_core.webp",
		"cost": 4000,
		"effect": "光击阵落下时，会向莉娜攻击距离内最近的敌人们发射7个火球。每个火球以她的攻击弹道速度飞行，并攻击途经的每一个敌人。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_brightest_core_fireballs",
				"rows": [
					{
						"label": "火球数量",
						"tiers": [
							"0",
							"0",
							"2",
							"3"
						]
					}
				]
			}
		],
		"globalPickRate": 0.5,
		"globalSample": 9,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_holy_persuasion",
		"name": "爱由莎的吊坠",
		"img": "/events/mili/souvenirs/holy_persuasion.webp",
		"cost": 5200,
		"effect": "击杀单位时，有25%的几率使其复活为不可控制的友军，拥有25%额外生命值和20移动速度加成。复活的单位将存活10秒。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_holy_persuasion_health",
				"rows": [
					{
						"label": "额外生命值",
						"tiers": [
							"0",
							"0",
							"25%",
							"35%"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_holy_persuasion_speed",
				"rows": [
					{
						"label": "移动速度加成",
						"tiers": [
							"0",
							"0",
							"25",
							"35"
						]
					},
					{
						"label": "对友军持续时间",
						"tiers": [
							"0",
							"0",
							"4",
							"5"
						]
					}
				]
			}
		],
		"globalPickRate": 0.5,
		"globalSample": 8,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_arctic_coat",
		"name": "北极外套",
		"img": "/events/mili/souvenirs/arctic_coat.webp",
		"cost": 4000,
		"effect": "极寒领域可在1级时学习，并获得+1最高等级。极寒领域变为点目标技能，施法距离为800。极寒领域持续期间，水晶室女会留在原地，右键点击可使领域以400的速度向该点移动。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_arctic_coat_range_speed",
				"rows": [
					{
						"label": "施法距离",
						"tiers": [
							"0",
							"0",
							"400",
							"600"
						]
					},
					{
						"label": "领域移动速度",
						"tiers": [
							"0",
							"0",
							"200",
							"300"
						]
					}
				]
			}
		],
		"globalPickRate": 0.5,
		"globalSample": 8,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_unicycle",
		"name": "独轮车",
		"img": "/events/mili/souvenirs/unicycle.webp",
		"cost": 3600,
		"effect": "按下中立物品按键，骑上独轮车。骑行时会朝点击方向急转弯，仍然可以攻击和施法，还能穿过敌人，对撞到的每个敌人造成200点魔法伤害。按下中立物品按键，S或H键可以下车。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_unicycle_damage",
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"0",
							"0",
							"400",
							"600"
						]
					},
					{
						"label": "最大速度",
						"tiers": [
							"0",
							"0",
							"50",
							"75"
						]
					}
				]
			}
		],
		"globalPickRate": 0.5,
		"globalSample": 8,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_engorgers_orb",
		"name": "鲸吞宝珠",
		"img": "/events/mili/souvenirs/engorgers_orb.webp",
		"cost": 4000,
		"effect": "神嚎之沌可在1级时学习，且最大等级+1。神嚎之沌生效时，小贝在600距离内击杀的每个敌人会为剩余时间内的神嚎之沌提供+1作用范围加成，并且持续时间延长1/0.1秒（击杀队长/其他单位）。额外持续时间最高为200%基础持续时间。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_engorgers_orb_aoe_per_kill",
				"rows": [
					{
						"label": "每次击杀提供作用范围",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		],
		"globalPickRate": 0.5,
		"globalSample": 8,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_frostbound_compass",
		"name": "塞卓昂的四重碎片",
		"img": "/events/mili/souvenirs/frostbound_compass.webp",
		"cost": 4000,
		"effect": "急速冷却会使冰锥从目标身上飞出，对穿过的敌人造成125%冻结伤害并施加寒冰之墙的65%伤害和减速效果。如果目标死亡，急速冷却会弹跳至625范围内最近的敌人。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_frostbound_compass_damage_distance",
				"rows": [
					{
						"label": "每根冰锥冻结伤害",
						"tiers": [
							"0",
							"0",
							"20%",
							"30%"
						]
					},
					{
						"label": "冰锥距离",
						"tiers": [
							"0",
							"0",
							"200",
							"300"
						]
					},
					{
						"label": "寒冰之墙伤害",
						"tiers": [
							"0",
							"0",
							"20%",
							"30%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.5,
		"globalSample": 8,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_miniature_igloo",
		"name": "微型冰屋",
		"img": "/events/mili/souvenirs/miniature_igloo.webp",
		"cost": 4000,
		"effect": "冰封禁制的持续时间延长1秒，并且能以友军为目标。对友军的冰封禁制会治疗相当于其伤害100%的生命值，攻击目标的敌人会受到冰封禁制的作用，持续时间为50%。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_miniature_igloo_duration_heal",
				"rows": [
					{
						"label": "额外持续时间",
						"tiers": [
							"0",
							"0",
							"0.5",
							"1"
						]
					},
					{
						"label": "治疗",
						"tiers": [
							"0",
							"0",
							"25%",
							"50%"
						]
					},
					{
						"label": "冰封禁制反击持续时间",
						"tiers": [
							"0",
							"0",
							"25%",
							"50%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.5,
		"globalSample": 8,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_restless_round",
		"name": "无休之弹",
		"img": "/events/mili/souvenirs/restless_round.webp",
		"cost": 4000,
		"effect": "弹无虚发击中敌人时，会出现一个亡魂，在击中的位置盘旋，最多持续5秒。经过完整一圈或打击2次后亡魂会消失，造成唤魂的伤害，并沉默碰到的敌人。每个敌人只会被每个亡魂打击一次。击中队长会出现3个亡魂。需要已学习唤魂。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_restless_round_duration",
				"rows": [
					{
						"label": "亡魂持续时间",
						"tiers": [
							"0",
							"0",
							"2",
							"3"
						]
					},
					{
						"label": "亡魂打击次数",
						"tiers": [
							"0",
							"0",
							"2",
							"3"
						]
					}
				]
			}
		],
		"globalPickRate": 0.5,
		"globalSample": 8,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_tiny_boat",
		"name": "小船",
		"img": "/events/mili/souvenirs/tiny_boat.webp",
		"cost": 4000,
		"effect": "幽灵船可在1级时学习。释放洪流时会向洪流发射一艘小型幽灵船，船只会在洪流喷发时撞入其中。该船的大小为幽灵船的20%，对其穿过的敌人造成相当于幽灵船20%的伤害，并给予友方英雄相当于幽灵船20%的朗姆酒效果和持续时间。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_tiny_boat_factor",
				"rows": [
					{
						"label": "小船系数",
						"tiers": [
							"0",
							"0",
							"10%",
							"15%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.5,
		"globalSample": 8,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_bear_scouts_sash",
		"name": "熊童军肩带",
		"img": "/events/mili/souvenirs/bear_scouts_sash.webp",
		"cost": 4000,
		"effect": "可以消耗50点魔法施放怒意狂击，冷却时间为20秒，召唤3个无敌的熊崽，持续10秒。熊崽会攻击附近敌人并施加怒意狂击，造成35%熊战士怒意狂击的额外伤害。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_bear_scouts_sash_cub_swipes_modifier",
				"rows": [
					{
						"label": "熊崽怒意狂击伤害",
						"tiers": [
							"0",
							"0",
							"20%",
							"30%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.5,
		"globalSample": 8,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_smoldering_soul",
		"name": "隐燃之魂",
		"img": "/events/mili/souvenirs/smoldering_soul.webp",
		"cost": 4000,
		"effect": "莉娜的攻击会根据其伤害施加慢热，每层炽魂提供3%的威力。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_smoldering_soul_burn_power",
				"rows": [
					{
						"label": "每层叠加烧灼威力",
						"tiers": [
							"0",
							"0",
							"2%",
							"3%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.5,
		"globalSample": 8,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_healing_ward",
		"name": "安抚面具",
		"img": "/events/mili/souvenirs/healing_ward.webp",
		"cost": 3600,
		"effect": "站立不动且不攻击和施法达到0.5秒后自身会变成治疗守卫。变成守卫时自身和400范围内友军每秒治疗4%最大生命值。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_healing_ward_heal",
				"rows": [
					{
						"label": "每秒最大生命值治疗",
						"tiers": [
							"0",
							"0",
							"1.5%",
							"2%"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_healing_ward_radius",
				"rows": [
					{
						"label": "范围",
						"tiers": [
							"0",
							"0",
							"100",
							"150"
						]
					}
				]
			}
		],
		"globalPickRate": 0.4,
		"globalSample": 7,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_resounding_gong",
		"name": "布鲁冯特之金辉光环",
		"img": "/events/mili/souvenirs/resounding_gong.webp",
		"cost": 4000,
		"effect": "超震声波会向所有方向发射。敌人不会被缴械，而是陷入混乱，混乱的持续时间为150%缴械持续时间。混乱的敌人会变为远程，获得100攻击速度和25%额外伤害，并攻击离自己最近的友军，若没有友军则攻击自己。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_resounding_gong_duration_attack_speed_damage",
				"rows": [
					{
						"label": "混乱持续时间",
						"tiers": [
							"0",
							"0",
							"25%",
							"50%"
						]
					},
					{
						"label": "混乱攻击速度",
						"tiers": [
							"0",
							"0",
							"30",
							"50"
						]
					},
					{
						"label": "混乱额外伤害",
						"tiers": [
							"0",
							"0",
							"10%",
							"15%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.4,
		"globalSample": 7,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_sawed_off_barrel",
		"name": "短管枪筒",
		"img": "/events/mili/souvenirs/sawed_off_barrel.webp",
		"cost": 4000,
		"effect": "可以施放爆头，对前方750距离的锥形区域内的每个敌人发动狙击手的攻击。每个击中的敌人都必定受到爆头效果，伤害为2.5倍，减速为13倍，击退距离为该倍数的65%。冷却时间：6秒。魔法消耗：30。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_sawed_off_barrel_multiplier_distance",
				"rows": [
					{
						"label": "减速倍数",
						"tiers": [
							"0",
							"0",
							"5",
							"8"
						]
					},
					{
						"label": "伤害倍数",
						"tiers": [
							"0",
							"0",
							"0.35",
							"0.65"
						]
					},
					{
						"label": "距离",
						"tiers": [
							"0",
							"0",
							"190",
							"285"
						]
					}
				]
			}
		],
		"globalPickRate": 0.4,
		"globalSample": 7,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_rampage_paws",
		"name": "横行之爪",
		"img": "/events/mili/souvenirs/rampage_paws.webp",
		"cost": 4000,
		"effect": "激怒可在1级时学习，且最高等级+1。施放激怒时，熊战士会在自己的位置释放一次震撼大地，之后技能生效期间每1秒再释放一次。该效果使用震撼大地的当前伤害、减速和作用范围，且不消耗魔法。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_rampage_paws_interval",
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"0",
							"0",
							"16",
							"24"
						]
					}
				]
			}
		],
		"globalPickRate": 0.4,
		"globalSample": 7,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_starcallers_sight",
		"name": "唤星者之视",
		"img": "/events/mili/souvenirs/starcallers_sight.webp",
		"cost": 4000,
		"effect": "群星风暴变为持续施法技能，可对最远800距离内的目标区域施放。米拉娜在最多为4秒的持续施法期间，每0.25秒会有一颗流星击中区域内的一名随机敌人。每有一个群星风暴的次级目标，每次打击就会再增加一颗流星。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_starcallers_sight_cast_range",
				"rows": [
					{
						"label": "施法距离",
						"tiers": [
							"0",
							"0",
							"100",
							"150"
						]
					},
					{
						"label": "最大持续施法时间",
						"tiers": [
							"0",
							"0",
							"3",
							"4"
						]
					}
				]
			}
		],
		"globalPickRate": 0.4,
		"globalSample": 7,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_behemoths_sinew",
		"name": "巨兽之筋",
		"img": "/events/mili/souvenirs/behemoths_sinew.webp",
		"cost": 4000,
		"effect": "菁英、队长或首领被强力击击中3秒内阵亡会使强力击的伤害永久提升8点。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_behemoths_sinew_damage_per_marked_kill",
				"rows": [
					{
						"label": "每次击杀提升伤害",
						"tiers": [
							"3",
							"5",
							"7",
							"9"
						]
					}
				]
			}
		],
		"globalPickRate": 0.4,
		"globalSample": 7,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_rift_aid_kit",
		"name": "裂隙急救包",
		"img": "/events/mili/souvenirs/rift_aid_kit.webp",
		"cost": 4000,
		"effect": "异化的相位持续时间提升至1.5秒。虚无之灵可以把350范围内的友方单位带入异化。另外，每个不在附近的友方英雄身旁也会开启一扇门扉。带入的友军会随他一起前往灵扉出口，退出时所有单位都会受到一次治疗，治疗量为65%异化伤害。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_rift_aid_kit_heal_pct",
				"rows": [
					{
						"label": "异化伤害治疗",
						"tiers": [
							"0",
							"0",
							"40%",
							"60%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.4,
		"globalSample": 7,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_flux_repulsor",
		"name": "乱流电容器",
		"img": "/events/mili/souvenirs/flux_repulsor.webp",
		"cost": 4000,
		"effect": "乱流对击退区域附近的所有敌人造成2倍伤害。乱流的击退范围提升75。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_flux_repulsor_push_damage_multiplier",
				"rows": [
					{
						"label": "伤害系数",
						"tiers": [
							"0",
							"0.5",
							"1",
							"1.5"
						]
					},
					{
						"label": "额外击退范围",
						"tiers": [
							"0",
							"40",
							"80",
							"120"
						]
					}
				]
			}
		],
		"globalPickRate": 0.4,
		"globalSample": 7,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_bandits_net",
		"name": "强盗之网",
		"img": "/events/mili/souvenirs/bandits_net.webp",
		"cost": 4000,
		"effect": "野地奇袭的网在落地处还会长出一棵树，持续9秒。你种下的每一棵树都是一颗野地奇袭地雷，每3秒会在自身周围引爆一次。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_bandits_net_duration_interval",
				"rows": [
					{
						"label": "树木持续时间",
						"tiers": [
							"0",
							"0",
							"2",
							"3"
						]
					},
					{
						"label": "引爆间隔",
						"tiers": [
							"0",
							"0",
							"7",
							"10"
						]
					}
				]
			}
		],
		"globalPickRate": 0.4,
		"globalSample": 7,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_solar_mirror",
		"name": "邪阳之镜",
		"img": "/events/mili/souvenirs/solar_mirror.webp",
		"cost": 4000,
		"effect": "阳炎冲击获得2点能量点数，200作用范围，并且在0.5秒后落下。施放阳炎冲击还会在祈求者所在位置触发一次。落下后，阳炎冲击内所有单位都会传送到另一个阳炎冲击所在位置。所有被击中的敌人都会受到75%混沌陨石伤害和烧灼效果，持续3秒。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_solar_mirror_chill_damage_duration",
				"rows": [
					{
						"label": "阳炎冲击范围",
						"tiers": [
							"0",
							"0",
							"50",
							"75"
						]
					},
					{
						"label": "陨石烧灼伤害",
						"tiers": [
							"0",
							"0",
							"20%",
							"30%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.4,
		"globalSample": 7,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_ishkafels_kaleidoscope",
		"name": "依什卡菲尔的万花筒",
		"img": "/events/mili/souvenirs/ishkafels_kaleidoscope.webp",
		"cost": 4000,
		"effect": "离子外壳能以地面为目标，在该地点制造一个离子外壳，持续时间为50%，但不再能以敌人为目标。在任意离子外壳内的敌人被减速20%。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_ishkafels_kaleidoscope_slow",
				"rows": [
					{
						"label": "移动速度降低",
						"tiers": [
							"0",
							"0",
							"10%",
							"20%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.4,
		"globalSample": 7,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_fertile_wraps",
		"name": "丰饶外衣",
		"img": "/events/mili/souvenirs/fertile_wraps.webp",
		"cost": 4000,
		"effect": "在邪异之握效果下阵亡的敌人有65%几率产生寰宇魔物。需要学习寰宇魔物。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_fertile_wraps_spawn_chance",
				"rows": [
					{
						"label": "寰宇魔物产生几率",
						"tiers": [
							"0",
							"0",
							"10%",
							"20%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.3,
		"globalSample": 6,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_resonant_uchigatana",
		"name": "共鸣打刀",
		"img": "/events/mili/souvenirs/resonant_uchigatana.webp",
		"cost": 4000,
		"effect": "回音重斩的宽度增加10。每次回音重斩攻击后，在一半的间隔后会有一道回音从凯的起始位置向后斩出。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_resonant_uchigatana_width",
				"rows": [
					{
						"label": "宽度加成",
						"tiers": [
							"0",
							"0",
							"5",
							"10"
						]
					},
					{
						"label": "攻击次数",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					},
					{
						"label": "回音延迟",
						"tiers": [
							"0",
							"0",
							"10",
							"20"
						]
					}
				]
			}
		],
		"globalPickRate": 0.3,
		"globalSample": 6,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_meteoric_lodestone",
		"name": "塔拉克的三重天球",
		"img": "/events/mili/souvenirs/meteoric_lodestone.webp",
		"cost": 4000,
		"effect": "混沌陨石会在第一颗陨石之外额外召唤2颗陨石。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_meteoric_lodestone_bonus_meteors",
				"rows": [
					{
						"label": "额外陨石数量",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		],
		"globalPickRate": 0.3,
		"globalSample": 6,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_nothl_sigil",
		"name": "虚无徽记",
		"img": "/events/mili/souvenirs/nothl_sigil.webp",
		"cost": 4000,
		"effect": "虚无投影可在1级时学习，且最高等级+1。戴泽的灵魂获得+50攻击速度，他的攻击会治疗戴泽的身体，数值为20%造成伤害。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_nothl_sigil_attack_speed_lifesteal",
				"rows": [
					{
						"label": "灵魂攻击速度",
						"tiers": [
							"0",
							"0",
							"25",
							"30"
						]
					},
					{
						"label": "灵魂吸血",
						"tiers": [
							"0",
							"0",
							"9%",
							"12%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.3,
		"globalSample": 6,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_sunburst_quiver",
		"name": "旭日箭袋",
		"img": "/events/mili/souvenirs/sunburst_quiver.webp",
		"cost": 4000,
		"effect": "太阳金辉可在1级时学习，且最高等级+1。施放太阳金辉后，在持续时间内，米拉娜及其友军的攻击将带有50%的天界箭袋额外魔法伤害和物品威力加成。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_sunburst_quiver_charges",
				"rows": [
					{
						"label": "箭袋加成",
						"tiers": [
							"0",
							"0",
							"20%",
							"30%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.3,
		"globalSample": 6,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_spiteblood_gland",
		"name": "怨血腺体",
		"img": "/events/mili/souvenirs/spiteblood_gland.webp",
		"cost": 4000,
		"effect": "恶性瘟疫可在1级时学习，且最高等级+1。每隔6秒，当剧毒术士在2秒内损失超过30%最大生命值，会将恶性瘟疫传播给攻击者。该瘟疫会造成50%的冲击伤害和每秒伤害。恶性瘟疫作用下的敌人对剧毒术士造成的伤害降低20%。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_spiteblood_gland_plague_damage_pct",
				"rows": [
					{
						"label": "瘟疫伤害",
						"tiers": [
							"0",
							"0",
							"4%",
							"6%"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_spiteblood_gland_health_loss_pct",
				"rows": [
					{
						"label": "生命损失临界值",
						"tiers": [
							"0",
							"0",
							"-2%",
							"-4%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.3,
		"globalSample": 6,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_aviators_radio",
		"name": "飞行员电台",
		"img": "/events/mili/souvenirs/aviators_radio.webp",
		"cost": 4000,
		"effect": "召唤飞弹可在1级时学习。当追踪导弹击中目标，会在目标位置召唤一次召唤飞弹打击，其伤害和减速持续时间为正常的75%。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_aviators_radio_power",
				"rows": [
					{
						"label": "召唤飞弹威力",
						"tiers": [
							"0",
							"0",
							"30%",
							"40%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.3,
		"globalSample": 5,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_executioners_whetstone",
		"name": "刽子手的磨刀石",
		"img": "/events/mili/souvenirs/executioners_whetstone.webp",
		"cost": 4000,
		"effect": "斧王每次使用淘汰之刃击杀小兵就能使下次在队长或首领附近落下的淘汰之刃增加25点纯粹伤害。该次淘汰之刃会对击中的每个敌人都造成额外伤害。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_executioners_whetstone_damage_per_creep",
				"rows": [
					{
						"label": "每个小兵提供伤害",
						"tiers": [
							"0",
							"0",
							"10",
							"20"
						]
					}
				]
			}
		],
		"globalPickRate": 0.3,
		"globalSample": 5,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_reverberating_gloves",
		"name": "回荡手套",
		"img": "/events/mili/souvenirs/reverberating_gloves.webp",
		"cost": 4000,
		"effect": "共鸣脉冲的护盾存在期间，虚无之灵获得等同于50%护盾全额数值的攻击速度，即使护盾受到了若干伤害。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_reverberating_gloves_attack_speed_pct",
				"rows": [
					{
						"label": "护盾转为攻击速度",
						"tiers": [
							"0",
							"0",
							"25%",
							"50%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.3,
		"globalSample": 5,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_cluster_charge",
		"name": "集束电荷",
		"img": "/events/mili/souvenirs/cluster_charge.webp",
		"cost": 4000,
		"effect": "粘性炸弹爆炸时会额外释放2个粘性炸弹，每个造成的伤害减少50%。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_cluster_charge_bombs",
				"rows": [
					{
						"label": "额外炸弹数量",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		],
		"globalPickRate": 0.3,
		"globalSample": 5,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_sharp_shredders",
		"name": "利爪撕碎者",
		"img": "/events/mili/souvenirs/sharp_shredders.webp",
		"cost": 4000,
		"effect": "超强力量生效时，击杀敌人会刷新超强力量的持续时间，并使其获得1次超强力量额外攻击。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_sharp_shredders_base_stacks",
				"rows": [
					{
						"label": "额外攻击次数",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		],
		"globalPickRate": 0.3,
		"globalSample": 5,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_fatespinners_threads",
		"name": "命运纺织者的丝线",
		"img": "/events/mili/souvenirs/fatespinners_threads.webp",
		"cost": 4000,
		"effect": "命运敕令减免的伤害也会以300%减免数值作为魔法伤害反弹给该友军900范围内所有敌人。涤罪之焰的伤害会以平常伤害减免量进行反弹，而不是全额伤害。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_fatespinners_threads_reflect_damage_pct",
				"rows": [
					{
						"label": "反弹伤害",
						"tiers": [
							"0",
							"50%",
							"100%",
							"150%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.3,
		"globalSample": 5,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_adepts_talon",
		"name": "能手之爪",
		"img": "/events/mili/souvenirs/adepts_talon.webp",
		"cost": 4000,
		"effect": "翔影之钗可以招架任何类型的伤害。触发招架标记的攻击拥有50%的吸血。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_adepts_talon_lifesteal",
				"rows": [
					{
						"label": "招架标记吸血",
						"tiers": [
							"0",
							"0",
							"30%",
							"45%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.3,
		"globalSample": 5,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_prayer_beads",
		"name": "念珠",
		"img": "/events/mili/souvenirs/prayer_beads.webp",
		"cost": 4000,
		"effect": "查克拉魔法额外影响1个英雄。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_prayer_beads_additional_heroes",
				"rows": [
					{
						"label": "额外英雄数量",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		],
		"globalPickRate": 0.3,
		"globalSample": 5,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_sunbreeze_twine",
		"name": "晴风细绳",
		"img": "/events/mili/souvenirs/sunbreeze_twine.webp",
		"cost": 4000,
		"effect": "束缚击每击中一个目标（包括主目标），风行者都会获得20%伤害增强，持续8秒。非英雄单位和树木提供10%加成效果。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_sunbreeze_twine_buff_duration",
				"rows": [
					{
						"label": "效果持续时间",
						"tiers": [
							"0",
							"0",
							"2",
							"3"
						]
					}
				]
			}
		],
		"globalPickRate": 0.3,
		"globalSample": 5,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_sea_legs",
		"name": "深海之足",
		"img": "/events/mili/souvenirs/sea_legs.webp",
		"cost": 4000,
		"effect": "在X标记作用下，每移动300距离都会在所在位置召唤一次洪流，造成其75%的伤害。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_sea_legs_power",
				"rows": [
					{
						"label": "洪流伤害",
						"tiers": [
							"0",
							"0",
							"40%",
							"60%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.3,
		"globalSample": 5,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_red_mist_war_drum",
		"name": "血腥战旗",
		"img": "/events/mili/souvenirs/red_mist_war_drum.webp",
		"cost": 4000,
		"effect": "狂战士之吼会在斧王周围持续生效7秒，嘲讽靠近他的敌人。每嘲讽一名新的敌人，持续时间延长0.1秒，并且斧王获得0.5点额外护甲。被嘲讽敌人的攻击计为反击螺旋的2次攻击。额外持续时间最高为200%基础持续时间。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_red_mist_war_drum_active_duration",
				"rows": [
					{
						"label": "主动效果持续时间",
						"tiers": [
							"0",
							"0",
							"2",
							"3"
						]
					},
					{
						"label": "每次嘲讽增加护甲",
						"tiers": [
							"0",
							"0",
							"0.4",
							"0.5"
						]
					}
				]
			}
		],
		"globalPickRate": 0.3,
		"globalSample": 5,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_curse_whistle",
		"name": "诅咒口哨",
		"img": "/events/mili/souvenirs/curse_whistle.webp",
		"cost": 4000,
		"effect": "被舒格斯尖啸击中的友军会受到等同于尖啸伤害的治疗，并获得40%物理和魔法吸血，持续3秒。小贝在舒格斯尖啸期间也拥有吸血的增益效果。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_curse_whistle_lifesteal_pct",
				"rows": [
					{
						"label": "物理和魔法吸血",
						"tiers": [
							"0",
							"0",
							"5%",
							"10%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.3,
		"globalSample": 5,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_porters_gauntlets",
		"name": "搬运工护手",
		"img": "/events/mili/souvenirs/porters_gauntlets.webp",
		"cost": 4000,
		"effect": "过肩摔会抓住目标附近250范围内的所有单位，并将它们举过头顶，最多持续4秒。举起期间，过肩摔会被投掷取代，可将所有被举起的单位投向最远为过肩摔投掷距离 + 600的地点，对落点区域内的敌人造成过肩摔的伤害，每个被投掷的敌人额外造成20点伤害，并附带过肩摔的减速效果。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_porters_gauntlets_grab_radius_throw_range",
				"rows": [
					{
						"label": "抓取范围",
						"tiers": [
							"0",
							"0",
							"100",
							"150"
						]
					},
					{
						"label": "额外投掷距离",
						"tiers": [
							"0",
							"0",
							"200",
							"300"
						]
					},
					{
						"label": "每个投掷敌人提供伤害",
						"tiers": [
							"0",
							"0",
							"10",
							"20"
						]
					}
				]
			}
		],
		"globalPickRate": 0.2,
		"globalSample": 4,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_heavy_dice",
		"name": "沉重骰子",
		"img": "/events/mili/souvenirs/heavy_dice.webp",
		"cost": 4000,
		"effect": "巨力重击会治疗裂魂人相当于其造成伤害65%的生命值。巨力重击结束时，有等同于75%巨力重击触发几率的几率再次重击同个单位。这个效果可以无限连锁。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_heavy_dice_chance",
				"rows": [
					{
						"label": "再次重击几率",
						"tiers": [
							"0",
							"0",
							"15%",
							"20%"
						]
					},
					{
						"label": "重击吸血",
						"tiers": [
							"0",
							"0",
							"10%",
							"20%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.2,
		"globalSample": 4,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_dezun_charm",
		"name": "德尊护符",
		"img": "/events/mili/souvenirs/dezun_charm.webp",
		"cost": 4000,
		"effect": "暗影波治疗友军时，还会使他们获得物理护盾，数值等同于编织层数的10倍，持续6秒。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_dezun_charm_barrier",
				"rows": [
					{
						"label": "每层编织护盾",
						"tiers": [
							"0",
							"0",
							"6",
							"8"
						]
					}
				]
			}
		],
		"globalPickRate": 0.2,
		"globalSample": 4,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_sun_beam",
		"name": "夺目之羽",
		"img": "/events/mili/souvenirs/sun_beam.webp",
		"cost": 3600,
		"effect": "施放单位目标技能会在面朝的方向施放一束1000距离的光束，造成60 + 100%力量值的每秒魔法伤害，并且每秒治疗友军30 + 50%自身力量值的生命。光束持续3秒，拥有7秒冷却时间。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_sun_beam_damage",
				"rows": [
					{
						"label": "光束持续时间",
						"tiers": [
							"0",
							"0",
							"2",
							"3"
						]
					},
					{
						"label": "每秒伤害",
						"tiers": [
							"0",
							"0",
							"40",
							"60"
						]
					},
					{
						"label": "每秒治疗量",
						"tiers": [
							"0",
							"0",
							"20",
							"30"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_sun_beam_heal",
				"rows": [
					{
						"label": "力量转为伤害",
						"tiers": [
							"0",
							"0",
							"40%",
							"60%"
						]
					},
					{
						"label": "力量转为治疗",
						"tiers": [
							"0",
							"0",
							"20%",
							"30%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.2,
		"globalSample": 4,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_pulsar_explosion",
		"name": "脉冲星爆炸",
		"img": "/events/mili/souvenirs/pulsar_explosion.webp",
		"cost": 4000,
		"effect": "天光现世可在1级时学习，且最高等级+1。破晓辰星使用天光现世降落时，会向所有方向发射8把上界重锤。每把重锤会在地面停留1秒，然后返回至破晓辰星，并留下炽烈之径。降落时还会将辰星破晓的叠加层数上限变为双倍，并保持8秒。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_pulsar_explosion_break_of_dawn_duration",
				"rows": [
					{
						"label": "重锤数量",
						"tiers": [
							"0",
							"0",
							"2",
							"4"
						]
					},
					{
						"label": "辰星破晓保持时间",
						"tiers": [
							"0",
							"0",
							"4",
							"6"
						]
					}
				]
			}
		],
		"globalPickRate": 0.2,
		"globalSample": 4,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_celestial_saddle",
		"name": "天界鞍座",
		"img": "/events/mili/souvenirs/celestial_saddle.webp",
		"cost": 4000,
		"effect": "冲击波击中的敌人会受到炎阳之缚的效果，持续4秒。被冲击波击中的敌人获得20%移动速度，持续4秒。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_celestial_saddle_solar_bind_duration",
				"rows": [
					{
						"label": "炎阳之缚持续时间",
						"tiers": [
							"0",
							"0",
							"1.5",
							"2"
						]
					},
					{
						"label": "移动速度持续时间",
						"tiers": [
							"0",
							"0",
							"1.5",
							"2"
						]
					}
				]
			}
		],
		"globalPickRate": 0.2,
		"globalSample": 4,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_planeshifting_gauntlets",
		"name": "位面转移护手",
		"img": "/events/mili/souvenirs/planeshifting_gauntlets.webp",
		"cost": 4000,
		"effect": "幽冥一击可在1级时学习，且最高等级+1。施放幽冥一击后，裂魂人会进入虚无状态，持续6秒，并获得95攻击速度、95移动速度，以及35%的随机效果触发几率提升。虚无状态下他仍可以攻击。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_planeshifting_gauntlets_attack_speed",
				"rows": [
					{
						"label": "虚无持续时间",
						"tiers": [
							"0",
							"0",
							"0.5",
							"1"
						]
					},
					{
						"label": "攻击速度",
						"tiers": [
							"0",
							"0",
							"50",
							"75"
						]
					},
					{
						"label": "移动速度",
						"tiers": [
							"0",
							"0",
							"50",
							"75"
						]
					}
				]
			}
		],
		"globalPickRate": 0.2,
		"globalSample": 4,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_pyromancers_flint",
		"name": "织焰者的火花",
		"img": "/events/mili/souvenirs/pyromancers_flint.webp",
		"cost": 4000,
		"effect": "每当神谕者施放其他技能，还会施放90%威力的涤罪之焰。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_pyromancers_flint_efficacy_pct",
				"rows": [
					{
						"label": "涤罪之焰威力",
						"tiers": [
							"0",
							"20%",
							"30%",
							"40%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.2,
		"globalSample": 4,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_damathryx_belt",
		"name": "达玛瑞克斯的腰带",
		"img": "/events/mili/souvenirs/damathryx_belt.webp",
		"cost": 4000,
		"effect": "奔腾作用下的单位每移动10距离都会治疗1点生命。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_damathryx_belt_heal",
				"rows": [
					{
						"label": "治疗量",
						"tiers": [
							"0",
							"0",
							"0.5",
							"1"
						]
					}
				]
			}
		],
		"globalPickRate": 0.2,
		"globalSample": 3,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_stomping_metronome",
		"name": "跺脚节拍器",
		"img": "/events/mili/souvenirs/stomping_metronome.webp",
		"cost": 4000,
		"effect": "两栖狂想曲可在1级学习，且最高等级+1。每当朗戈在两栖狂想曲期间踩着节拍命中一首歌曲，就会向400范围内的一个随机敌人发射一个单次的蛙力千钧，造成30%蛙力千钧伤害。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_stomping_metronome_frogstomp_damage_pct",
				"rows": [
					{
						"label": "蛙力千钧伤害",
						"tiers": [
							"0",
							"0",
							"10%",
							"20%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.2,
		"globalSample": 3,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_chilling_cane",
		"name": "极寒手杖",
		"img": "/events/mili/souvenirs/chilling_cane.webp",
		"cost": 4000,
		"effect": "学会奥术光环后，获得一个开关技能。开启后，水晶室女的技能消耗的魔法增加20%，但造成的伤害提升 20%。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_chilling_cane_mana_damage",
				"rows": [
					{
						"label": "额外伤害",
						"tiers": [
							"0",
							"0",
							"10%",
							"15%"
						]
					},
					{
						"label": "额外魔法消耗",
						"tiers": [
							"0",
							"0",
							"10%",
							"15%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.2,
		"globalSample": 3,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_wheel_of_fortune",
		"name": "命运之轮",
		"img": "/events/mili/souvenirs/wheel_of_fortune.webp",
		"cost": 4000,
		"effect": "气运之末拥有35%几率致命一击，对所有击中的敌人造成400%伤害。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_wheel_of_fortune_crit_multiplier",
				"rows": [
					{
						"label": "致命一击伤害",
						"tiers": [
							"0",
							"100%",
							"150%",
							"200%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.2,
		"globalSample": 3,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_runic_infusion",
		"name": "神符宝库",
		"img": "/events/mili/souvenirs/runic_infusion.webp",
		"cost": 3600,
		"effect": "每关开始时还有每50秒都会获得一个100%威力随机强化神符。",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_runic_infusion_interval",
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"0",
							"0",
							"14",
							"20"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_runic_infusion_effectiveness",
				"rows": [
					{
						"label": "神符威力",
						"tiers": [
							"0",
							"0",
							"25%",
							"35%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.2,
		"globalSample": 3,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_sanctified_shroud",
		"name": "神圣法衣",
		"img": "/events/mili/souvenirs/sanctified_shroud.webp",
		"cost": 4000,
		"effect": "致盲之光使其作用范围内的友军获得护盾，抵挡等同于75%致盲之光丢失几率的所有伤害。护盾的持续时间为致盲之光减益效果持续时间的150%。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_sanctified_shroud_evasion_pct",
				"rows": [
					{
						"label": "伤害转为护盾",
						"tiers": [
							"0",
							"0",
							"15%",
							"20%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.2,
		"globalSample": 3,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_frogling_flippers",
		"name": "蛙仔脚蹼",
		"img": "/events/mili/souvenirs/frogling_flippers.webp",
		"cost": 4000,
		"effect": "朗戈每拥有2点力量，蛙力千钧造成的伤害增加1%。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_frogling_flippers_damage_pct_per_strength_step",
				"rows": [
					{
						"label": "每次践踏伤害",
						"tiers": [
							"0",
							"0",
							"0.5%",
							"1%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.2,
		"globalSample": 3,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_moonlit_fletching",
		"name": "月光箭羽",
		"img": "/events/mili/souvenirs/moonlit_fletching.webp",
		"cost": 4000,
		"effect": "使用月神之箭击杀队长或首领会使月神之箭的伤害永久提升4%。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_moonlit_fletching_chance",
				"rows": [
					{
						"label": "每次击杀提升伤害",
						"tiers": [
							"0",
							"0",
							"2%",
							"3%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.2,
		"globalSample": 3,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_miasma_fang",
		"name": "瘴毒之牙",
		"img": "/events/mili/souvenirs/miasma_fang.webp",
		"cost": 4000,
		"effect": "每隔5秒，瘴气作用下的敌人阵亡时，会在其死亡位置向外扩散一圈500范围的剧毒新星。碰到的敌人会受到等同于瘴气每次伤害的每秒魔法伤害，并失去15%魔法抗性，持续7秒。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_miasma_fang_magic_resist_reduction",
				"rows": [
					{
						"label": "魔法抗性降低",
						"tiers": [
							"0",
							"0",
							"10%",
							"15%"
						]
					},
					{
						"label": "冷却时间降低",
						"tiers": [
							"0",
							"0",
							"20",
							"30"
						]
					}
				]
			}
		],
		"globalPickRate": 0.2,
		"globalSample": 3,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_shukuchi",
		"name": "织机卫士的护腿",
		"img": "/events/mili/souvenirs/shukuchi.webp",
		"cost": 3600,
		"effect": "按下中立物品按键，获得最大移动速度并且变为隐身，持续4秒。穿过单位时对每个碰到的敌人造成150点魔法伤害。冷却时间：9秒",
		"flex": true,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_shukuchi_damage",
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"0",
							"0",
							"150",
							"300"
						]
					}
				]
			},
			{
				"id": "item_dark_carnival_affix_relic_shukuchi_duration",
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"0",
							"0",
							"1.5",
							"2"
						]
					}
				]
			}
		],
		"globalPickRate": 0.2,
		"globalSample": 3,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_sugarsnaps",
		"name": "翻糖饼干",
		"img": "/events/mili/souvenirs/sugarsnaps.webp",
		"cost": 4000,
		"effect": "龙炎饼干的撞击伤害提升，数值为电炎绝手力量的50%，并且会治疗其目标，治疗量等同于饼干的撞击伤害。落地后，目标获得40%移动速度，持续2秒。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_sugarsnaps_movement_speed_duration",
				"rows": [
					{
						"label": "移动速度加成",
						"tiers": [
							"0",
							"0",
							"20%",
							"30%"
						]
					},
					{
						"label": "持续时间",
						"tiers": [
							"0",
							"0",
							"1",
							"1.5"
						]
					},
					{
						"label": "力量转为伤害",
						"tiers": [
							"0",
							"0",
							"25%",
							"50%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.1,
		"globalSample": 2,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_gravediggers_cloak",
		"name": "掘墓人斗篷",
		"img": "/events/mili/souvenirs/gravediggers_cloak.webp",
		"cost": 4000,
		"effect": "处于薄葬下的单位击杀敌方单位就会治疗1%自身最大生命值。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_gravediggers_cloak_heal",
				"rows": [
					{
						"label": "每次击杀最大生命值治疗",
						"tiers": [
							"0",
							"0",
							"0.5%",
							"1%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.1,
		"globalSample": 2,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_frosty_locket",
		"name": "霜冻吊坠",
		"img": "/events/mili/souvenirs/frosty_locket.webp",
		"cost": 4000,
		"effect": "冰霜新星拥有全地图施法距离。冰霜新星范围内的友军会获得本次施法的冰川护体+冰霜新星65%伤害的护盾。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_frosty_locket_damage",
				"rows": [
					{
						"label": "伤害转为护盾",
						"tiers": [
							"0",
							"0",
							"25%",
							"50%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.1,
		"globalSample": 2,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_squirrel_scope",
		"name": "松鼠瞄准镜",
		"img": "/events/mili/souvenirs/squirrel_scope.webp",
		"cost": 4000,
		"effect": "一箭穿心可在1级时学习，最高等级+1，而且消耗的魔法减少50%。使用一箭穿心击杀敌方队长会刷新其冷却时间，并永久获得2%技能增强，每关最高为5名队长。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_squirrel_scope_spell_amp",
				"rows": [
					{
						"label": "每个队长技能增强",
						"tiers": [
							"0",
							"0",
							"1%",
							"2%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.1,
		"globalSample": 2,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_shadowhawks_charm",
		"name": "隼影护符",
		"img": "/events/mili/souvenirs/shadowhawks_charm.webp",
		"cost": 4000,
		"effect": "渡鸦之纱可在1级时学习，且最高等级+1。渡鸦之纱在扩散时还会给予友军其加成。触发标记会使凯冷却时间最长的技能及其相对技能的冷却时间减少4秒，并提供4秒渡鸦之纱隐身。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_shadowhawks_charm_cooldown_reduction",
				"rows": [
					{
						"label": "冷却时间减少",
						"tiers": [
							"0",
							"0",
							"2",
							"3"
						]
					},
					{
						"label": "隐身持续时间",
						"tiers": [
							"0",
							"0",
							"2",
							"3"
						]
					}
				]
			}
		],
		"globalPickRate": 0.1,
		"globalSample": 2,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_whirlwind_rig",
		"name": "旋风装置",
		"img": "/events/mili/souvenirs/whirlwind_rig.webp",
		"cost": 4000,
		"effect": "伐木锯链在钩中目标时会以65%的威力触发死亡旋风，伐木机到达目标位置时会再次触发。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_whirlwind_rig_whirling_death_pct",
				"rows": [
					{
						"label": "死亡旋风威力",
						"tiers": [
							"0",
							"0",
							"20%",
							"40%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.1,
		"globalSample": 2,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_bloody_stew",
		"name": "血腥浓汤",
		"img": "/events/mili/souvenirs/bloody_stew.webp",
		"cost": 4000,
		"effect": "战斗饥渴的治疗和吸血还会使作用下单位600范围内的友军以50%的威力回复生命值。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_bloody_stew_ally_heal_pct",
				"rows": [
					{
						"label": "友军治疗威力",
						"tiers": [
							"0",
							"0",
							"20%",
							"30%"
						]
					},
					{
						"label": "友军治疗范围",
						"tiers": [
							"0",
							"0",
							"100",
							"150"
						]
					}
				]
			}
		],
		"globalPickRate": 0.1,
		"globalSample": 2,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_moonstrider_saddle",
		"name": "月行者鞍座",
		"img": "/events/mili/souvenirs/moonstrider_saddle.webp",
		"cost": 4000,
		"effect": "米拉娜在跳跃期间免疫减益效果和伤害。她落地时，附近300范围内的友军也会获得跳跃的加成效果，并且米拉娜和那些友军都会在跳跃的加成持续时间内获得月之暗面和20%魔法抗性。月之暗面的隐身效果拥有1秒渐隐延迟。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_moonstrider_saddle_magic_resistance",
				"rows": [
					{
						"label": "魔法抗性加成",
						"tiers": [
							"0",
							"0",
							"8%",
							"12%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.1,
		"globalSample": 2,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_dirty_claws",
		"name": "脏脏利爪",
		"img": "/events/mili/souvenirs/dirty_claws.webp",
		"cost": 4000,
		"effect": "震撼大地对其造成伤害的每个敌人施加2层怒意狂击，然后造成等同于该敌人怒意狂击额外伤害的魔法伤害。震撼大地拥有50%技能吸血。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_dirty_claws_stacks_applied",
				"rows": [
					{
						"label": "怒意狂击叠加层数",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					},
					{
						"label": "震撼大地技能吸血",
						"tiers": [
							"0",
							"0",
							"20%",
							"30%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.1,
		"globalSample": 2,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_bombastic_ordnance",
		"name": "爆炸性军械",
		"img": "/events/mili/souvenirs/bombastic_ordnance.webp",
		"cost": 4000,
		"effect": "感应地雷可在1级时学习，且最高等级+1。当工程师走到距离他的任意一枚感应地雷50范围内，地雷会立即引爆，将他向前击飞450。爆炸范围为正常的100%，被波及的敌人会被击退350距离。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_bombastic_ordnance_aoe",
				"rows": [
					{
						"label": "爆炸范围",
						"tiers": [
							"0",
							"0",
							"40%",
							"60%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.1,
		"globalSample": 1,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_rocket_rig",
		"name": "火箭装置",
		"img": "/events/mili/souvenirs/rocket_rig.webp",
		"cost": 4000,
		"effect": "火箭弹幕的持续时间延长1.5秒。火箭弹幕变为可对友军或地面目标施放，施法距离为815。以友军为目标时，该友军会发射弹幕。以地面为目标时，会部署一座发射弹幕的炮塔，且该炮塔对敌人无敌。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_rocket_rig_duration",
				"rows": [
					{
						"label": "额外持续时间",
						"tiers": [
							"0",
							"0",
							"0.5",
							"1"
						]
					}
				]
			}
		],
		"globalPickRate": 0.1,
		"globalSample": 1,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_kraws_old_faithful",
		"name": "克洛的老伙计",
		"img": "/events/mili/souvenirs/kraws_old_faithful.webp",
		"cost": 4000,
		"effect": "猛禽之舞可在1级时学习。制敌爪钩的攻击具有100%的吸血。施放制敌爪钩时，会在起始位置、每移动动250距离和落地点留下一个镜像。1秒后，每个镜像会释放一次猛禽之舞的打击，其范围为正常的25%，伤害为100%。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_kraws_old_faithful_slash",
				"rows": [
					{
						"label": "制敌爪钩吸血",
						"tiers": [
							"0",
							"0",
							"20%",
							"30%"
						]
					},
					{
						"label": "猛禽之舞范围",
						"tiers": [
							"0",
							"0",
							"25%",
							"50%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.1,
		"globalSample": 1,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_quantum_knuckles",
		"name": "量子指套",
		"img": "/events/mili/souvenirs/quantum_knuckles.webp",
		"cost": 4000,
		"effect": "真空每牵引一个敌人都会获得4点智力，持续15秒。生效期间，你的攻击会造成分裂，分裂伤害为其伤害的40%，范围为真空范围的125%。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_quantum_knuckles_int",
				"rows": [
					{
						"label": "每个敌人提供智力",
						"tiers": [
							"0",
							"0",
							"2",
							"3"
						]
					},
					{
						"label": "分裂",
						"tiers": [
							"0",
							"0",
							"20%",
							"30%"
						]
					}
				]
			}
		],
		"globalPickRate": 0.1,
		"globalSample": 1,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_lifeline_chain",
		"name": "生命锯链",
		"img": "/events/mili/souvenirs/lifeline_chain.webp",
		"cost": 4000,
		"effect": "施放伐木锯链会使伐木机获得等同于125%伐木机伤害的护盾，持续13秒。另外伐木锯链能以友方英雄为目标，使他们也获得护盾。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_lifeline_chain_barrier",
				"rows": [
					{
						"label": "护盾强度",
						"tiers": [
							"0",
							"0",
							"25%",
							"50%"
						]
					},
					{
						"label": "护盾持续时间",
						"tiers": [
							"0",
							"0",
							"3",
							"5"
						]
					}
				]
			}
		],
		"globalPickRate": 0.1,
		"globalSample": 1,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_bottomless_gullet",
		"name": "无底食道",
		"img": "/events/mili/souvenirs/bottomless_gullet.webp",
		"cost": 4000,
		"effect": "动人之舐击杀主目标后，朗戈永久获得0.7点力量（队长为4倍），并且获得抵挡全类型伤害的护盾，等同于5倍自身力量值，持续10秒。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_bottomless_gullet_strength_per_kill_barrier_strength_multiplier",
				"rows": [
					{
						"label": "每次击杀力量",
						"tiers": [
							"0",
							"0",
							"0.25",
							"0.5"
						]
					},
					{
						"label": "护盾力量倍数",
						"tiers": [
							"0",
							"0",
							"2.5",
							"5"
						]
					}
				]
			}
		],
		"globalPickRate": 0.1,
		"globalSample": 1,
		"globalTotal": 1745
	},
	{
		"key": "item_dark_carnival_relic_nesting_urn",
		"name": "巢居之瓮",
		"img": "/events/mili/souvenirs/nesting_urn.webp",
		"cost": 4000,
		"effect": "施放瘟疫守卫会吸收200范围内其他瘟疫守卫，变为更大的瘟疫守卫，持续时间刷新，生命值为最大生命值总计的85%，攻击力为攻击力总计的85%。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_nesting_urn_health_pct_damage_pct",
				"rows": [
					{
						"label": "总生命值",
						"tiers": [
							"0",
							"0",
							"2%",
							"4%"
						]
					},
					{
						"label": "总攻击力",
						"tiers": [
							"0",
							"0",
							"2%",
							"4%"
						]
					}
				]
			}
		],
		"globalPickRate": null,
		"globalSample": null,
		"globalTotal": null
	},
	{
		"key": "item_dark_carnival_relic_monkeys_paw",
		"name": "猴爪",
		"img": "/events/mili/souvenirs/monkeys_paw.webp",
		"cost": 3600,
		"effect": "获得丛林之舞和乾坤之跃的技能，让你能够跃上树梢，突袭下方的敌人。",
		"flex": false,
		"disabled": true,
		"upgrades": [],
		"globalPickRate": null,
		"globalSample": null,
		"globalTotal": null
	},
	{
		"key": "item_dark_carnival_relic_swan_song_score",
		"name": "绝唱乐谱",
		"img": "/events/mili/souvenirs/swan_song_score.webp",
		"cost": 4000,
		"effect": "因灵呱一闪伤害阵亡的敌人，若仍有剩余伤害，则会发生爆炸，对350范围内的敌人造成50%剩余伤害。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_swan_song_score_explosion_pct",
				"rows": [
					{
						"label": "造成剩余伤害",
						"tiers": [
							"0",
							"0",
							"20%",
							"30%"
						]
					}
				]
			}
		],
		"globalPickRate": null,
		"globalSample": null,
		"globalTotal": null
	},
	{
		"key": "item_dark_carnival_relic_medic_spring",
		"name": "医疗弹簧",
		"img": "/events/mili/souvenirs/medic_spring.webp",
		"cost": 4000,
		"effect": "爆破起飞！获得400施法距离。施放爆破起飞！时，右键点击300范围内的友方英雄可以将其装入，或者友军右键点击工程师可以登上去。使用发射可以提前结束蓄力。装入的友军会随他一同移动。他落地时，工程师、携带的友军和爆炸范围内的友军受到50%爆破起飞！伤害的治疗。",
		"flex": false,
		"disabled": false,
		"upgrades": [
			{
				"id": "item_dark_carnival_affix_relic_medic_spring_heal",
				"rows": [
					{
						"label": "治疗",
						"tiers": [
							"0",
							"0",
							"25%",
							"50%"
						]
					},
					{
						"label": "爆破起飞！额外施法距离",
						"tiers": [
							"0",
							"0",
							"200",
							"400"
						]
					}
				]
			}
		],
		"globalPickRate": null,
		"globalSample": null,
		"globalTotal": null
	},
	{
		"key": "item_dark_carnival_relic_riftshadow_crystal",
		"name": "影墟水晶",
		"img": "/events/mili/souvenirs/riftshadow_crystal.webp",
		"cost": 4000,
		"effect": "获得一个自己的克隆体。克隆体会携带你的物品、纪念品和强化的复制品，并拥有你70%的最大生命值。你们中任何一人死亡，双方都会死亡。",
		"flex": false,
		"disabled": true,
		"upgrades": [],
		"globalPickRate": null,
		"globalSample": null,
		"globalTotal": null
	}
];

export const MILI_TOP_SOUVENIRS: readonly MiliSouvenirPick[] = [
	{
		"key": "item_dark_carnival_relic_spread_shooter",
		"pickRate": 4.5,
		"sample": 78,
		"total": 1745
	},
	{
		"key": "item_dark_carnival_relic_deploy_turrets",
		"pickRate": 4.4,
		"sample": 77,
		"total": 1745
	},
	{
		"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
		"pickRate": 4.2,
		"sample": 73,
		"total": 1745
	},
	{
		"key": "item_dark_carnival_relic_side_gunner",
		"pickRate": 4.1,
		"sample": 71,
		"total": 1745
	},
	{
		"key": "item_dark_carnival_relic_berserkers_blood",
		"pickRate": 3.8,
		"sample": 67,
		"total": 1745
	},
	{
		"key": "item_dark_carnival_relic_moon_glaive",
		"pickRate": 3.7,
		"sample": 65,
		"total": 1745
	},
	{
		"key": "item_dark_carnival_relic_shopkeepers_favor",
		"pickRate": 3.5,
		"sample": 61,
		"total": 1745
	},
	{
		"key": "item_dark_carnival_relic_gatling_core",
		"pickRate": 3.4,
		"sample": 60,
		"total": 1745
	},
	{
		"key": "item_dark_carnival_relic_goblins_greed",
		"pickRate": 3.4,
		"sample": 60,
		"total": 1745
	},
	{
		"key": "item_dark_carnival_relic_colosseum",
		"pickRate": 3.3,
		"sample": 57,
		"total": 1745
	},
	{
		"key": "item_dark_carnival_relic_nishai_totem",
		"pickRate": 3.3,
		"sample": 57,
		"total": 1745
	},
	{
		"key": "item_dark_carnival_relic_eldwurms_heart",
		"pickRate": 3.3,
		"sample": 57,
		"total": 1745
	}
];

export const MILI_GENERIC_AUGMENTS: readonly MiliGenericAugment[] = [
	{
		"id": "item_dark_carnival_affix_support_all",
		"rawKey": "support_all",
		"name": "强化增幅",
		"rows": [
			{
				"label": "强化威力",
				"tiers": [
					"0",
					"15%",
					"25%",
					"35%"
				]
			}
		],
		"pickRate": 71.2,
		"sample": 1243,
		"total": 1745
	},
	{
		"id": "item_dark_carnival_affix_item_stat_bonus",
		"rawKey": "item_stat_bonus",
		"name": "物品基础属性",
		"rows": [
			{
				"label": "属性和被动加成",
				"tiers": [
					"25%",
					"50%",
					"75%",
					"100%"
				]
			}
		],
		"pickRate": 52.1,
		"sample": 909,
		"total": 1745
	},
	{
		"id": "item_dark_carnival_affix_item_active_bonus",
		"rawKey": "item_active_bonus",
		"name": "物品主动技能",
		"rows": [
			{
				"label": "主动技能加成",
				"tiers": [
					"30%",
					"55%",
					"80%",
					"105%"
				]
			}
		],
		"pickRate": 17.4,
		"sample": 303,
		"total": 1745
	},
	{
		"id": "item_dark_carnival_affix_item_extra_charge",
		"rawKey": "item_extra_charge",
		"name": "物品额外充能",
		"rows": [
			{
				"label": "额外充能次数",
				"tiers": [
					"0",
					"0",
					"0",
					"1"
				]
			}
		],
		"pickRate": 14.1,
		"sample": 246,
		"total": 1745
	},
	{
		"id": "item_dark_carnival_affix_support_adjacent",
		"rawKey": "support_adjacent",
		"name": "相邻增幅",
		"rows": [
			{
				"label": "相邻强化威力",
				"tiers": [
					"25%",
					"50%",
					"75%",
					"100%"
				]
			}
		],
		"pickRate": 0,
		"sample": 0,
		"total": 1745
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
		},
		"antiques": [
			"item_dc_apex",
			"item_dc_trident",
			"item_dc_ballista",
			"item_necronomicon_4",
			"item_watchers_gaze",
			"item_treads_of_ermacor",
			"item_dc_spell_prism",
			"item_dc_paladin_sword",
			"item_dc_force_boots",
			"item_dc_princes_knife",
			"item_dc_timeless_relic",
			"item_dc_khanda"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_gatling_core",
				"item_dark_carnival_relic_flux_repulsor",
				"item_dark_carnival_relic_double_bubble",
				"item_dark_carnival_relic_blastfire_wraith",
				"item_dark_carnival_relic_attunement_core",
				"item_dark_carnival_relic_kazurai_katana",
				"item_dark_carnival_relic_eldwurms_heart",
				"item_dark_carnival_relic_mark",
				"item_dark_carnival_relic_overload",
				"item_dark_carnival_relic_wisp_spirits",
				"item_dark_carnival_relic_fatal_bonds",
				"item_dark_carnival_relic_caustic_finale",
				"item_dark_carnival_relic_side_gunner",
				"item_dark_carnival_relic_frostbite_skull",
				"item_dark_carnival_relic_old_pebble",
				"item_dark_carnival_relic_deploy_turrets"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_gummy_vitamin",
				"item_dark_carnival_relic_tag_team",
				"item_dark_carnival_relic_froglings",
				"item_dark_carnival_relic_arcane_bolt",
				"item_dark_carnival_relic_veil_of_avernus",
				"item_dark_carnival_relic_clasureme_cloak",
				"item_dark_carnival_relic_death_ward",
				"item_dark_carnival_relic_proximity_mine",
				"item_dark_carnival_relic_chaotic_sacrifice",
				"item_dark_carnival_relic_spectral_prowlers",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_moon_glaive",
				"item_dark_carnival_relic_tether",
				"item_dark_carnival_relic_tailwind"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_blastfire_wraith",
				"pickRate": 60.3,
				"sample": 35,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_double_bubble",
				"pickRate": 19,
				"sample": 11,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_attunement_core",
				"pickRate": 15.5,
				"sample": 9,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_flux_repulsor",
				"pickRate": 12.1,
				"sample": 7,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_gatling_core",
				"pickRate": 10.3,
				"sample": 6,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_side_gunner",
				"pickRate": 8.6,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_caustic_finale",
				"pickRate": 5.2,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_deploy_turrets",
				"pickRate": 5.2,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_eldwurms_heart",
				"pickRate": 5.2,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_kazurai_katana",
				"pickRate": 5.2,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_fatal_bonds",
				"pickRate": 3.4,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_moon_glaive",
				"pickRate": 3.4,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_tailwind",
				"pickRate": 3.4,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_frostbite_skull",
				"pickRate": 1.7,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_goblins_greed",
				"pickRate": 1.7,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_mark",
				"pickRate": 1.7,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_shopkeepers_favor",
				"pickRate": 1.7,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_spectral_prowlers",
				"pickRate": 1.7,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_tag_team",
				"pickRate": 1.7,
				"sample": 1,
				"availability": "flex"
			}
		],
		"augments": [
			{
				"key": "arc_warden_tempest_double_dc_AbilityCooldown_AbilityCastRange",
				"id": "item_dark_carnival_affix_arc_warden_tempest_double_dc_AbilityCooldown_AbilityCastRange",
				"abilityName": "风暴双雄",
				"pickRate": 67.2,
				"sample": 39,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "施法距离",
						"tiers": [
							"75",
							"150",
							"225",
							"300"
						]
					}
				]
			},
			{
				"key": "arc_warden_spark_wraith_dc_spark_damage_base",
				"id": "item_dark_carnival_affix_arc_warden_spark_wraith_dc_spark_damage_base",
				"abilityName": "闪光幽魂",
				"pickRate": 60.3,
				"sample": 35,
				"rows": [
					{
						"label": "额外伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "arc_warden_spark_wraith_dc_damage_radius",
				"id": "item_dark_carnival_affix_arc_warden_spark_wraith_dc_damage_radius",
				"abilityName": "闪光幽魂",
				"pickRate": 50,
				"sample": 29,
				"rows": [
					{
						"label": "幽魂攻击作用范围",
						"tiers": [
							"75",
							"125",
							"175",
							"225"
						]
					},
					{
						"label": "搜寻范围",
						"tiers": [
							"75",
							"125",
							"175",
							"225"
						]
					}
				]
			},
			{
				"key": "arc_warden_magnetic_field_dc_attack_speed_bonus",
				"id": "item_dark_carnival_affix_arc_warden_magnetic_field_dc_attack_speed_bonus",
				"abilityName": "磁场",
				"pickRate": 46.6,
				"sample": 27,
				"rows": [
					{
						"label": "攻击速度加成",
						"tiers": [
							"20",
							"40",
							"60",
							"80"
						]
					}
				]
			},
			{
				"key": "arc_warden_magnetic_field_dc_radius",
				"id": "item_dark_carnival_affix_arc_warden_magnetic_field_dc_radius",
				"abilityName": "磁场",
				"pickRate": 44.8,
				"sample": 26,
				"rows": [
					{
						"label": "范围",
						"tiers": [
							"50",
							"75",
							"100",
							"125"
						]
					},
					{
						"label": "持续时间",
						"tiers": [
							"0.5",
							"1",
							"1.5",
							"2"
						]
					}
				]
			},
			{
				"key": "arc_warden_spark_wraith_dc_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_arc_warden_spark_wraith_dc_AbilityCooldown_AbilityManaCost",
				"abilityName": "闪光幽魂",
				"pickRate": 37.9,
				"sample": 22,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					},
					{
						"label": "减速持续时间",
						"tiers": [
							"0.2",
							"0.3",
							"0.4",
							"0.5"
						]
					}
				]
			},
			{
				"key": "arc_warden_tempest_double_dc_duration",
				"id": "item_dark_carnival_affix_arc_warden_tempest_double_dc_duration",
				"abilityName": "风暴双雄",
				"pickRate": 37.9,
				"sample": 22,
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"0",
							"3",
							"5",
							"7"
						]
					}
				]
			},
			{
				"key": "arc_warden_flux_dc_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_arc_warden_flux_dc_AbilityCooldown_AbilityManaCost",
				"abilityName": "乱流",
				"pickRate": 36.2,
				"sample": 21,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "arc_warden_flux_dc_damage_per_second",
				"id": "item_dark_carnival_affix_arc_warden_flux_dc_damage_per_second",
				"abilityName": "乱流",
				"pickRate": 36.2,
				"sample": 21,
				"rows": [
					{
						"label": "每秒伤害/治疗",
						"tiers": [
							"20",
							"30",
							"40",
							"50"
						]
					}
				]
			},
			{
				"key": "arc_warden_magnetic_field_dc_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_arc_warden_magnetic_field_dc_AbilityCooldown_AbilityManaCost",
				"abilityName": "磁场",
				"pickRate": 36.2,
				"sample": 21,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "arc_warden_summon_runes_dc_rune_duration",
				"id": "item_dark_carnival_affix_arc_warden_summon_runes_dc_rune_duration",
				"abilityName": "神符灌注",
				"pickRate": 34.5,
				"sample": 20,
				"rows": [
					{
						"label": "神符增益持续时间",
						"tiers": [
							"1.5",
							"3",
							"4.5",
							"6"
						]
					}
				]
			},
			{
				"key": "arc_warden_flux_dc_duration",
				"id": "item_dark_carnival_affix_arc_warden_flux_dc_duration",
				"abilityName": "乱流",
				"pickRate": 31,
				"sample": 18,
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"1.5",
							"3",
							"4.5",
							"6"
						]
					}
				]
			},
			{
				"key": "arc_warden_spark_wraith_dc_level",
				"id": "item_dark_carnival_affix_arc_warden_spark_wraith_dc_level",
				"abilityName": "闪光幽魂",
				"pickRate": 20.7,
				"sample": 12,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "arc_warden_magnetic_field_dc_level",
				"id": "item_dark_carnival_affix_arc_warden_magnetic_field_dc_level",
				"abilityName": "磁场",
				"pickRate": 15.5,
				"sample": 9,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "arc_warden_spark_wraith_dc_maximum_targets",
				"id": "item_dark_carnival_affix_arc_warden_spark_wraith_dc_maximum_targets",
				"abilityName": "闪光幽魂",
				"pickRate": 6.9,
				"sample": 4,
				"rows": [
					{
						"label": "幽魂总数",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			},
			{
				"key": "arc_warden_flux_dc_level",
				"id": "item_dark_carnival_affix_arc_warden_flux_dc_level",
				"abilityName": "乱流",
				"pickRate": 5.2,
				"sample": 3,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "arc_warden_summon_runes_dc_num_runes",
				"id": "item_dark_carnival_affix_arc_warden_summon_runes_dc_num_runes",
				"abilityName": "神符灌注",
				"pickRate": 1.7,
				"sample": 1,
				"rows": [
					{
						"label": "神符数量",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_devils_will",
			"item_dc_arcanists_armor",
			"item_dc_apex",
			"item_dc_trident",
			"item_necronomicon_4",
			"item_dc_trickster_cloak",
			"item_dc_telescope",
			"item_wand_of_the_brine",
			"item_dc_spell_prism",
			"item_dc_paladin_sword",
			"item_dc_force_boots",
			"item_dc_timeless_relic"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_celestial_saddle",
				"item_dark_carnival_relic_sanctified_shroud",
				"item_dark_carnival_relic_prayer_beads",
				"item_dark_carnival_relic_wizards_staff",
				"item_dark_carnival_relic_clasureme_cloak",
				"item_dark_carnival_relic_gorgons_gem",
				"item_dark_carnival_relic_stormcrafters_armor",
				"item_dark_carnival_relic_chaotic_sacrifice",
				"item_dark_carnival_relic_arcane_bolt",
				"item_dark_carnival_relic_tether",
				"item_dark_carnival_relic_purification",
				"item_dark_carnival_relic_shadow_wave",
				"item_dark_carnival_relic_veil_of_avernus",
				"item_dark_carnival_relic_frostbite_skull",
				"item_dark_carnival_relic_wisp_spirits",
				"item_dark_carnival_relic_deploy_turrets"
			],
			"flex": [
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_sun_beam",
				"item_dark_carnival_relic_shukuchi",
				"item_dark_carnival_relic_death_ward",
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_overload",
				"item_dark_carnival_relic_fatal_bonds",
				"item_dark_carnival_relic_spectral_prowlers",
				"item_dark_carnival_relic_runic_infusion",
				"item_dark_carnival_relic_curiosity",
				"item_dark_carnival_relic_proximity_mine",
				"item_dark_carnival_relic_healing_ward",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_lightning_hands",
				"item_dark_carnival_relic_whirling_death",
				"item_dark_carnival_relic_caustic_finale",
				"item_dark_carnival_relic_unicycle"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_wizards_staff",
				"pickRate": 65.7,
				"sample": 23,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_deploy_turrets",
				"pickRate": 17.1,
				"sample": 6,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_prayer_beads",
				"pickRate": 14.3,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_celestial_saddle",
				"pickRate": 11.4,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 8.6,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_sanctified_shroud",
				"pickRate": 8.6,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_arcane_bolt",
				"pickRate": 5.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_death_ward",
				"pickRate": 5.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_fatal_bonds",
				"pickRate": 5.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_frostbite_skull",
				"pickRate": 5.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_chaotic_sacrifice",
				"pickRate": 2.9,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_clasureme_cloak",
				"pickRate": 2.9,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_curiosity",
				"pickRate": 2.9,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_gorgons_gem",
				"pickRate": 2.9,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_proximity_mine",
				"pickRate": 2.9,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_tether",
				"pickRate": 2.9,
				"sample": 1,
				"availability": "primary"
			}
		],
		"augments": [
			{
				"key": "keeper_of_the_light_chakra_magic_AbilityCooldown",
				"id": "item_dark_carnival_affix_keeper_of_the_light_chakra_magic_AbilityCooldown",
				"abilityName": "查克拉魔法",
				"pickRate": 71.4,
				"sample": 25,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					}
				]
			},
			{
				"key": "keeper_of_the_light_chakra_magic_cooldown_reduction",
				"id": "item_dark_carnival_affix_keeper_of_the_light_chakra_magic_cooldown_reduction",
				"abilityName": "查克拉魔法",
				"pickRate": 57.1,
				"sample": 20,
				"rows": [
					{
						"label": "冷却时间减少",
						"tiers": [
							"0.5",
							"0.75",
							"1",
							"1.25"
						]
					}
				]
			},
			{
				"key": "keeper_of_the_light_spirit_form_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_keeper_of_the_light_spirit_form_AbilityCooldown_AbilityManaCost",
				"abilityName": "灵魂形态",
				"pickRate": 54.3,
				"sample": 19,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "keeper_of_the_light_illuminate_total_damage",
				"id": "item_dark_carnival_affix_keeper_of_the_light_illuminate_total_damage",
				"abilityName": "冲击波",
				"pickRate": 48.6,
				"sample": 17,
				"rows": [
					{
						"label": "最高伤害",
						"tiers": [
							"160",
							"240",
							"320",
							"400"
						]
					}
				]
			},
			{
				"key": "keeper_of_the_light_spirit_form_duration",
				"id": "item_dark_carnival_affix_keeper_of_the_light_spirit_form_duration",
				"abilityName": "灵魂形态",
				"pickRate": 45.7,
				"sample": 16,
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					},
					{
						"label": "施法距离加成",
						"tiers": [
							"20",
							"30",
							"40",
							"50"
						]
					}
				]
			},
			{
				"key": "keeper_of_the_light_bright_speed_movement_speed_bonus",
				"id": "item_dark_carnival_affix_keeper_of_the_light_bright_speed_movement_speed_bonus",
				"abilityName": "光明速度",
				"pickRate": 40,
				"sample": 14,
				"rows": [
					{
						"label": "移动速度加成",
						"tiers": [
							"0.5",
							"0.75",
							"1",
							"1.25"
						]
					}
				]
			},
			{
				"key": "keeper_of_the_light_illuminate_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_keeper_of_the_light_illuminate_AbilityCooldown_AbilityManaCost",
				"abilityName": "冲击波",
				"pickRate": 40,
				"sample": 14,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "keeper_of_the_light_spirit_form_illuminate_heal",
				"id": "item_dark_carnival_affix_keeper_of_the_light_spirit_form_illuminate_heal",
				"abilityName": "灵魂形态",
				"pickRate": 40,
				"sample": 14,
				"rows": [
					{
						"label": "冲击波治疗",
						"tiers": [
							"20%",
							"30%",
							"40%",
							"50%"
						]
					}
				]
			},
			{
				"key": "keeper_of_the_light_blinding_light_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_keeper_of_the_light_blinding_light_AbilityCooldown_AbilityManaCost",
				"abilityName": "致盲之光",
				"pickRate": 37.1,
				"sample": 13,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "keeper_of_the_light_chakra_magic_mana_restore",
				"id": "item_dark_carnival_affix_keeper_of_the_light_chakra_magic_mana_restore",
				"abilityName": "查克拉魔法",
				"pickRate": 34.3,
				"sample": 12,
				"rows": [
					{
						"label": "魔法回复",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "keeper_of_the_light_illuminate_range",
				"id": "item_dark_carnival_affix_keeper_of_the_light_illuminate_range",
				"abilityName": "冲击波",
				"pickRate": 34.3,
				"sample": 12,
				"rows": [
					{
						"label": "距离",
						"tiers": [
							"200",
							"300",
							"400",
							"500"
						]
					}
				]
			},
			{
				"key": "keeper_of_the_light_blinding_light_duration",
				"id": "item_dark_carnival_affix_keeper_of_the_light_blinding_light_duration",
				"abilityName": "致盲之光",
				"pickRate": 31.4,
				"sample": 11,
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"1",
							"1.5",
							"2",
							"2.5"
						]
					}
				]
			},
			{
				"key": "keeper_of_the_light_blinding_light_damage",
				"id": "item_dark_carnival_affix_keeper_of_the_light_blinding_light_damage",
				"abilityName": "致盲之光",
				"pickRate": 25.7,
				"sample": 9,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "keeper_of_the_light_chakra_magic_level",
				"id": "item_dark_carnival_affix_keeper_of_the_light_chakra_magic_level",
				"abilityName": "查克拉魔法",
				"pickRate": 14.3,
				"sample": 5,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "keeper_of_the_light_will_o_wisp_wisp_damage",
				"id": "item_dark_carnival_affix_keeper_of_the_light_will_o_wisp_wisp_damage",
				"abilityName": "灵光",
				"pickRate": 11.4,
				"sample": 4,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "keeper_of_the_light_blinding_light_level",
				"id": "item_dark_carnival_affix_keeper_of_the_light_blinding_light_level",
				"abilityName": "致盲之光",
				"pickRate": 5.7,
				"sample": 2,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "keeper_of_the_light_spirit_form_level",
				"id": "item_dark_carnival_affix_keeper_of_the_light_spirit_form_level",
				"abilityName": "灵魂形态",
				"pickRate": null,
				"sample": null,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_apex",
			"item_dc_trident",
			"item_dc_ballista",
			"item_dc_vindicators_axe",
			"item_dc_trickster_cloak",
			"item_slippers_of_the_abyss",
			"item_dc_elven_tunic",
			"item_treads_of_ermacor",
			"item_dc_spell_prism",
			"item_dc_paladin_sword",
			"item_dc_force_boots",
			"item_dc_timeless_relic"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_eldwurms_heart",
				"item_dark_carnival_relic_moon_glaive",
				"item_dark_carnival_relic_side_gunner",
				"item_dark_carnival_relic_clasureme_cloak",
				"item_dark_carnival_relic_gatling_core",
				"item_dark_carnival_relic_starcallers_sight",
				"item_dark_carnival_relic_moonlit_fletching",
				"item_dark_carnival_relic_moonstrider_saddle",
				"item_dark_carnival_relic_sunburst_quiver",
				"item_dark_carnival_relic_lightning_hands",
				"item_dark_carnival_relic_healing_hammer",
				"item_dark_carnival_relic_fire_remnant",
				"item_dark_carnival_relic_tailwind",
				"item_dark_carnival_relic_caustic_finale",
				"item_dark_carnival_relic_old_pebble",
				"item_dark_carnival_relic_frostbite_skull"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_kazurai_katana",
				"item_dark_carnival_relic_jaw_of_the_vile",
				"item_dark_carnival_relic_arcane_bolt",
				"item_dark_carnival_relic_proximity_mine",
				"item_dark_carnival_relic_deploy_turrets",
				"item_dark_carnival_relic_overload",
				"item_dark_carnival_relic_holy_persuasion",
				"item_dark_carnival_relic_wild_raptors",
				"item_dark_carnival_relic_berserkers_blood",
				"item_dark_carnival_relic_healing_ward",
				"item_dark_carnival_relic_gummy_vitamin",
				"item_dark_carnival_relic_unicycle"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_starcallers_sight",
				"pickRate": 33.3,
				"sample": 7,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_sunburst_quiver",
				"pickRate": 28.6,
				"sample": 6,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_moonlit_fletching",
				"pickRate": 14.3,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 9.5,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_fire_remnant",
				"pickRate": 9.5,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_gatling_core",
				"pickRate": 9.5,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_goblins_greed",
				"pickRate": 9.5,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_healing_hammer",
				"pickRate": 9.5,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_jaw_of_the_vile",
				"pickRate": 9.5,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_moon_glaive",
				"pickRate": 9.5,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_moonstrider_saddle",
				"pickRate": 9.5,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_strygwyrs_tooth",
				"pickRate": 9.5,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_wild_raptors",
				"pickRate": 9.5,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_arcane_bolt",
				"pickRate": 4.8,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_caustic_finale",
				"pickRate": 4.8,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_kazurai_katana",
				"pickRate": 4.8,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_old_pebble",
				"pickRate": 4.8,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_shopkeepers_favor",
				"pickRate": 4.8,
				"sample": 1,
				"availability": "flex"
			}
		],
		"augments": [
			{
				"key": "mirana_leap_speedbonus",
				"id": "item_dark_carnival_affix_mirana_leap_speedbonus",
				"abilityName": "跳跃",
				"pickRate": 76.2,
				"sample": 16,
				"rows": [
					{
						"label": "移动速度加成",
						"tiers": [
							"6%",
							"8%",
							"10%",
							"12%"
						]
					},
					{
						"label": "攻击速度加成",
						"tiers": [
							"20",
							"30",
							"40",
							"50"
						]
					}
				]
			},
			{
				"key": "mirana_solar_flare_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_mirana_solar_flare_AbilityCooldown_AbilityManaCost",
				"abilityName": "太阳金辉",
				"pickRate": 66.7,
				"sample": 14,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "mirana_celestial_quiver_bonus_damage",
				"id": "item_dark_carnival_affix_mirana_celestial_quiver_bonus_damage",
				"abilityName": "天界箭袋",
				"pickRate": 61.9,
				"sample": 13,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "额外伤害",
						"tiers": [
							"12",
							"18",
							"24",
							"30"
						]
					}
				]
			},
			{
				"key": "mirana_arrow_arrow_bonus_damage",
				"id": "item_dark_carnival_affix_mirana_arrow_arrow_bonus_damage",
				"abilityName": "月神之箭",
				"pickRate": 57.1,
				"sample": 12,
				"rows": [
					{
						"label": "最大额外伤害",
						"tiers": [
							"125",
							"190",
							"255",
							"320"
						]
					}
				]
			},
			{
				"key": "mirana_arrow_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_mirana_arrow_AbilityCooldown_AbilityManaCost",
				"abilityName": "月神之箭",
				"pickRate": 52.4,
				"sample": 11,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "mirana_starfall_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_mirana_starfall_AbilityCooldown_AbilityManaCost",
				"abilityName": "群星风暴",
				"pickRate": 52.4,
				"sample": 11,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "mirana_starfall_damage",
				"id": "item_dark_carnival_affix_mirana_starfall_damage",
				"abilityName": "群星风暴",
				"pickRate": 52.4,
				"sample": 11,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"125",
							"190",
							"255",
							"320"
						]
					}
				]
			},
			{
				"key": "mirana_solar_flare_duration",
				"id": "item_dark_carnival_affix_mirana_solar_flare_duration",
				"abilityName": "太阳金辉",
				"pickRate": 47.6,
				"sample": 10,
				"rows": [
					{
						"label": "总持续时间",
						"tiers": [
							"1",
							"2",
							"3",
							"4"
						]
					}
				]
			},
			{
				"key": "mirana_solar_flare_max_attack_speed_increase_max_damage_increase",
				"id": "item_dark_carnival_affix_mirana_solar_flare_max_attack_speed_increase_max_damage_increase",
				"abilityName": "太阳金辉",
				"pickRate": 47.6,
				"sample": 10,
				"rows": [
					{
						"label": "最大攻击速度",
						"tiers": [
							"20",
							"30",
							"40",
							"50"
						]
					},
					{
						"label": "最大伤害",
						"tiers": [
							"20",
							"30",
							"40",
							"50"
						]
					}
				]
			},
			{
				"key": "mirana_starfall_radius",
				"id": "item_dark_carnival_affix_mirana_starfall_radius",
				"abilityName": "群星风暴",
				"pickRate": 33.3,
				"sample": 7,
				"rows": [
					{
						"label": "范围",
						"tiers": [
							"100",
							"130",
							"160",
							"190"
						]
					},
					{
						"label": "starfall_secondary_radius",
						"tiers": [
							"100",
							"130",
							"160",
							"190"
						]
					}
				]
			},
			{
				"key": "mirana_leap_additional_charges",
				"id": "item_dark_carnival_affix_mirana_leap_additional_charges",
				"abilityName": "跳跃",
				"pickRate": 14.3,
				"sample": 3,
				"rows": [
					{
						"label": "充能次数",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "mirana_starfall_level",
				"id": "item_dark_carnival_affix_mirana_starfall_level",
				"abilityName": "群星风暴",
				"pickRate": 14.3,
				"sample": 3,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "mirana_leap_level",
				"id": "item_dark_carnival_affix_mirana_leap_level",
				"abilityName": "跳跃",
				"pickRate": 9.5,
				"sample": 2,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "mirana_arrow_level",
				"id": "item_dark_carnival_affix_mirana_arrow_level",
				"abilityName": "月神之箭",
				"pickRate": 4.8,
				"sample": 1,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "mirana_solar_flare_level",
				"id": "item_dark_carnival_affix_mirana_solar_flare_level",
				"abilityName": "太阳金辉",
				"pickRate": null,
				"sample": null,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_vermillion_robe",
			"item_dc_arcanists_armor",
			"item_dc_apex",
			"item_dc_penta_edged_sword",
			"item_dc_vindicators_axe",
			"item_slippers_of_the_abyss",
			"item_dc_giants_ring",
			"item_dc_elven_tunic",
			"item_treads_of_ermacor",
			"item_dc_spell_prism",
			"item_dc_paladin_sword",
			"item_dc_princes_knife",
			"item_dc_minotaur_horn"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_oyo_malt_draught",
				"item_dark_carnival_relic_tether",
				"item_dark_carnival_relic_gummy_vitamin",
				"item_dark_carnival_relic_porters_gauntlets",
				"item_dark_carnival_relic_springstep_boots",
				"item_dark_carnival_relic_tempest_wraps",
				"item_dark_carnival_relic_royal_escort_sash",
				"item_dark_carnival_relic_dark_rift_scythe",
				"item_dark_carnival_relic_veil_of_avernus",
				"item_dark_carnival_relic_berserkers_blood",
				"item_dark_carnival_relic_jaw_of_the_vile",
				"item_dark_carnival_relic_tailwind",
				"item_dark_carnival_relic_kazurai_katana",
				"item_dark_carnival_relic_old_pebble",
				"item_dark_carnival_relic_counter_helix",
				"item_dark_carnival_relic_wild_raptors"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_admirals_cutlass",
				"item_dark_carnival_relic_arcane_bolt",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_chaotic_sacrifice",
				"item_dark_carnival_relic_clasureme_cloak",
				"item_dark_carnival_relic_spectral_prowlers",
				"item_dark_carnival_relic_trample_hooves",
				"item_dark_carnival_relic_wisp_spirits",
				"item_dark_carnival_relic_healing_ward",
				"item_dark_carnival_relic_shadow_wave",
				"item_dark_carnival_relic_eldwurms_heart",
				"item_dark_carnival_relic_kraken_shell",
				"item_dark_carnival_relic_whirling_death",
				"item_dark_carnival_relic_unicycle",
				"item_dark_carnival_relic_tag_team"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_tempest_wraps",
				"pickRate": 52,
				"sample": 26,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_springstep_boots",
				"pickRate": 24,
				"sample": 12,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_royal_escort_sash",
				"pickRate": 18,
				"sample": 9,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_counter_helix",
				"pickRate": 14,
				"sample": 7,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_tag_team",
				"pickRate": 14,
				"sample": 7,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_dark_rift_scythe",
				"pickRate": 10,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_kazurai_katana",
				"pickRate": 10,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_goblins_greed",
				"pickRate": 8,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_porters_gauntlets",
				"pickRate": 8,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_tailwind",
				"pickRate": 8,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_veil_of_avernus",
				"pickRate": 8,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_berserkers_blood",
				"pickRate": 6,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_clasureme_cloak",
				"pickRate": 6,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_admirals_cutlass",
				"pickRate": 4,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 4,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_eldwurms_heart",
				"pickRate": 4,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_jaw_of_the_vile",
				"pickRate": 4,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_kraken_shell",
				"pickRate": 4,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_old_pebble",
				"pickRate": 4,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_oyo_malt_draught",
				"pickRate": 4,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_shopkeepers_favor",
				"pickRate": 4,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_tether",
				"pickRate": 4,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_chaotic_sacrifice",
				"pickRate": 2,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_gummy_vitamin",
				"pickRate": 2,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_shadow_wave",
				"pickRate": 2,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_spectral_prowlers",
				"pickRate": 2,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_strygwyrs_tooth",
				"pickRate": 2,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_supernova",
				"pickRate": 2,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_unicycle",
				"pickRate": 2,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_whirling_death",
				"pickRate": 2,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_wisp_spirits",
				"pickRate": 2,
				"sample": 1,
				"availability": "flex"
			}
		],
		"augments": [
			{
				"key": "marci_unleash_duration_charges_per_flurry",
				"id": "item_dark_carnival_affix_marci_unleash_duration_charges_per_flurry",
				"abilityName": "怒拳破",
				"pickRate": 80,
				"sample": 40,
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"1",
							"2",
							"3",
							"4"
						]
					},
					{
						"label": "单次连技出拳次数",
						"tiers": [
							"1",
							"2",
							"3",
							"4"
						]
					}
				]
			},
			{
				"key": "marci_unleash_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_marci_unleash_AbilityCooldown_AbilityManaCost",
				"abilityName": "怒拳破",
				"pickRate": 76,
				"sample": 38,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "marci_bodyguard_lifesteal_pct",
				"id": "item_dark_carnival_affix_marci_bodyguard_lifesteal_pct",
				"abilityName": "护卫术",
				"pickRate": 60,
				"sample": 30,
				"rows": [
					{
						"label": "吸血",
						"tiers": [
							"9%",
							"12%",
							"15%",
							"18%"
						]
					}
				]
			},
			{
				"key": "marci_bodyguard_shared_barrier_duration",
				"id": "item_dark_carnival_affix_marci_bodyguard_shared_barrier_duration",
				"abilityName": "护卫术",
				"pickRate": 54,
				"sample": 27,
				"rows": [
					{
						"label": "共用护盾数值",
						"tiers": [
							"60",
							"90",
							"120",
							"180"
						]
					},
					{
						"label": "持续时间",
						"tiers": [
							"1.5",
							"2",
							"2.5",
							"3"
						]
					}
				]
			},
			{
				"key": "marci_special_delivery_dc_radius_damage",
				"id": "item_dark_carnival_affix_marci_special_delivery_dc_radius_damage",
				"abilityName": "特快专递",
				"pickRate": 50,
				"sample": 25,
				"rows": [
					{
						"label": "范围",
						"tiers": [
							"20",
							"40",
							"60",
							"80"
						]
					},
					{
						"label": "伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "marci_unleash_pulse_radius_pulse_damage",
				"id": "item_dark_carnival_affix_marci_unleash_pulse_radius_pulse_damage",
				"abilityName": "怒拳破",
				"pickRate": 50,
				"sample": 25,
				"rows": [
					{
						"label": "脉冲作用范围",
						"tiers": [
							"50",
							"75",
							"100",
							"125"
						]
					},
					{
						"label": "脉冲伤害",
						"tiers": [
							"50",
							"75",
							"100",
							"125"
						]
					}
				]
			},
			{
				"key": "marci_bodyguard_bonus_damage",
				"id": "item_dark_carnival_affix_marci_bodyguard_bonus_damage",
				"abilityName": "护卫术",
				"pickRate": 44,
				"sample": 22,
				"rows": [
					{
						"label": "攻击力加成",
						"tiers": [
							"9%",
							"12%",
							"15%",
							"18%"
						]
					}
				]
			},
			{
				"key": "marci_grapple_debuff_duration_movement_slow_pct_landing_radius",
				"id": "item_dark_carnival_affix_marci_grapple_debuff_duration_movement_slow_pct_landing_radius",
				"abilityName": "过肩摔",
				"pickRate": 44,
				"sample": 22,
				"rows": [
					{
						"label": "减速持续时间",
						"tiers": [
							"0.7",
							"1",
							"1.3",
							"1.6"
						]
					},
					{
						"label": "移动速度降低",
						"tiers": [
							"20%",
							"26%",
							"32%",
							"38%"
						]
					},
					{
						"label": "范围",
						"tiers": [
							"65",
							"100",
							"135",
							"170"
						]
					}
				]
			},
			{
				"key": "marci_companion_run_impact_damage_debuff_duration",
				"id": "item_dark_carnival_affix_marci_companion_run_impact_damage_debuff_duration",
				"abilityName": "回身踢",
				"pickRate": 28,
				"sample": 14,
				"rows": [
					{
						"label": "撞击伤害",
						"tiers": [
							"125",
							"190",
							"255",
							"320"
						]
					},
					{
						"label": "眩晕时间",
						"tiers": [
							"0.7",
							"1",
							"1.3",
							"1.6"
						]
					}
				]
			},
			{
				"key": "marci_grapple_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_marci_grapple_AbilityCooldown_AbilityManaCost",
				"abilityName": "过肩摔",
				"pickRate": 26,
				"sample": 13,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "marci_grapple_impact_damage",
				"id": "item_dark_carnival_affix_marci_grapple_impact_damage",
				"abilityName": "过肩摔",
				"pickRate": 26,
				"sample": 13,
				"rows": [
					{
						"label": "冲击伤害",
						"tiers": [
							"125",
							"190",
							"255",
							"320"
						]
					}
				]
			},
			{
				"key": "marci_companion_run_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_marci_companion_run_AbilityCooldown_AbilityManaCost",
				"abilityName": "回身踢",
				"pickRate": 22,
				"sample": 11,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "marci_unleash_level",
				"id": "item_dark_carnival_affix_marci_unleash_level",
				"abilityName": "怒拳破",
				"pickRate": 20,
				"sample": 10,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			},
			{
				"key": "marci_bodyguard_level",
				"id": "item_dark_carnival_affix_marci_bodyguard_level",
				"abilityName": "护卫术",
				"pickRate": 16,
				"sample": 8,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "marci_companion_run_AbilityCastRange",
				"id": "item_dark_carnival_affix_marci_companion_run_AbilityCastRange",
				"abilityName": "回身踢",
				"pickRate": 14,
				"sample": 7,
				"rows": [
					{
						"label": "施法距离",
						"tiers": [
							"125",
							"190",
							"255",
							"320"
						]
					},
					{
						"label": "施法 / 跳跃距离",
						"tiers": [
							"125",
							"190",
							"255",
							"320"
						]
					}
				]
			},
			{
				"key": "marci_companion_run_level",
				"id": "item_dark_carnival_affix_marci_companion_run_level",
				"abilityName": "回身踢",
				"pickRate": 2,
				"sample": 1,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "marci_grapple_level",
				"id": "item_dark_carnival_affix_marci_grapple_level",
				"abilityName": "过肩摔",
				"pickRate": 2,
				"sample": 1,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_vermillion_robe",
			"item_dc_arcanists_armor",
			"item_dc_apex",
			"item_dc_penta_edged_sword",
			"item_dc_vindicators_axe",
			"item_watchers_gaze",
			"item_slippers_of_the_abyss",
			"item_dc_giants_ring",
			"item_dc_elven_tunic",
			"item_treads_of_ermacor",
			"item_dc_spell_prism",
			"item_dc_havoc_hammer",
			"item_dc_paladin_sword",
			"item_dc_minotaur_horn"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_oyo_malt_draught",
				"item_dark_carnival_relic_tether",
				"item_dark_carnival_relic_trample_hooves",
				"item_dark_carnival_relic_wild_raptors",
				"item_dark_carnival_relic_bronze_legion_emblem",
				"item_dark_carnival_relic_pyrebrand",
				"item_dark_carnival_relic_stonehall_gauntlet",
				"item_dark_carnival_relic_commanders_warhorn",
				"item_dark_carnival_relic_dark_rift_scythe",
				"item_dark_carnival_relic_shadow_wave",
				"item_dark_carnival_relic_purification",
				"item_dark_carnival_relic_counter_helix",
				"item_dark_carnival_relic_jaw_of_the_vile",
				"item_dark_carnival_relic_old_pebble",
				"item_dark_carnival_relic_veil_of_avernus",
				"item_dark_carnival_relic_bristleback"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_admirals_cutlass",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_gummy_vitamin",
				"item_dark_carnival_relic_clasureme_cloak",
				"item_dark_carnival_relic_tailwind",
				"item_dark_carnival_relic_kazurai_katana",
				"item_dark_carnival_relic_tag_team",
				"item_dark_carnival_relic_blade_dance",
				"item_dark_carnival_relic_holy_persuasion",
				"item_dark_carnival_relic_kraken_shell",
				"item_dark_carnival_relic_berserkers_blood",
				"item_dark_carnival_relic_spectral_prowlers",
				"item_dark_carnival_relic_unicycle"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_pyrebrand",
				"pickRate": 31.8,
				"sample": 34,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_commanders_warhorn",
				"pickRate": 27.1,
				"sample": 29,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_stonehall_gauntlet",
				"pickRate": 24.3,
				"sample": 26,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_bronze_legion_emblem",
				"pickRate": 23.4,
				"sample": 25,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 10.3,
				"sample": 11,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_counter_helix",
				"pickRate": 6.5,
				"sample": 7,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_goblins_greed",
				"pickRate": 5.6,
				"sample": 6,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_tag_team",
				"pickRate": 5.6,
				"sample": 6,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_blade_dance",
				"pickRate": 4.7,
				"sample": 5,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_shopkeepers_favor",
				"pickRate": 4.7,
				"sample": 5,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_admirals_cutlass",
				"pickRate": 3.7,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_clasureme_cloak",
				"pickRate": 3.7,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_dark_rift_scythe",
				"pickRate": 3.7,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_kraken_shell",
				"pickRate": 3.7,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_shadow_wave",
				"pickRate": 3.7,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_tailwind",
				"pickRate": 3.7,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_trample_hooves",
				"pickRate": 3.7,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_veil_of_avernus",
				"pickRate": 3.7,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_berserkers_blood",
				"pickRate": 2.8,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_kazurai_katana",
				"pickRate": 2.8,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_oyo_malt_draught",
				"pickRate": 2.8,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_purification",
				"pickRate": 2.8,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_spectral_prowlers",
				"pickRate": 2.8,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_supernova",
				"pickRate": 2.8,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_tether",
				"pickRate": 2.8,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_wild_raptors",
				"pickRate": 2.8,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_bristleback",
				"pickRate": 1.9,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_jaw_of_the_vile",
				"pickRate": 1.9,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_gummy_vitamin",
				"pickRate": 0.9,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_old_pebble",
				"pickRate": 0.9,
				"sample": 1,
				"availability": "primary"
			}
		],
		"augments": [
			{
				"key": "legion_commander_gladiators_unite_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_legion_commander_gladiators_unite_AbilityCooldown_AbilityManaCost",
				"abilityName": "格斗士集结！",
				"pickRate": 68.2,
				"sample": 73,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "legion_commander_moment_of_courage_secondary_attack_damage",
				"id": "item_dark_carnival_affix_legion_commander_moment_of_courage_secondary_attack_damage",
				"abilityName": "勇气之霎",
				"pickRate": 61.7,
				"sample": 66,
				"rows": [
					{
						"label": "攻击伤害",
						"tiers": [
							"20%",
							"30%",
							"40%",
							"50%"
						]
					}
				]
			},
			{
				"key": "legion_commander_gladiators_unite_radius_duration",
				"id": "item_dark_carnival_affix_legion_commander_gladiators_unite_radius_duration",
				"abilityName": "格斗士集结！",
				"pickRate": 58.9,
				"sample": 63,
				"rows": [
					{
						"label": "范围",
						"tiers": [
							"125",
							"150",
							"175",
							"200"
						]
					},
					{
						"label": "持续时间",
						"tiers": [
							"1",
							"2",
							"3",
							"4"
						]
					}
				]
			},
			{
				"key": "legion_commander_moment_of_courage_hp_leech_percent",
				"id": "item_dark_carnival_affix_legion_commander_moment_of_courage_hp_leech_percent",
				"abilityName": "勇气之霎",
				"pickRate": 46.7,
				"sample": 50,
				"rows": [
					{
						"label": "吸血",
						"tiers": [
							"12%",
							"15%",
							"18%",
							"21%"
						]
					}
				]
			},
			{
				"key": "legion_commander_press_the_attack_hp_regen",
				"id": "item_dark_carnival_affix_legion_commander_press_the_attack_hp_regen",
				"abilityName": "强攻",
				"pickRate": 46.7,
				"sample": 50,
				"rows": [
					{
						"label": "生命恢复",
						"tiers": [
							"12",
							"18",
							"24",
							"30"
						]
					}
				]
			},
			{
				"key": "legion_commander_gladiators_unite_bonus_damage",
				"id": "item_dark_carnival_affix_legion_commander_gladiators_unite_bonus_damage",
				"abilityName": "格斗士集结！",
				"pickRate": 43.9,
				"sample": 47,
				"rows": [
					{
						"label": "每个单位阵亡额外攻击力",
						"tiers": [
							"0",
							"1",
							"1",
							"1"
						]
					},
					{
						"label": "每个队长阵亡额外攻击力",
						"tiers": [
							"0",
							"3",
							"6",
							"9"
						]
					},
					{
						"label": "每次施法最高永久攻击力",
						"tiers": [
							"0",
							"6",
							"9",
							"12"
						]
					}
				]
			},
			{
				"key": "legion_commander_overwhelming_odds_dc_bonus_attack_speed",
				"id": "item_dark_carnival_affix_legion_commander_overwhelming_odds_dc_bonus_attack_speed",
				"abilityName": "压倒性优势",
				"pickRate": 42.1,
				"sample": 45,
				"rows": [
					{
						"label": "攻击速度加成",
						"tiers": [
							"25",
							"50",
							"75",
							"100"
						]
					}
				]
			},
			{
				"key": "legion_commander_press_the_attack_move_speed",
				"id": "item_dark_carnival_affix_legion_commander_press_the_attack_move_speed",
				"abilityName": "强攻",
				"pickRate": 42.1,
				"sample": 45,
				"rows": [
					{
						"label": "移动速度加成",
						"tiers": [
							"6%",
							"8%",
							"10%",
							"12%"
						]
					}
				]
			},
			{
				"key": "legion_commander_outfight_them_armor",
				"id": "item_dark_carnival_affix_legion_commander_outfight_them_armor",
				"abilityName": "迎难而战！",
				"pickRate": 38.3,
				"sample": 41,
				"rows": [
					{
						"label": "护甲",
						"tiers": [
							"0.5",
							"1",
							"1.5",
							"2"
						]
					}
				]
			},
			{
				"key": "legion_commander_overwhelming_odds_dc_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_legion_commander_overwhelming_odds_dc_AbilityCooldown_AbilityManaCost",
				"abilityName": "压倒性优势",
				"pickRate": 31.8,
				"sample": 34,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "legion_commander_press_the_attack_duration",
				"id": "item_dark_carnival_affix_legion_commander_press_the_attack_duration",
				"abilityName": "强攻",
				"pickRate": 28,
				"sample": 30,
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"0",
							"1",
							"1.5",
							"2"
						]
					}
				]
			},
			{
				"key": "legion_commander_press_the_attack_radius",
				"id": "item_dark_carnival_affix_legion_commander_press_the_attack_radius",
				"abilityName": "强攻",
				"pickRate": 24.3,
				"sample": 26,
				"rows": [
					{
						"label": "范围",
						"tiers": [
							"50",
							"75",
							"100",
							"125"
						]
					}
				]
			},
			{
				"key": "legion_commander_overwhelming_odds_dc_shard_barrier_per_unit_shard_barrier_per_captain",
				"id": "item_dark_carnival_affix_legion_commander_overwhelming_odds_dc_shard_barrier_per_unit_shard_barrier_per_captain",
				"abilityName": "压倒性优势",
				"pickRate": 22.4,
				"sample": 24,
				"rows": [
					{
						"label": "每个单位提供护盾",
						"tiers": [
							"6",
							"9",
							"12",
							"15"
						]
					},
					{
						"label": "每个队长提供护盾",
						"tiers": [
							"30",
							"50",
							"70",
							"90"
						]
					}
				]
			},
			{
				"key": "legion_commander_overwhelming_odds_dc_damage_per_unit",
				"id": "item_dark_carnival_affix_legion_commander_overwhelming_odds_dc_damage_per_unit",
				"abilityName": "压倒性优势",
				"pickRate": 21.5,
				"sample": 23,
				"rows": [
					{
						"label": "每个小兵提供伤害",
						"tiers": [
							"6",
							"8",
							"10",
							"12"
						]
					},
					{
						"label": "每个英雄提供伤害",
						"tiers": [
							"30",
							"45",
							"60",
							"75"
						]
					}
				]
			},
			{
				"key": "legion_commander_moment_of_courage_level",
				"id": "item_dark_carnival_affix_legion_commander_moment_of_courage_level",
				"abilityName": "勇气之霎",
				"pickRate": 13.1,
				"sample": 14,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "legion_commander_overwhelming_odds_dc_shield_duration",
				"id": "item_dark_carnival_affix_legion_commander_overwhelming_odds_dc_shield_duration",
				"abilityName": "压倒性优势",
				"pickRate": 12.1,
				"sample": 13,
				"rows": [
					{
						"label": "护盾持续时间",
						"tiers": [
							"0",
							"1",
							"2",
							"3"
						]
					}
				]
			},
			{
				"key": "legion_commander_press_the_attack_level",
				"id": "item_dark_carnival_affix_legion_commander_press_the_attack_level",
				"abilityName": "强攻",
				"pickRate": 10.3,
				"sample": 11,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "legion_commander_overwhelming_odds_dc_level",
				"id": "item_dark_carnival_affix_legion_commander_overwhelming_odds_dc_level",
				"abilityName": "压倒性优势",
				"pickRate": 5.6,
				"sample": 6,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "legion_commander_gladiators_unite_level",
				"id": "item_dark_carnival_affix_legion_commander_gladiators_unite_level",
				"abilityName": "格斗士集结！",
				"pickRate": 3.7,
				"sample": 4,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_vermillion_robe",
			"item_dc_arcanists_armor",
			"item_dc_apex",
			"item_necronomicon_4",
			"item_dc_trickster_cloak",
			"item_dc_giants_ring",
			"item_dc_telescope",
			"item_wand_of_the_brine",
			"item_dc_spell_prism",
			"item_dc_havoc_hammer",
			"item_dc_paladin_sword",
			"item_dc_force_boots",
			"item_dc_timeless_relic",
			"item_dc_khanda"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_oyo_malt_draught",
				"item_dark_carnival_relic_tether",
				"item_dark_carnival_relic_clasureme_cloak",
				"item_dark_carnival_relic_gorgons_gem",
				"item_dark_carnival_relic_wild_raptors",
				"item_dark_carnival_relic_bottomless_gullet",
				"item_dark_carnival_relic_frogling_flippers",
				"item_dark_carnival_relic_swan_song_score",
				"item_dark_carnival_relic_stomping_metronome",
				"item_dark_carnival_relic_purification",
				"item_dark_carnival_relic_proximity_mine",
				"item_dark_carnival_relic_shadow_wave",
				"item_dark_carnival_relic_veil_of_avernus",
				"item_dark_carnival_relic_wisp_spirits",
				"item_dark_carnival_relic_counter_helix",
				"item_dark_carnival_relic_arcane_bolt"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_side_gunner",
				"item_dark_carnival_relic_stormcrafters_armor",
				"item_dark_carnival_relic_trample_hooves",
				"item_dark_carnival_relic_chaotic_sacrifice",
				"item_dark_carnival_relic_frostbite_skull",
				"item_dark_carnival_relic_nishai_totem",
				"item_dark_carnival_relic_old_pebble",
				"item_dark_carnival_relic_bone_guard",
				"item_dark_carnival_relic_curiosity",
				"item_dark_carnival_relic_bristleback",
				"item_dark_carnival_relic_sun_beam",
				"item_dark_carnival_relic_unicycle"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_proximity_mine",
				"pickRate": 28.6,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_frogling_flippers",
				"pickRate": 21.4,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_stomping_metronome",
				"pickRate": 21.4,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_arcane_bolt",
				"pickRate": 14.3,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_nishai_totem",
				"pickRate": 14.3,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_purification",
				"pickRate": 14.3,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_shadow_wave",
				"pickRate": 14.3,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_supernova",
				"pickRate": 14.3,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_tether",
				"pickRate": 14.3,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_veil_of_avernus",
				"pickRate": 14.3,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_bone_guard",
				"pickRate": 7.1,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_bottomless_gullet",
				"pickRate": 7.1,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_clasureme_cloak",
				"pickRate": 7.1,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_death_ward",
				"pickRate": 7.1,
				"sample": 1,
				"availability": "outside"
			},
			{
				"key": "item_dark_carnival_relic_frostbite_skull",
				"pickRate": 7.1,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_shopkeepers_favor",
				"pickRate": 7.1,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_side_gunner",
				"pickRate": 7.1,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_wild_raptors",
				"pickRate": 7.1,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_wisp_spirits",
				"pickRate": 7.1,
				"sample": 1,
				"availability": "primary"
			}
		],
		"augments": [
			{
				"key": "largo_croak_of_genius_damage_portion_pct",
				"id": "item_dark_carnival_affix_largo_croak_of_genius_damage_portion_pct",
				"abilityName": "灵呱一闪",
				"pickRate": 85.7,
				"sample": 12,
				"rows": [
					{
						"label": "伤害回响",
						"tiers": [
							"4%",
							"5%",
							"6%",
							"7%"
						]
					}
				]
			},
			{
				"key": "largo_fight_song",
				"id": "item_dark_carnival_affix_largo_fight_song",
				"abilityName": "巨腹闪电战",
				"pickRate": 85.7,
				"sample": 12,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"12",
							"20",
							"28",
							"36"
						]
					}
				]
			},
			{
				"key": "largo_healing_song",
				"id": "item_dark_carnival_affix_largo_healing_song",
				"abilityName": "大屿灵药",
				"pickRate": 78.6,
				"sample": 11,
				"rows": [
					{
						"label": "治疗",
						"tiers": [
							"12",
							"20",
							"28",
							"36"
						]
					}
				]
			},
			{
				"key": "largo_catchy_lick_damage",
				"id": "item_dark_carnival_affix_largo_catchy_lick_damage",
				"abilityName": "动人之舐",
				"pickRate": 50,
				"sample": 7,
				"rows": [
					{
						"label": "额外生命恢复",
						"tiers": [
							"5",
							"6",
							"7",
							"8"
						]
					},
					{
						"label": "伤害",
						"tiers": [
							"125",
							"190",
							"255",
							"320"
						]
					}
				]
			},
			{
				"key": "largo_croak_of_genius_mana_cost_reduction",
				"id": "item_dark_carnival_affix_largo_croak_of_genius_mana_cost_reduction",
				"abilityName": "灵呱一闪",
				"pickRate": 50,
				"sample": 7,
				"rows": [
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4%",
							"5%",
							"6%",
							"7%"
						]
					}
				]
			},
			{
				"key": "largo_double_time",
				"id": "item_dark_carnival_affix_largo_double_time",
				"abilityName": "疾步生风",
				"pickRate": 50,
				"sample": 7,
				"rows": [
					{
						"label": "移动速度",
						"tiers": [
							"5%",
							"7%",
							"9%",
							"11%"
						]
					}
				]
			},
			{
				"key": "largo_encore_buff_amplification",
				"id": "item_dark_carnival_affix_largo_encore_buff_amplification",
				"abilityName": "安可",
				"pickRate": 50,
				"sample": 7,
				"rows": [
					{
						"label": "额外持续时间",
						"tiers": [
							"4%",
							"7%",
							"10%",
							"13%"
						]
					}
				]
			},
			{
				"key": "largo_catchy_lick_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_largo_catchy_lick_AbilityCooldown_AbilityManaCost",
				"abilityName": "动人之舐",
				"pickRate": 35.7,
				"sample": 5,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "largo_frogstomp_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_largo_frogstomp_AbilityCooldown_AbilityManaCost",
				"abilityName": "蛙力千钧",
				"pickRate": 35.7,
				"sample": 5,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "largo_frogstomp_total_ticks",
				"id": "item_dark_carnival_affix_largo_frogstomp_total_ticks",
				"abilityName": "蛙力千钧",
				"pickRate": 35.7,
				"sample": 5,
				"rows": [
					{
						"label": "每次践踏伤害",
						"tiers": [
							"12",
							"18",
							"24",
							"30"
						]
					},
					{
						"label": "践踏次数",
						"tiers": [
							"0",
							"1",
							"2",
							"3"
						]
					}
				]
			},
			{
				"key": "largo_catchy_lick_pull_cast_range",
				"id": "item_dark_carnival_affix_largo_catchy_lick_pull_cast_range",
				"abilityName": "动人之舐",
				"pickRate": 21.4,
				"sample": 3,
				"rows": [
					{
						"label": "施法距离",
						"tiers": [
							"125",
							"190",
							"255",
							"320"
						]
					},
					{
						"label": "敌人拉回距离",
						"tiers": [
							"65",
							"100",
							"135",
							"170"
						]
					},
					{
						"label": "友军拉回距离",
						"tiers": [
							"65",
							"100",
							"135",
							"170"
						]
					}
				]
			},
			{
				"key": "largo_frogstomp_level",
				"id": "item_dark_carnival_affix_largo_frogstomp_level",
				"abilityName": "蛙力千钧",
				"pickRate": 21.4,
				"sample": 3,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "largo_frogstomp_radius",
				"id": "item_dark_carnival_affix_largo_frogstomp_radius",
				"abilityName": "蛙力千钧",
				"pickRate": 21.4,
				"sample": 3,
				"rows": [
					{
						"label": "作用范围",
						"tiers": [
							"25",
							"50",
							"75",
							"100"
						]
					}
				]
			},
			{
				"key": "largo_amphibian_rhapsody_level",
				"id": "item_dark_carnival_affix_largo_amphibian_rhapsody_level",
				"abilityName": "两栖狂想曲",
				"pickRate": 7.1,
				"sample": 1,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			},
			{
				"key": "largo_catchy_lick_level",
				"id": "item_dark_carnival_affix_largo_catchy_lick_level",
				"abilityName": "动人之舐",
				"pickRate": 7.1,
				"sample": 1,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "largo_croak_of_genius_level",
				"id": "item_dark_carnival_affix_largo_croak_of_genius_level",
				"abilityName": "灵呱一闪",
				"pickRate": null,
				"sample": null,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_arcanists_armor",
			"item_dc_apex",
			"item_necronomicon_4",
			"item_dc_trickster_cloak",
			"item_dc_giants_ring",
			"item_wand_of_the_brine",
			"item_treads_of_ermacor",
			"item_dc_spell_prism",
			"item_dc_havoc_hammer",
			"item_dc_paladin_sword",
			"item_dc_force_boots",
			"item_dc_timeless_relic",
			"item_dc_minotaur_horn"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_oyo_malt_draught",
				"item_dark_carnival_relic_stormcrafters_armor",
				"item_dark_carnival_relic_trample_hooves",
				"item_dark_carnival_relic_chaotic_sacrifice",
				"item_dark_carnival_relic_holy_persuasion",
				"item_dark_carnival_relic_damathryx_belt",
				"item_dark_carnival_relic_quantum_knuckles",
				"item_dark_carnival_relic_ishkafels_kaleidoscope",
				"item_dark_carnival_relic_pocket_mirror",
				"item_dark_carnival_relic_frostbite_skull",
				"item_dark_carnival_relic_wisp_spirits",
				"item_dark_carnival_relic_arcane_bolt",
				"item_dark_carnival_relic_lightning_hands",
				"item_dark_carnival_relic_veil_of_avernus",
				"item_dark_carnival_relic_counter_helix",
				"item_dark_carnival_relic_proximity_mine"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_admirals_cutlass",
				"item_dark_carnival_relic_dark_rift_scythe",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_wild_raptors",
				"item_dark_carnival_relic_nishai_totem",
				"item_dark_carnival_relic_runic_infusion",
				"item_dark_carnival_relic_clasureme_cloak",
				"item_dark_carnival_relic_gorgons_gem",
				"item_dark_carnival_relic_overload",
				"item_dark_carnival_relic_healing_ward",
				"item_dark_carnival_relic_deploy_turrets",
				"item_dark_carnival_relic_bone_guard",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_unicycle"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_pocket_mirror",
				"pickRate": 28.6,
				"sample": 10,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_frostbite_skull",
				"pickRate": 25.7,
				"sample": 9,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_nishai_totem",
				"pickRate": 22.9,
				"sample": 8,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_ishkafels_kaleidoscope",
				"pickRate": 20,
				"sample": 7,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_gorgons_gem",
				"pickRate": 17.1,
				"sample": 6,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_proximity_mine",
				"pickRate": 17.1,
				"sample": 6,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_arcane_bolt",
				"pickRate": 14.3,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_veil_of_avernus",
				"pickRate": 11.4,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 8.6,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_clasureme_cloak",
				"pickRate": 8.6,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_damathryx_belt",
				"pickRate": 8.6,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_wisp_spirits",
				"pickRate": 8.6,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_chaotic_sacrifice",
				"pickRate": 5.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_counter_helix",
				"pickRate": 5.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_deploy_turrets",
				"pickRate": 5.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_goblins_greed",
				"pickRate": 5.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_holy_persuasion",
				"pickRate": 5.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_strygwyrs_tooth",
				"pickRate": 5.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_trample_hooves",
				"pickRate": 5.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_bone_guard",
				"pickRate": 2.9,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_overload",
				"pickRate": 2.9,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_quantum_knuckles",
				"pickRate": 2.9,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_runic_infusion",
				"pickRate": 2.9,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_stormcrafters_armor",
				"pickRate": 2.9,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_supernova",
				"pickRate": 2.9,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_unicycle",
				"pickRate": 2.9,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_wild_raptors",
				"pickRate": 2.9,
				"sample": 1,
				"availability": "flex"
			}
		],
		"augments": [
			{
				"key": "dark_seer_ion_shell_damage_per_second",
				"id": "item_dark_carnival_affix_dark_seer_ion_shell_damage_per_second",
				"abilityName": "离子外壳",
				"pickRate": 68.6,
				"sample": 24,
				"rows": [
					{
						"label": "每秒伤害",
						"tiers": [
							"24",
							"36",
							"48",
							"60"
						]
					}
				]
			},
			{
				"key": "dark_seer_ion_shell_radius",
				"id": "item_dark_carnival_affix_dark_seer_ion_shell_radius",
				"abilityName": "离子外壳",
				"pickRate": 57.1,
				"sample": 20,
				"rows": [
					{
						"label": "作用范围",
						"tiers": [
							"30",
							"40",
							"50",
							"60"
						]
					}
				]
			},
			{
				"key": "dark_seer_surge_duration",
				"id": "item_dark_carnival_affix_dark_seer_surge_duration",
				"abilityName": "奔腾不息",
				"pickRate": 54.3,
				"sample": 19,
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"1",
							"1.5",
							"2",
							"2.5"
						]
					}
				]
			},
			{
				"key": "dark_seer_surge_speed_boost",
				"id": "item_dark_carnival_affix_dark_seer_surge_speed_boost",
				"abilityName": "奔腾不息",
				"pickRate": 54.3,
				"sample": 19,
				"rows": [
					{
						"label": "移动速度加成",
						"tiers": [
							"50",
							"75",
							"100",
							"125"
						]
					}
				]
			},
			{
				"key": "dark_seer_ion_shell_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_dark_seer_ion_shell_AbilityCooldown_AbilityManaCost",
				"abilityName": "离子外壳",
				"pickRate": 51.4,
				"sample": 18,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "dark_seer_wall_of_replica_dc_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_dark_seer_wall_of_replica_dc_AbilityCooldown_AbilityManaCost",
				"abilityName": "复制之墙",
				"pickRate": 51.4,
				"sample": 18,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "dark_seer_vacuum_dc_radius",
				"id": "item_dark_carnival_affix_dark_seer_vacuum_dc_radius",
				"abilityName": "真空",
				"pickRate": 48.6,
				"sample": 17,
				"rows": [
					{
						"label": "范围",
						"tiers": [
							"75",
							"100",
							"125",
							"150"
						]
					}
				]
			},
			{
				"key": "dark_seer_aggrandize_int_to_damage",
				"id": "item_dark_carnival_affix_dark_seer_aggrandize_int_to_damage",
				"abilityName": "才思敏捷",
				"pickRate": 45.7,
				"sample": 16,
				"rows": [
					{
						"label": "每点智力攻击速度",
						"tiers": [
							"0.25",
							"0.5",
							"0.75",
							"1"
						]
					}
				]
			},
			{
				"key": "dark_seer_surge_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_dark_seer_surge_AbilityCooldown_AbilityManaCost",
				"abilityName": "奔腾不息",
				"pickRate": 40,
				"sample": 14,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "dark_seer_vacuum_dc_damage",
				"id": "item_dark_carnival_affix_dark_seer_vacuum_dc_damage",
				"abilityName": "真空",
				"pickRate": 37.1,
				"sample": 13,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"125",
							"175",
							"225",
							"275"
						]
					}
				]
			},
			{
				"key": "dark_seer_surge_trail_damage",
				"id": "item_dark_carnival_affix_dark_seer_surge_trail_damage",
				"abilityName": "奔腾不息",
				"pickRate": 34.3,
				"sample": 12,
				"rows": [
					{
						"label": "路径每秒伤害",
						"tiers": [
							"30",
							"45",
							"60",
							"75"
						]
					}
				]
			},
			{
				"key": "dark_seer_surge_trail_radius_trail_move_slow",
				"id": "item_dark_carnival_affix_dark_seer_surge_trail_radius_trail_move_slow",
				"abilityName": "奔腾不息",
				"pickRate": 34.3,
				"sample": 12,
				"rows": [
					{
						"label": "路径作用范围",
						"tiers": [
							"30",
							"45",
							"60",
							"75"
						]
					},
					{
						"label": "路径减速",
						"tiers": [
							"-10%",
							"-15%",
							"-20%",
							"-25%"
						]
					}
				]
			},
			{
				"key": "dark_seer_wall_of_replica_dc_wall_damage_slow_duration",
				"id": "item_dark_carnival_affix_dark_seer_wall_of_replica_dc_wall_damage_slow_duration",
				"abilityName": "复制之墙",
				"pickRate": 34.3,
				"sample": 12,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"30",
							"45",
							"60",
							"75"
						]
					},
					{
						"label": "减速持续时间",
						"tiers": [
							"0.5",
							"0.75",
							"1",
							"1.25"
						]
					}
				]
			},
			{
				"key": "dark_seer_vacuum_dc_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_dark_seer_vacuum_dc_AbilityCooldown_AbilityManaCost",
				"abilityName": "真空",
				"pickRate": 31.4,
				"sample": 11,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "dark_seer_wall_of_replica_dc_duration",
				"id": "item_dark_carnival_affix_dark_seer_wall_of_replica_dc_duration",
				"abilityName": "复制之墙",
				"pickRate": 25.7,
				"sample": 9,
				"rows": [
					{
						"label": "replica_damage_outgoing",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "复制体攻击力",
						"tiers": [
							"10%",
							"15%",
							"20%",
							"25%"
						]
					},
					{
						"label": "墙体持续时间",
						"tiers": [
							"3",
							"4",
							"5",
							"6"
						]
					}
				]
			},
			{
				"key": "dark_seer_normal_punch_dc_max_damage",
				"id": "item_dark_carnival_affix_dark_seer_normal_punch_dc_max_damage",
				"abilityName": "普通一拳",
				"pickRate": 14.3,
				"sample": 5,
				"rows": [
					{
						"label": "伤害上限",
						"tiers": [
							"100",
							"175",
							"250",
							"325"
						]
					}
				]
			},
			{
				"key": "dark_seer_normal_punch_dc_max_stun_knockback_distance",
				"id": "item_dark_carnival_affix_dark_seer_normal_punch_dc_max_stun_knockback_distance",
				"abilityName": "普通一拳",
				"pickRate": 14.3,
				"sample": 5,
				"rows": [
					{
						"label": "最大眩晕时间",
						"tiers": [
							"0.5",
							"0.75",
							"1",
							"1.25"
						]
					},
					{
						"label": "最远击退距离",
						"tiers": [
							"50",
							"75",
							"100",
							"125"
						]
					}
				]
			},
			{
				"key": "dark_seer_ion_shell_level",
				"id": "item_dark_carnival_affix_dark_seer_ion_shell_level",
				"abilityName": "离子外壳",
				"pickRate": 11.4,
				"sample": 4,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "dark_seer_vacuum_dc_level",
				"id": "item_dark_carnival_affix_dark_seer_vacuum_dc_level",
				"abilityName": "真空",
				"pickRate": 11.4,
				"sample": 4,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "dark_seer_surge_level",
				"id": "item_dark_carnival_affix_dark_seer_surge_level",
				"abilityName": "奔腾不息",
				"pickRate": 5.7,
				"sample": 2,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "dark_seer_wall_of_replica_dc_level",
				"id": "item_dark_carnival_affix_dark_seer_wall_of_replica_dc_level",
				"abilityName": "复制之墙",
				"pickRate": null,
				"sample": null,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_apex",
			"item_dc_trident",
			"item_dc_penta_edged_sword",
			"item_dc_vindicators_axe",
			"item_watchers_gaze",
			"item_slippers_of_the_abyss",
			"item_dc_elven_tunic",
			"item_treads_of_ermacor",
			"item_dc_spell_prism",
			"item_dc_paladin_sword",
			"item_dc_princes_knife"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_oyo_malt_draught",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_clasureme_cloak",
				"item_dark_carnival_relic_admirals_cutlass",
				"item_dark_carnival_relic_adepts_talon",
				"item_dark_carnival_relic_kraws_old_faithful",
				"item_dark_carnival_relic_resonant_uchigatana",
				"item_dark_carnival_relic_shadowhawks_charm",
				"item_dark_carnival_relic_old_pebble",
				"item_dark_carnival_relic_jaw_of_the_vile",
				"item_dark_carnival_relic_kraken_shell",
				"item_dark_carnival_relic_tailwind",
				"item_dark_carnival_relic_wild_raptors",
				"item_dark_carnival_relic_fire_remnant",
				"item_dark_carnival_relic_blade_dance",
				"item_dark_carnival_relic_gummy_vitamin"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_dark_rift_scythe",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_counter_helix",
				"item_dark_carnival_relic_nishai_totem",
				"item_dark_carnival_relic_eldwurms_heart",
				"item_dark_carnival_relic_moon_glaive",
				"item_dark_carnival_relic_trample_hooves",
				"item_dark_carnival_relic_berserkers_blood",
				"item_dark_carnival_relic_tag_team",
				"item_dark_carnival_relic_bone_guard",
				"item_dark_carnival_relic_shadow_wave",
				"item_dark_carnival_relic_spectral_prowlers",
				"item_dark_carnival_relic_side_gunner",
				"item_dark_carnival_relic_juxtapose",
				"item_dark_carnival_relic_whirling_death",
				"item_dark_carnival_relic_unicycle"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_blade_dance",
				"pickRate": 34.9,
				"sample": 15,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_dark_rift_scythe",
				"pickRate": 16.3,
				"sample": 7,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_resonant_uchigatana",
				"pickRate": 14,
				"sample": 6,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_adepts_talon",
				"pickRate": 11.6,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_jaw_of_the_vile",
				"pickRate": 11.6,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_tag_team",
				"pickRate": 11.6,
				"sample": 5,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_counter_helix",
				"pickRate": 9.3,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_juxtapose",
				"pickRate": 9.3,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_nishai_totem",
				"pickRate": 9.3,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_tailwind",
				"pickRate": 9.3,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 7,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_kraken_shell",
				"pickRate": 7,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_side_gunner",
				"pickRate": 7,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_strygwyrs_tooth",
				"pickRate": 7,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_bone_guard",
				"pickRate": 4.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_clasureme_cloak",
				"pickRate": 4.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_fire_remnant",
				"pickRate": 4.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_goblins_greed",
				"pickRate": 4.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_shadowhawks_charm",
				"pickRate": 4.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_shopkeepers_favor",
				"pickRate": 4.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_spectral_prowlers",
				"pickRate": 4.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_whirling_death",
				"pickRate": 4.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_berserkers_blood",
				"pickRate": 2.3,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_eldwurms_heart",
				"pickRate": 2.3,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_kraws_old_faithful",
				"pickRate": 2.3,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_shadow_wave",
				"pickRate": 2.3,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_trample_hooves",
				"pickRate": 2.3,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_wild_raptors",
				"pickRate": 2.3,
				"sample": 1,
				"availability": "primary"
			}
		],
		"augments": [
			{
				"key": "kez_kazurai_katana_katana_bleed_attack_damage_pct",
				"id": "item_dark_carnival_affix_kez_kazurai_katana_katana_bleed_attack_damage_pct",
				"abilityName": "影武长刀",
				"pickRate": 62.8,
				"sample": 27,
				"rows": [
					{
						"label": "每秒伤害",
						"tiers": [
							"3%",
							"4%",
							"5%",
							"6%"
						]
					}
				]
			},
			{
				"key": "kez_falcon_rush_duration",
				"id": "item_dark_carnival_affix_kez_falcon_rush_duration",
				"abilityName": "天隼冲击",
				"pickRate": 58.1,
				"sample": 25,
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"0.75",
							"1.25",
							"1.5",
							"1.75"
						]
					}
				]
			},
			{
				"key": "kez_falcon_rush_base_echo_damage",
				"id": "item_dark_carnival_affix_kez_falcon_rush_base_echo_damage",
				"abilityName": "天隼冲击",
				"pickRate": 53.5,
				"sample": 23,
				"rows": [
					{
						"label": "回声攻击伤害",
						"tiers": [
							"6%",
							"9%",
							"12%",
							"15%"
						]
					}
				]
			},
			{
				"key": "kez_ravens_veil_duration_ms",
				"id": "item_dark_carnival_affix_kez_ravens_veil_duration_ms",
				"abilityName": "渡鸦之纱",
				"pickRate": 46.5,
				"sample": 20,
				"rows": [
					{
						"label": "加成持续时间",
						"tiers": [
							"2",
							"3",
							"4",
							"5"
						]
					},
					{
						"label": "移动速度加成",
						"tiers": [
							"10%",
							"15%",
							"20%",
							"25%"
						]
					}
				]
			},
			{
				"key": "kez_echo_slash_falcon_rush_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_kez_echo_slash_falcon_rush_AbilityCooldown_AbilityManaCost",
				"abilityName": "回音重斩",
				"pickRate": 39.5,
				"sample": 17,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "kez_echo_slash_falcon_rush_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_kez_echo_slash_falcon_rush_AbilityCooldown_AbilityManaCost",
				"abilityName": "天隼冲击",
				"pickRate": 39.5,
				"sample": 17,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "kez_grappling_claw_cast_range_speed",
				"id": "item_dark_carnival_affix_kez_grappling_claw_cast_range_speed",
				"abilityName": "制敌爪钩",
				"pickRate": 39.5,
				"sample": 17,
				"rows": [
					{
						"label": "施法距离",
						"tiers": [
							"100",
							"200",
							"300",
							"400"
						]
					},
					{
						"label": "钩爪速度",
						"tiers": [
							"400",
							"800",
							"1200",
							"1600"
						]
					}
				]
			},
			{
				"key": "kez_grappling_claw_talon_toss_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_kez_grappling_claw_talon_toss_AbilityCooldown_AbilityManaCost",
				"abilityName": "制敌爪钩",
				"pickRate": 39.5,
				"sample": 17,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "kez_grappling_claw_talon_toss_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_kez_grappling_claw_talon_toss_AbilityCooldown_AbilityManaCost",
				"abilityName": "利爪飞掷",
				"pickRate": 39.5,
				"sample": 17,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "kez_kazurai_katana_shodo_sai_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_kez_kazurai_katana_shodo_sai_AbilityCooldown_AbilityManaCost",
				"abilityName": "影武长刀",
				"pickRate": 39.5,
				"sample": 17,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "kez_kazurai_katana_shodo_sai_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_kez_kazurai_katana_shodo_sai_AbilityCooldown_AbilityManaCost",
				"abilityName": "翔影之钗",
				"pickRate": 39.5,
				"sample": 17,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "kez_shodo_sai_sai_proc_vuln_chance",
				"id": "item_dark_carnival_affix_kez_shodo_sai_sai_proc_vuln_chance",
				"abilityName": "翔影之钗",
				"pickRate": 39.5,
				"sample": 17,
				"rows": [
					{
						"label": "致命一击概率",
						"tiers": [
							"3%",
							"5%",
							"7%",
							"9%"
						]
					}
				]
			},
			{
				"key": "kez_echo_slash_katana_echo_damage",
				"id": "item_dark_carnival_affix_kez_echo_slash_katana_echo_damage",
				"abilityName": "回音重斩",
				"pickRate": 34.9,
				"sample": 15,
				"rows": [
					{
						"label": "攻击伤害",
						"tiers": [
							"10%",
							"15%",
							"20%",
							"25%"
						]
					}
				]
			},
			{
				"key": "kez_shodo_sai_base_crit_pct",
				"id": "item_dark_carnival_affix_kez_shodo_sai_base_crit_pct",
				"abilityName": "翔影之钗",
				"pickRate": 34.9,
				"sample": 15,
				"rows": [
					{
						"label": "致命一击伤害",
						"tiers": [
							"20%",
							"25%",
							"30%",
							"35%"
						]
					}
				]
			},
			{
				"key": "kez_talon_toss_bounces",
				"id": "item_dark_carnival_affix_kez_talon_toss_bounces",
				"abilityName": "利爪飞掷",
				"pickRate": 32.6,
				"sample": 14,
				"rows": [
					{
						"label": "弹射次数",
						"tiers": [
							"1",
							"2",
							"3",
							"4"
						]
					}
				]
			},
			{
				"key": "kez_talon_toss_damage",
				"id": "item_dark_carnival_affix_kez_talon_toss_damage",
				"abilityName": "利爪飞掷",
				"pickRate": 32.6,
				"sample": 14,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "kez_raptor_dance_radius",
				"id": "item_dark_carnival_affix_kez_raptor_dance_radius",
				"abilityName": "猛禽之舞",
				"pickRate": 30.2,
				"sample": 13,
				"rows": [
					{
						"label": "作用范围",
						"tiers": [
							"50",
							"100",
							"150",
							"200"
						]
					}
				]
			},
			{
				"key": "kez_raptor_dance_strikes",
				"id": "item_dark_carnival_affix_kez_raptor_dance_strikes",
				"abilityName": "猛禽之舞",
				"pickRate": 27.9,
				"sample": 12,
				"rows": [
					{
						"label": "斩击次数",
						"tiers": [
							"1",
							"2",
							"3",
							"4"
						]
					}
				]
			},
			{
				"key": "kez_raptor_dance_ravens_veil_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_kez_raptor_dance_ravens_veil_AbilityCooldown_AbilityManaCost",
				"abilityName": "猛禽之舞",
				"pickRate": 23.3,
				"sample": 10,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "kez_raptor_dance_ravens_veil_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_kez_raptor_dance_ravens_veil_AbilityCooldown_AbilityManaCost",
				"abilityName": "渡鸦之纱",
				"pickRate": 23.3,
				"sample": 10,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "kez_echo_slash_falcon_rush_level",
				"id": "item_dark_carnival_affix_kez_echo_slash_falcon_rush_level",
				"abilityName": "回音重斩",
				"pickRate": 7,
				"sample": 3,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "kez_echo_slash_falcon_rush_level",
				"id": "item_dark_carnival_affix_kez_echo_slash_falcon_rush_level",
				"abilityName": "天隼冲击",
				"pickRate": 7,
				"sample": 3,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "kez_grappling_claw_talon_toss_level",
				"id": "item_dark_carnival_affix_kez_grappling_claw_talon_toss_level",
				"abilityName": "制敌爪钩",
				"pickRate": 4.7,
				"sample": 2,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "kez_grappling_claw_talon_toss_level",
				"id": "item_dark_carnival_affix_kez_grappling_claw_talon_toss_level",
				"abilityName": "利爪飞掷",
				"pickRate": 4.7,
				"sample": 2,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "kez_kazurai_katana_shodo_sai_level",
				"id": "item_dark_carnival_affix_kez_kazurai_katana_shodo_sai_level",
				"abilityName": "影武长刀",
				"pickRate": 4.7,
				"sample": 2,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "kez_kazurai_katana_shodo_sai_level",
				"id": "item_dark_carnival_affix_kez_kazurai_katana_shodo_sai_level",
				"abilityName": "翔影之钗",
				"pickRate": 4.7,
				"sample": 2,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "kez_echo_slash_katana_strikes",
				"id": "item_dark_carnival_affix_kez_echo_slash_katana_strikes",
				"abilityName": "回音重斩",
				"pickRate": 2.3,
				"sample": 1,
				"rows": [
					{
						"label": "攻击次数",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "kez_raptor_dance_ravens_veil_level",
				"id": "item_dark_carnival_affix_kez_raptor_dance_ravens_veil_level",
				"abilityName": "猛禽之舞",
				"pickRate": 2.3,
				"sample": 1,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			},
			{
				"key": "kez_raptor_dance_ravens_veil_level",
				"id": "item_dark_carnival_affix_kez_raptor_dance_ravens_veil_level",
				"abilityName": "渡鸦之纱",
				"pickRate": 2.3,
				"sample": 1,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			},
			{
				"key": "kez_raptor_dance_damage",
				"id": "item_dark_carnival_affix_kez_raptor_dance_damage",
				"abilityName": "猛禽之舞",
				"pickRate": null,
				"sample": null,
				"rows": [
					{
						"label": "基础伤害",
						"tiers": [
							"60",
							"80",
							"100",
							"120"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_devils_will",
			"item_dc_arcanists_armor",
			"item_dc_apex",
			"item_dc_trident",
			"item_necronomicon_4",
			"item_dc_trickster_cloak",
			"item_dc_giants_ring",
			"item_dc_telescope",
			"item_wand_of_the_brine",
			"item_dc_spell_prism",
			"item_dc_havoc_hammer",
			"item_dc_force_boots",
			"item_dc_timeless_relic"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_clasureme_cloak",
				"item_dark_carnival_relic_gorgons_gem",
				"item_dark_carnival_relic_wild_raptors",
				"item_dark_carnival_relic_medic_spring",
				"item_dark_carnival_relic_cluster_charge",
				"item_dark_carnival_relic_bombastic_ordnance",
				"item_dark_carnival_relic_spare_coil",
				"item_dark_carnival_relic_arcane_bolt",
				"item_dark_carnival_relic_veil_of_avernus",
				"item_dark_carnival_relic_fire_remnant",
				"item_dark_carnival_relic_deploy_turrets",
				"item_dark_carnival_relic_death_ward",
				"item_dark_carnival_relic_trample_hooves",
				"item_dark_carnival_relic_froglings",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_frostbite_skull"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_nishai_totem",
				"item_dark_carnival_relic_tether",
				"item_dark_carnival_relic_stormcrafters_armor",
				"item_dark_carnival_relic_old_pebble",
				"item_dark_carnival_relic_holy_persuasion",
				"item_dark_carnival_relic_counter_helix",
				"item_dark_carnival_relic_curiosity",
				"item_dark_carnival_relic_caustic_finale",
				"item_dark_carnival_relic_wisp_spirits",
				"item_dark_carnival_relic_unicycle",
				"item_dark_carnival_relic_healing_ward"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_spare_coil",
				"pickRate": 56,
				"sample": 14,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_cluster_charge",
				"pickRate": 20,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_death_ward",
				"pickRate": 16,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 12,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_deploy_turrets",
				"pickRate": 12,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_arcane_bolt",
				"pickRate": 8,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_stormcrafters_armor",
				"pickRate": 8,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_bombastic_ordnance",
				"pickRate": 4,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_caustic_finale",
				"pickRate": 4,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_gorgons_gem",
				"pickRate": 4,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_nishai_totem",
				"pickRate": 4,
				"sample": 1,
				"availability": "flex"
			}
		],
		"augments": [
			{
				"key": "techies_reactive_tazer_damage",
				"id": "item_dark_carnival_affix_techies_reactive_tazer_damage",
				"abilityName": "活性电击",
				"pickRate": 60,
				"sample": 15,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "techies_reactive_tazer_duration",
				"id": "item_dark_carnival_affix_techies_reactive_tazer_duration",
				"abilityName": "活性电击",
				"pickRate": 60,
				"sample": 15,
				"rows": [
					{
						"label": "效果持续时间",
						"tiers": [
							"1",
							"1.5",
							"2",
							"2.5"
						]
					}
				]
			},
			{
				"key": "techies_land_mines_damage",
				"id": "item_dark_carnival_affix_techies_land_mines_damage",
				"abilityName": "感应地雷",
				"pickRate": 56,
				"sample": 14,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"125",
							"200",
							"275",
							"350"
						]
					}
				]
			},
			{
				"key": "techies_land_mines_radius",
				"id": "item_dark_carnival_affix_techies_land_mines_radius",
				"abilityName": "感应地雷",
				"pickRate": 44,
				"sample": 11,
				"rows": [
					{
						"label": "爆炸范围",
						"tiers": [
							"50",
							"75",
							"100",
							"125"
						]
					}
				]
			},
			{
				"key": "techies_sticky_bomb_damage",
				"id": "item_dark_carnival_affix_techies_sticky_bomb_damage",
				"abilityName": "粘性炸弹",
				"pickRate": 40,
				"sample": 10,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "techies_sticky_bomb_radius",
				"id": "item_dark_carnival_affix_techies_sticky_bomb_radius",
				"abilityName": "粘性炸弹",
				"pickRate": 40,
				"sample": 10,
				"rows": [
					{
						"label": "粘附作用范围",
						"tiers": [
							"50",
							"75",
							"100",
							"125"
						]
					},
					{
						"label": "爆炸范围",
						"tiers": [
							"50",
							"75",
							"100",
							"125"
						]
					}
				]
			},
			{
				"key": "techies_mutually_assured_destruction_bonus_mana_as_mana_regen",
				"id": "item_dark_carnival_affix_techies_mutually_assured_destruction_bonus_mana_as_mana_regen",
				"abilityName": "同归于尽",
				"pickRate": 32,
				"sample": 8,
				"rows": [
					{
						"label": "魔法值转为恢复",
						"tiers": [
							"0.05%",
							"0.1%",
							"0.15%",
							"0.2%"
						]
					}
				]
			},
			{
				"key": "techies_sticky_bomb_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_techies_sticky_bomb_AbilityCooldown_AbilityManaCost",
				"abilityName": "粘性炸弹",
				"pickRate": 32,
				"sample": 8,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "techies_suicide_damage",
				"id": "item_dark_carnival_affix_techies_suicide_damage",
				"abilityName": "爆破起飞！",
				"pickRate": 32,
				"sample": 8,
				"rows": [
					{
						"label": "全额伤害",
						"tiers": [
							"220",
							"315",
							"410",
							"505"
						]
					}
				]
			},
			{
				"key": "techies_reactive_tazer_bonus_ms",
				"id": "item_dark_carnival_affix_techies_reactive_tazer_bonus_ms",
				"abilityName": "活性电击",
				"pickRate": 28,
				"sample": 7,
				"rows": [
					{
						"label": "移动速度加成",
						"tiers": [
							"6%",
							"8%",
							"10%",
							"12%"
						]
					}
				]
			},
			{
				"key": "techies_suicide_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_techies_suicide_AbilityCooldown_AbilityManaCost",
				"abilityName": "爆破起飞！",
				"pickRate": 28,
				"sample": 7,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "techies_reactive_tazer_level",
				"id": "item_dark_carnival_affix_techies_reactive_tazer_level",
				"abilityName": "活性电击",
				"pickRate": 24,
				"sample": 6,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "techies_suicide_radius",
				"id": "item_dark_carnival_affix_techies_suicide_radius",
				"abilityName": "爆破起飞！",
				"pickRate": 24,
				"sample": 6,
				"rows": [
					{
						"label": "爆炸范围",
						"tiers": [
							"65",
							"100",
							"135",
							"170"
						]
					}
				]
			},
			{
				"key": "techies_suicide_level",
				"id": "item_dark_carnival_affix_techies_suicide_level",
				"abilityName": "爆破起飞！",
				"pickRate": 12,
				"sample": 3,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "techies_land_mines_AbilityCharges_AbilityManaCost",
				"id": "item_dark_carnival_affix_techies_land_mines_AbilityCharges_AbilityManaCost",
				"abilityName": "感应地雷",
				"pickRate": 8,
				"sample": 2,
				"rows": [
					{
						"label": "充能次数",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"0",
							"0",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "techies_sticky_bomb_level",
				"id": "item_dark_carnival_affix_techies_sticky_bomb_level",
				"abilityName": "粘性炸弹",
				"pickRate": 8,
				"sample": 2,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "techies_land_mines_level",
				"id": "item_dark_carnival_affix_techies_land_mines_level",
				"abilityName": "感应地雷",
				"pickRate": null,
				"sample": null,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_devils_will",
			"item_dc_arcanists_armor",
			"item_dc_apex",
			"item_dc_trident",
			"item_necronomicon_4",
			"item_dc_trickster_cloak",
			"item_dc_telescope",
			"item_wand_of_the_brine",
			"item_dc_spell_prism",
			"item_dc_paladin_sword",
			"item_dc_force_boots",
			"item_dc_timeless_relic",
			"item_dc_khanda"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_wheel_of_fortune",
				"item_dark_carnival_relic_fatespinners_threads",
				"item_dark_carnival_relic_pyromancers_flint",
				"item_dark_carnival_relic_false_prophets_manuscripts",
				"item_dark_carnival_relic_clasureme_cloak",
				"item_dark_carnival_relic_gorgons_gem",
				"item_dark_carnival_relic_stormcrafters_armor",
				"item_dark_carnival_relic_chaotic_sacrifice",
				"item_dark_carnival_relic_arcane_bolt",
				"item_dark_carnival_relic_tether",
				"item_dark_carnival_relic_purification",
				"item_dark_carnival_relic_froglings",
				"item_dark_carnival_relic_shadow_wave",
				"item_dark_carnival_relic_veil_of_avernus",
				"item_dark_carnival_relic_frostbite_skull",
				"item_dark_carnival_relic_curiosity"
			],
			"flex": [
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_sun_beam",
				"item_dark_carnival_relic_shukuchi",
				"item_dark_carnival_relic_death_ward",
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_overload",
				"item_dark_carnival_relic_fatal_bonds",
				"item_dark_carnival_relic_deploy_turrets",
				"item_dark_carnival_relic_runic_infusion",
				"item_dark_carnival_relic_wisp_spirits",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_whirling_death",
				"item_dark_carnival_relic_caustic_finale",
				"item_dark_carnival_relic_unicycle"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_false_prophets_manuscripts",
				"pickRate": 48,
				"sample": 12,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_deploy_turrets",
				"pickRate": 40,
				"sample": 10,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_fatespinners_threads",
				"pickRate": 20,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_pyromancers_flint",
				"pickRate": 16,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_arcane_bolt",
				"pickRate": 12,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_wheel_of_fortune",
				"pickRate": 12,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_frostbite_skull",
				"pickRate": 8,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 4,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_caustic_finale",
				"pickRate": 4,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_chaotic_sacrifice",
				"pickRate": 4,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_curiosity",
				"pickRate": 4,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_froglings",
				"pickRate": 4,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_gorgons_gem",
				"pickRate": 4,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_shadow_wave",
				"pickRate": 4,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_shopkeepers_favor",
				"pickRate": 4,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_tether",
				"pickRate": 4,
				"sample": 1,
				"availability": "primary"
			}
		],
		"augments": [
			{
				"key": "oracle_false_promise_dc_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_oracle_false_promise_dc_AbilityCooldown_AbilityManaCost",
				"abilityName": "虚妄之诺",
				"pickRate": 64,
				"sample": 16,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "oracle_rain_of_destiny_dc_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_oracle_rain_of_destiny_dc_AbilityCooldown_AbilityManaCost",
				"abilityName": "天命之雨",
				"pickRate": 52,
				"sample": 13,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "oracle_diviners_deck_dc_cards_pulled",
				"id": "item_dark_carnival_affix_oracle_diviners_deck_dc_cards_pulled",
				"abilityName": "占卜师牌组",
				"pickRate": 48,
				"sample": 12,
				"rows": [
					{
						"label": "塔罗牌加成",
						"tiers": [
							"50%",
							"75%",
							"100%",
							"125%"
						]
					}
				]
			},
			{
				"key": "oracle_false_promise_dc_duration",
				"id": "item_dark_carnival_affix_oracle_false_promise_dc_duration",
				"abilityName": "虚妄之诺",
				"pickRate": 48,
				"sample": 12,
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"1",
							"1.5",
							"2",
							"2.5"
						]
					}
				]
			},
			{
				"key": "oracle_false_promise_dc_heal_amp_pct",
				"id": "item_dark_carnival_affix_oracle_false_promise_dc_heal_amp_pct",
				"abilityName": "虚妄之诺",
				"pickRate": 44,
				"sample": 11,
				"rows": [
					{
						"label": "结算治疗增强",
						"tiers": [
							"20%",
							"30%",
							"40%",
							"50%"
						]
					}
				]
			},
			{
				"key": "oracle_purifying_flames_dc_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_oracle_purifying_flames_dc_AbilityCooldown_AbilityManaCost",
				"abilityName": "涤罪之焰",
				"pickRate": 44,
				"sample": 11,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "oracle_fates_edict_dc_damage_reduction_pct",
				"id": "item_dark_carnival_affix_oracle_fates_edict_dc_damage_reduction_pct",
				"abilityName": "命运敕令",
				"pickRate": 40,
				"sample": 10,
				"rows": [
					{
						"label": "攻击力/技能伤害降低",
						"tiers": [
							"1%",
							"2%",
							"3%",
							"4%"
						]
					}
				]
			},
			{
				"key": "oracle_fates_edict_dc_AbilityChargeRestoreTime",
				"id": "item_dark_carnival_affix_oracle_fates_edict_dc_AbilityChargeRestoreTime",
				"abilityName": "命运敕令",
				"pickRate": 36,
				"sample": 9,
				"rows": [
					{
						"label": "AbilityChargeRestoreTime",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					}
				]
			},
			{
				"key": "oracle_rain_of_destiny_dc_damage_duration_radius",
				"id": "item_dark_carnival_affix_oracle_rain_of_destiny_dc_damage_duration_radius",
				"abilityName": "天命之雨",
				"pickRate": 36,
				"sample": 9,
				"rows": [
					{
						"label": "每秒伤害/治疗",
						"tiers": [
							"5",
							"10",
							"15",
							"20"
						]
					},
					{
						"label": "持续时间",
						"tiers": [
							"0.5",
							"1",
							"1.5",
							"2"
						]
					},
					{
						"label": "范围",
						"tiers": [
							"50",
							"100",
							"150",
							"200"
						]
					}
				]
			},
			{
				"key": "oracle_fates_edict_dc_duration",
				"id": "item_dark_carnival_affix_oracle_fates_edict_dc_duration",
				"abilityName": "命运敕令",
				"pickRate": 32,
				"sample": 8,
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"0.5",
							"1",
							"1.5",
							"2"
						]
					}
				]
			},
			{
				"key": "oracle_purifying_flames_dc_heal_per_second",
				"id": "item_dark_carnival_affix_oracle_purifying_flames_dc_heal_per_second",
				"abilityName": "涤罪之焰",
				"pickRate": 32,
				"sample": 8,
				"rows": [
					{
						"label": "每秒治疗量",
						"tiers": [
							"15",
							"20",
							"25",
							"30"
						]
					},
					{
						"label": "治疗生命值总量",
						"tiers": [
							"150",
							"200",
							"250",
							"300"
						]
					}
				]
			},
			{
				"key": "oracle_fortunes_end_dc_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_oracle_fortunes_end_dc_AbilityCooldown_AbilityManaCost",
				"abilityName": "气运之末",
				"pickRate": 28,
				"sample": 7,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "oracle_fates_edict_dc_AbilityCastRange_AbilityManaCost",
				"id": "item_dark_carnival_affix_oracle_fates_edict_dc_AbilityCastRange_AbilityManaCost",
				"abilityName": "命运敕令",
				"pickRate": 24,
				"sample": 6,
				"rows": [
					{
						"label": "施法距离",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "oracle_fortunes_end_dc_damage",
				"id": "item_dark_carnival_affix_oracle_fortunes_end_dc_damage",
				"abilityName": "气运之末",
				"pickRate": 24,
				"sample": 6,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"65",
							"130",
							"195",
							"260"
						]
					}
				]
			},
			{
				"key": "oracle_purifying_flames_dc_damage",
				"id": "item_dark_carnival_affix_oracle_purifying_flames_dc_damage",
				"abilityName": "涤罪之焰",
				"pickRate": 20,
				"sample": 5,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"125",
							"190",
							"255",
							"320"
						]
					}
				]
			},
			{
				"key": "oracle_fortunes_end_dc_purge_duration_radius",
				"id": "item_dark_carnival_affix_oracle_fortunes_end_dc_purge_duration_radius",
				"abilityName": "气运之末",
				"pickRate": 16,
				"sample": 4,
				"rows": [
					{
						"label": "最短缠绕时间",
						"tiers": [
							"0.35",
							"0.65",
							"0.95",
							"1.25"
						]
					},
					{
						"label": "最长缠绕时间",
						"tiers": [
							"0.35",
							"0.65",
							"0.95",
							"1.25"
						]
					},
					{
						"label": "范围",
						"tiers": [
							"65",
							"100",
							"135",
							"170"
						]
					}
				]
			},
			{
				"key": "oracle_fortunes_end_dc_level",
				"id": "item_dark_carnival_affix_oracle_fortunes_end_dc_level",
				"abilityName": "气运之末",
				"pickRate": 12,
				"sample": 3,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "oracle_purifying_flames_dc_level",
				"id": "item_dark_carnival_affix_oracle_purifying_flames_dc_level",
				"abilityName": "涤罪之焰",
				"pickRate": 8,
				"sample": 2,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "oracle_false_promise_dc_level",
				"id": "item_dark_carnival_affix_oracle_false_promise_dc_level",
				"abilityName": "虚妄之诺",
				"pickRate": null,
				"sample": null,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_devils_will",
			"item_dc_apex",
			"item_dc_trident",
			"item_necronomicon_4",
			"item_dc_vindicators_axe",
			"item_slippers_of_the_abyss",
			"item_wand_of_the_brine",
			"item_dc_elven_tunic",
			"item_treads_of_ermacor",
			"item_dc_spell_prism",
			"item_dc_paladin_sword",
			"item_dc_princes_knife",
			"item_dc_timeless_relic"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_eldwurms_heart",
				"item_dark_carnival_relic_oyo_malt_draught",
				"item_dark_carnival_relic_clasureme_cloak",
				"item_dark_carnival_relic_trample_hooves",
				"item_dark_carnival_relic_dimensional_blade",
				"item_dark_carnival_relic_rift_aid_kit",
				"item_dark_carnival_relic_reverberating_gloves",
				"item_dark_carnival_relic_aether_echoes",
				"item_dark_carnival_relic_caustic_finale",
				"item_dark_carnival_relic_veil_of_avernus",
				"item_dark_carnival_relic_nishai_totem",
				"item_dark_carnival_relic_old_pebble",
				"item_dark_carnival_relic_overload",
				"item_dark_carnival_relic_fire_remnant",
				"item_dark_carnival_relic_frostbite_skull",
				"item_dark_carnival_relic_arcane_bolt"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_admirals_cutlass",
				"item_dark_carnival_relic_dark_rift_scythe",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_moon_glaive",
				"item_dark_carnival_relic_stormcrafters_armor",
				"item_dark_carnival_relic_death_ward",
				"item_dark_carnival_relic_jaw_of_the_vile",
				"item_dark_carnival_relic_lightning_hands",
				"item_dark_carnival_relic_kraken_shell",
				"item_dark_carnival_relic_counter_helix",
				"item_dark_carnival_relic_wisp_spirits",
				"item_dark_carnival_relic_gummy_vitamin",
				"item_dark_carnival_relic_whirling_death",
				"item_dark_carnival_relic_unicycle"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_dimensional_blade",
				"pickRate": 50.8,
				"sample": 30,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_fire_remnant",
				"pickRate": 25.4,
				"sample": 15,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_aether_echoes",
				"pickRate": 20.3,
				"sample": 12,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_nishai_totem",
				"pickRate": 20.3,
				"sample": 12,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_rift_aid_kit",
				"pickRate": 11.9,
				"sample": 7,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_reverberating_gloves",
				"pickRate": 8.5,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_shopkeepers_favor",
				"pickRate": 8.5,
				"sample": 5,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_caustic_finale",
				"pickRate": 6.8,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_death_ward",
				"pickRate": 6.8,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_dark_rift_scythe",
				"pickRate": 5.1,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_frostbite_skull",
				"pickRate": 5.1,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_goblins_greed",
				"pickRate": 5.1,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_admirals_cutlass",
				"pickRate": 3.4,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 3.4,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_lightning_hands",
				"pickRate": 3.4,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_overload",
				"pickRate": 3.4,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_oyo_malt_draught",
				"pickRate": 3.4,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_whirling_death",
				"pickRate": 3.4,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_jaw_of_the_vile",
				"pickRate": 1.7,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_supernova",
				"pickRate": 1.7,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_veil_of_avernus",
				"pickRate": 1.7,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_wisp_spirits",
				"pickRate": 1.7,
				"sample": 1,
				"availability": "flex"
			}
		],
		"augments": [
			{
				"key": "void_spirit_intrinsic_edge_dc_stat_bonus",
				"id": "item_dark_carnival_affix_void_spirit_intrinsic_edge_dc_stat_bonus",
				"abilityName": "内在优势",
				"pickRate": 69.5,
				"sample": 41,
				"rows": [
					{
						"label": "次级属性加成",
						"tiers": [
							"6%",
							"9%",
							"12%",
							"15%"
						]
					},
					{
						"label": "属性伤害加成",
						"tiers": [
							"4%",
							"6%",
							"8%",
							"10%"
						]
					}
				]
			},
			{
				"key": "void_spirit_astral_step_AbilityChargeRestoreTime_AbilityManaCost",
				"id": "item_dark_carnival_affix_void_spirit_astral_step_AbilityChargeRestoreTime_AbilityManaCost",
				"abilityName": "太虚之径",
				"pickRate": 66.1,
				"sample": 39,
				"rows": [
					{
						"label": "AbilityChargeRestoreTime",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "void_spirit_astral_step_pop_damage_movement_slow",
				"id": "item_dark_carnival_affix_void_spirit_astral_step_pop_damage_movement_slow",
				"abilityName": "太虚之径",
				"pickRate": 66.1,
				"sample": 39,
				"rows": [
					{
						"label": "太虚印记伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					},
					{
						"label": "移动速度减缓",
						"tiers": [
							"20%",
							"25%",
							"30%",
							"35%"
						]
					}
				]
			},
			{
				"key": "void_spirit_astral_step_max_travel_distance",
				"id": "item_dark_carnival_affix_void_spirit_astral_step_max_travel_distance",
				"abilityName": "太虚之径",
				"pickRate": 55.9,
				"sample": 33,
				"rows": [
					{
						"label": "距离",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					},
					{
						"label": "额外物品威力",
						"tiers": [
							"10%",
							"15%",
							"20%",
							"25%"
						]
					}
				]
			},
			{
				"key": "void_spirit_dissimilate_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_void_spirit_dissimilate_AbilityCooldown_AbilityManaCost",
				"abilityName": "异化",
				"pickRate": 50.8,
				"sample": 30,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "void_spirit_aether_remnant_dc_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_void_spirit_aether_remnant_dc_AbilityCooldown_AbilityManaCost",
				"abilityName": "残阴",
				"pickRate": 45.8,
				"sample": 27,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "void_spirit_aether_remnant_dc_impact_damage",
				"id": "item_dark_carnival_affix_void_spirit_aether_remnant_dc_impact_damage",
				"abilityName": "残阴",
				"pickRate": 44.1,
				"sample": 26,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "void_spirit_dissimilate_damage",
				"id": "item_dark_carnival_affix_void_spirit_dissimilate_damage",
				"abilityName": "异化",
				"pickRate": 40.7,
				"sample": 24,
				"rows": [
					{
						"label": "AbilityDamage",
						"tiers": [
							"125",
							"190",
							"255",
							"320"
						]
					}
				]
			},
			{
				"key": "void_spirit_resonant_pulse_dc_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_void_spirit_resonant_pulse_dc_AbilityCooldown_AbilityManaCost",
				"abilityName": "共鸣脉冲",
				"pickRate": 37.3,
				"sample": 22,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "void_spirit_resonant_pulse_dc_damage",
				"id": "item_dark_carnival_affix_void_spirit_resonant_pulse_dc_damage",
				"abilityName": "共鸣脉冲",
				"pickRate": 33.9,
				"sample": 20,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "void_spirit_resonant_pulse_dc_barrier",
				"id": "item_dark_carnival_affix_void_spirit_resonant_pulse_dc_barrier",
				"abilityName": "共鸣脉冲",
				"pickRate": 32.2,
				"sample": 19,
				"rows": [
					{
						"label": "基础伤害护盾",
						"tiers": [
							"80",
							"120",
							"160",
							"200"
						]
					},
					{
						"label": "每个击中队长提供护盾",
						"tiers": [
							"20",
							"30",
							"40",
							"50"
						]
					},
					{
						"label": "每个击中单位提供护盾",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "void_spirit_aether_remnant_dc_pull_duration",
				"id": "item_dark_carnival_affix_void_spirit_aether_remnant_dc_pull_duration",
				"abilityName": "残阴",
				"pickRate": 28.8,
				"sample": 17,
				"rows": [
					{
						"label": "牵引持续时间",
						"tiers": [
							"0.6",
							"0.8",
							"1",
							"1.2"
						]
					},
					{
						"label": "观察距离",
						"tiers": [
							"60",
							"90",
							"120",
							"150"
						]
					},
					{
						"label": "观察范围",
						"tiers": [
							"20",
							"30",
							"40",
							"50"
						]
					}
				]
			},
			{
				"key": "void_spirit_resonant_pulse_dc_scepter_mark_pct",
				"id": "item_dark_carnival_affix_void_spirit_resonant_pulse_dc_scepter_mark_pct",
				"abilityName": "共鸣脉冲",
				"pickRate": 13.6,
				"sample": 8,
				"rows": [
					{
						"label": "印记威力",
						"tiers": [
							"5%",
							"10%",
							"15%",
							"20%"
						]
					}
				]
			},
			{
				"key": "void_spirit_resonant_pulse_dc_level",
				"id": "item_dark_carnival_affix_void_spirit_resonant_pulse_dc_level",
				"abilityName": "共鸣脉冲",
				"pickRate": 11.9,
				"sample": 7,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "void_spirit_aether_remnant_dc_level",
				"id": "item_dark_carnival_affix_void_spirit_aether_remnant_dc_level",
				"abilityName": "残阴",
				"pickRate": 8.5,
				"sample": 5,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "void_spirit_dissimilate_level",
				"id": "item_dark_carnival_affix_void_spirit_dissimilate_level",
				"abilityName": "异化",
				"pickRate": 8.5,
				"sample": 5,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "void_spirit_astral_step_level",
				"id": "item_dark_carnival_affix_void_spirit_astral_step_level",
				"abilityName": "太虚之径",
				"pickRate": 5.1,
				"sample": 3,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			},
			{
				"key": "void_spirit_resonant_pulse_dc_max_charges",
				"id": "item_dark_carnival_affix_void_spirit_resonant_pulse_dc_max_charges",
				"abilityName": "共鸣脉冲",
				"pickRate": 1.7,
				"sample": 1,
				"rows": [
					{
						"label": "最大能量点数",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_arcanists_armor",
			"item_dc_apex",
			"item_dc_trident",
			"item_necronomicon_4",
			"item_watchers_gaze",
			"item_dc_trickster_cloak",
			"item_dc_telescope",
			"item_wand_of_the_brine",
			"item_treads_of_ermacor",
			"item_dc_spell_prism",
			"item_dc_force_boots",
			"item_dc_timeless_relic"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_clasureme_cloak",
				"item_dark_carnival_relic_gorgons_gem",
				"item_dark_carnival_relic_stormcrafters_armor",
				"item_dark_carnival_relic_chaotic_sacrifice",
				"item_dark_carnival_relic_holy_persuasion",
				"item_dark_carnival_relic_tailwind",
				"item_dark_carnival_relic_dezun_charm",
				"item_dark_carnival_relic_gravediggers_cloak",
				"item_dark_carnival_relic_hexbloom_orchid",
				"item_dark_carnival_relic_nothl_sigil",
				"item_dark_carnival_relic_death_ward",
				"item_dark_carnival_relic_tether",
				"item_dark_carnival_relic_purification",
				"item_dark_carnival_relic_froglings",
				"item_dark_carnival_relic_healing_hammer",
				"item_dark_carnival_relic_overload"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_arcane_bolt",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_side_gunner",
				"item_dark_carnival_relic_gatling_core",
				"item_dark_carnival_relic_wild_raptors",
				"item_dark_carnival_relic_lightning_hands",
				"item_dark_carnival_relic_old_pebble",
				"item_dark_carnival_relic_eldwurms_heart",
				"item_dark_carnival_relic_proximity_mine",
				"item_dark_carnival_relic_deploy_turrets",
				"item_dark_carnival_relic_healing_ward",
				"item_dark_carnival_relic_sun_beam",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_fatal_bonds",
				"item_dark_carnival_relic_shukuchi",
				"item_dark_carnival_relic_unicycle"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_hexbloom_orchid",
				"pickRate": 37.9,
				"sample": 11,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_nothl_sigil",
				"pickRate": 20.7,
				"sample": 6,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 13.8,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_dezun_charm",
				"pickRate": 13.8,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_froglings",
				"pickRate": 13.8,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_purification",
				"pickRate": 10.3,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_shopkeepers_favor",
				"pickRate": 10.3,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_sun_beam",
				"pickRate": 10.3,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_chaotic_sacrifice",
				"pickRate": 6.9,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_deploy_turrets",
				"pickRate": 6.9,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_fatal_bonds",
				"pickRate": 6.9,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_gravediggers_cloak",
				"pickRate": 6.9,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_clasureme_cloak",
				"pickRate": 3.4,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_eldwurms_heart",
				"pickRate": 3.4,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_gorgons_gem",
				"pickRate": 3.4,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_healing_hammer",
				"pickRate": 3.4,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_healing_ward",
				"pickRate": 3.4,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_lightning_hands",
				"pickRate": 3.4,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_side_gunner",
				"pickRate": 3.4,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_stormcrafters_armor",
				"pickRate": 3.4,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_supernova",
				"pickRate": 3.4,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_tailwind",
				"pickRate": 3.4,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_tether",
				"pickRate": 3.4,
				"sample": 1,
				"availability": "primary"
			}
		],
		"augments": [
			{
				"key": "dazzle_shadow_wave_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_dazzle_shadow_wave_AbilityCooldown_AbilityManaCost",
				"abilityName": "暗影波",
				"pickRate": 72.4,
				"sample": 21,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "dazzle_shallow_grave_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_dazzle_shallow_grave_AbilityCooldown_AbilityManaCost",
				"abilityName": "薄葬",
				"pickRate": 69,
				"sample": 20,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "dazzle_shadow_wave_max_targets",
				"id": "item_dark_carnival_affix_dazzle_shadow_wave_max_targets",
				"abilityName": "暗影波",
				"pickRate": 62.1,
				"sample": 18,
				"rows": [
					{
						"label": "最大目标数",
						"tiers": [
							"2",
							"3",
							"4",
							"5"
						]
					},
					{
						"label": "最大治疗目标数",
						"tiers": [
							"2",
							"3",
							"4",
							"5"
						]
					}
				]
			},
			{
				"key": "dazzle_innate_weave_armor_change",
				"id": "item_dark_carnival_affix_dazzle_innate_weave_armor_change",
				"abilityName": "编织",
				"pickRate": 58.6,
				"sample": 17,
				"rows": [
					{
						"label": "每次叠加改变护甲",
						"tiers": [
							"0.2",
							"0.3",
							"0.4",
							"0.5"
						]
					}
				]
			},
			{
				"key": "dazzle_shallow_grave_duration",
				"id": "item_dark_carnival_affix_dazzle_shallow_grave_duration",
				"abilityName": "薄葬",
				"pickRate": 58.6,
				"sample": 17,
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"0.4",
							"0.6",
							"0.8",
							"1"
						]
					}
				]
			},
			{
				"key": "dazzle_shadow_wave_damage",
				"id": "item_dark_carnival_affix_dazzle_shadow_wave_damage",
				"abilityName": "暗影波",
				"pickRate": 55.2,
				"sample": 16,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"60",
							"90",
							"120",
							"150"
						]
					}
				]
			},
			{
				"key": "dazzle_nothl_projection_max_duration",
				"id": "item_dark_carnival_affix_dazzle_nothl_projection_max_duration",
				"abilityName": "虚无投影",
				"pickRate": 48.3,
				"sample": 14,
				"rows": [
					{
						"label": "最大持续时间",
						"tiers": [
							"2",
							"3",
							"4",
							"5"
						]
					}
				]
			},
			{
				"key": "dazzle_poison_touch_damage",
				"id": "item_dark_carnival_affix_dazzle_poison_touch_damage",
				"abilityName": "剧毒之触",
				"pickRate": 37.9,
				"sample": 11,
				"rows": [
					{
						"label": "每秒伤害",
						"tiers": [
							"16",
							"24",
							"32",
							"40"
						]
					}
				]
			},
			{
				"key": "dazzle_poison_touch_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_dazzle_poison_touch_AbilityCooldown_AbilityManaCost",
				"abilityName": "剧毒之触",
				"pickRate": 31,
				"sample": 9,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "dazzle_poison_touch_targets",
				"id": "item_dark_carnival_affix_dazzle_poison_touch_targets",
				"abilityName": "剧毒之触",
				"pickRate": 31,
				"sample": 9,
				"rows": [
					{
						"label": "目标数",
						"tiers": [
							"6",
							"9",
							"12",
							"15"
						]
					}
				]
			},
			{
				"key": "dazzle_shallow_grave_heal_amplify",
				"id": "item_dark_carnival_affix_dazzle_shallow_grave_heal_amplify",
				"abilityName": "薄葬",
				"pickRate": 31,
				"sample": 9,
				"rows": [
					{
						"label": "每缺失10%生命增强治疗",
						"tiers": [
							"6%",
							"9%",
							"12%",
							"15%"
						]
					}
				]
			},
			{
				"key": "dazzle_nothl_projection_AbilityCastRange_leash_start",
				"id": "item_dark_carnival_affix_dazzle_nothl_projection_AbilityCastRange_leash_start",
				"abilityName": "虚无投影",
				"pickRate": 27.6,
				"sample": 8,
				"rows": [
					{
						"label": "施法距离",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "dazzle_nothl_projection_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_dazzle_nothl_projection_AbilityCooldown_AbilityManaCost",
				"abilityName": "虚无投影",
				"pickRate": 27.6,
				"sample": 8,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "dazzle_shallow_grave_level",
				"id": "item_dark_carnival_affix_dazzle_shallow_grave_level",
				"abilityName": "薄葬",
				"pickRate": 27.6,
				"sample": 8,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "dazzle_shadow_wave_level",
				"id": "item_dark_carnival_affix_dazzle_shadow_wave_level",
				"abilityName": "暗影波",
				"pickRate": 24.1,
				"sample": 7,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "dazzle_nothl_projection_level",
				"id": "item_dark_carnival_affix_dazzle_nothl_projection_level",
				"abilityName": "虚无投影",
				"pickRate": 6.9,
				"sample": 2,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			},
			{
				"key": "dazzle_poison_touch_level",
				"id": "item_dark_carnival_affix_dazzle_poison_touch_level",
				"abilityName": "剧毒之触",
				"pickRate": 6.9,
				"sample": 2,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_vermillion_robe",
			"item_dc_devils_will",
			"item_dc_arcanists_armor",
			"item_dc_apex",
			"item_necronomicon_4",
			"item_dc_trickster_cloak",
			"item_dc_giants_ring",
			"item_dc_spell_prism",
			"item_dc_havoc_hammer",
			"item_dc_paladin_sword",
			"item_dc_force_boots",
			"item_dc_timeless_relic",
			"item_dc_minotaur_horn"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_oyo_malt_draught",
				"item_dark_carnival_relic_clasureme_cloak",
				"item_dark_carnival_relic_trample_hooves",
				"item_dark_carnival_relic_wild_raptors",
				"item_dark_carnival_relic_lifeline_chain",
				"item_dark_carnival_relic_warped_saw",
				"item_dark_carnival_relic_barbed_plate",
				"item_dark_carnival_relic_whirlwind_rig",
				"item_dark_carnival_relic_old_pebble",
				"item_dark_carnival_relic_counter_helix",
				"item_dark_carnival_relic_veil_of_avernus",
				"item_dark_carnival_relic_wisp_spirits",
				"item_dark_carnival_relic_death_ward",
				"item_dark_carnival_relic_proximity_mine",
				"item_dark_carnival_relic_deploy_turrets",
				"item_dark_carnival_relic_nishai_totem"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_gorgons_gem",
				"item_dark_carnival_relic_stormcrafters_armor",
				"item_dark_carnival_relic_curiosity",
				"item_dark_carnival_relic_kraken_shell",
				"item_dark_carnival_relic_frostbite_skull",
				"item_dark_carnival_relic_bristleback",
				"item_dark_carnival_relic_healing_ward",
				"item_dark_carnival_relic_shadow_wave",
				"item_dark_carnival_relic_fire_remnant",
				"item_dark_carnival_relic_arcane_bolt",
				"item_dark_carnival_relic_bone_guard",
				"item_dark_carnival_relic_unicycle"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_barbed_plate",
				"pickRate": 27.8,
				"sample": 15,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_warped_saw",
				"pickRate": 20.4,
				"sample": 11,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_gorgons_gem",
				"pickRate": 18.5,
				"sample": 10,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_death_ward",
				"pickRate": 14.8,
				"sample": 8,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_deploy_turrets",
				"pickRate": 14.8,
				"sample": 8,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_nishai_totem",
				"pickRate": 14.8,
				"sample": 8,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_veil_of_avernus",
				"pickRate": 9.3,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_curiosity",
				"pickRate": 7.4,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_frostbite_skull",
				"pickRate": 7.4,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_proximity_mine",
				"pickRate": 7.4,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_bristleback",
				"pickRate": 5.6,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_goblins_greed",
				"pickRate": 5.6,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_shadow_wave",
				"pickRate": 5.6,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_strygwyrs_tooth",
				"pickRate": 5.6,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_arcane_bolt",
				"pickRate": 3.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_clasureme_cloak",
				"pickRate": 3.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_shopkeepers_favor",
				"pickRate": 3.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_stormcrafters_armor",
				"pickRate": 3.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_whirlwind_rig",
				"pickRate": 3.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_wild_raptors",
				"pickRate": 3.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 1.9,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_healing_ward",
				"pickRate": 1.9,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_lifeline_chain",
				"pickRate": 1.9,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_supernova",
				"pickRate": 1.9,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_wisp_spirits",
				"pickRate": 1.9,
				"sample": 1,
				"availability": "primary"
			}
		],
		"augments": [
			{
				"key": "shredder_chakram_damage",
				"id": "item_dark_carnival_affix_shredder_chakram_damage",
				"abilityName": "锯齿飞轮",
				"pickRate": 85.2,
				"sample": 46,
				"rows": [
					{
						"label": "飞行伤害",
						"tiers": [
							"80",
							"120",
							"160",
							"200"
						]
					},
					{
						"label": "每秒造成伤害",
						"tiers": [
							"40",
							"60",
							"80",
							"100"
						]
					}
				]
			},
			{
				"key": "shredder_chakram_radius",
				"id": "item_dark_carnival_affix_shredder_chakram_radius",
				"abilityName": "锯齿飞轮",
				"pickRate": 55.6,
				"sample": 30,
				"rows": [
					{
						"label": "作用范围",
						"tiers": [
							"50",
							"75",
							"100",
							"125"
						]
					}
				]
			},
			{
				"key": "shredder_whirling_death_damage_tree_damage_scale",
				"id": "item_dark_carnival_affix_shredder_whirling_death_damage_tree_damage_scale",
				"abilityName": "死亡旋风",
				"pickRate": 46.3,
				"sample": 25,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					},
					{
						"label": "树倒额外伤害",
						"tiers": [
							"8",
							"11",
							"14",
							"17"
						]
					}
				]
			},
			{
				"key": "shredder_reactive_armor_stack_limit",
				"id": "item_dark_carnival_affix_shredder_reactive_armor_stack_limit",
				"abilityName": "活性护甲",
				"pickRate": 44.4,
				"sample": 24,
				"rows": [
					{
						"label": "最大叠加层数",
						"tiers": [
							"5",
							"8",
							"11",
							"14"
						]
					}
				]
			},
			{
				"key": "shredder_exposure_therapy_mana_restore",
				"id": "item_dark_carnival_affix_shredder_exposure_therapy_mana_restore",
				"abilityName": "暴露疗法",
				"pickRate": 38.9,
				"sample": 21,
				"rows": [
					{
						"label": "魔法回复",
						"tiers": [
							"1",
							"2",
							"3",
							"4"
						]
					}
				]
			},
			{
				"key": "shredder_whirling_death_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_shredder_whirling_death_AbilityCooldown_AbilityManaCost",
				"abilityName": "死亡旋风",
				"pickRate": 38.9,
				"sample": 21,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "shredder_reactive_armor_stack_duration",
				"id": "item_dark_carnival_affix_shredder_reactive_armor_stack_duration",
				"abilityName": "活性护甲",
				"pickRate": 37,
				"sample": 20,
				"rows": [
					{
						"label": "叠加效果持续时间",
						"tiers": [
							"1.75",
							"2",
							"2.25",
							"2.5"
						]
					}
				]
			},
			{
				"key": "shredder_timber_chain_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_shredder_timber_chain_AbilityCooldown_AbilityManaCost",
				"abilityName": "伐木锯链",
				"pickRate": 35.2,
				"sample": 19,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "shredder_reactive_armor_bonus_armor_bonus_hp_regen",
				"id": "item_dark_carnival_affix_shredder_reactive_armor_bonus_armor_bonus_hp_regen",
				"abilityName": "活性护甲",
				"pickRate": 33.3,
				"sample": 18,
				"rows": [
					{
						"label": "额外护甲",
						"tiers": [
							"0.15",
							"0.25",
							"0.35",
							"0.45"
						]
					},
					{
						"label": "额外生命恢复",
						"tiers": [
							"0.15",
							"0.25",
							"0.35",
							"0.45"
						]
					}
				]
			},
			{
				"key": "shredder_timber_chain_AbilityCastRange_speed",
				"id": "item_dark_carnival_affix_shredder_timber_chain_AbilityCastRange_speed",
				"abilityName": "伐木锯链",
				"pickRate": 29.6,
				"sample": 16,
				"rows": [
					{
						"label": "施法距离",
						"tiers": [
							"190",
							"285",
							"380",
							"475"
						]
					},
					{
						"label": "速度",
						"tiers": [
							"375",
							"565",
							"755",
							"945"
						]
					}
				]
			},
			{
				"key": "shredder_timber_chain_radius_damage",
				"id": "item_dark_carnival_affix_shredder_timber_chain_radius_damage",
				"abilityName": "伐木锯链",
				"pickRate": 29.6,
				"sample": 16,
				"rows": [
					{
						"label": "范围",
						"tiers": [
							"50",
							"75",
							"100",
							"125"
						]
					},
					{
						"label": "伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "shredder_whirling_death_radius",
				"id": "item_dark_carnival_affix_shredder_whirling_death_radius",
				"abilityName": "死亡旋风",
				"pickRate": 29.6,
				"sample": 16,
				"rows": [
					{
						"label": "范围",
						"tiers": [
							"65",
							"100",
							"135",
							"170"
						]
					},
					{
						"label": "每个击中单位提供属性",
						"tiers": [
							"0.35",
							"0.65",
							"0.95",
							"1.25"
						]
					}
				]
			},
			{
				"key": "shredder_flamethrower_duration",
				"id": "item_dark_carnival_affix_shredder_flamethrower_duration",
				"abilityName": "喷火装置",
				"pickRate": 18.5,
				"sample": 10,
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"1.5",
							"2",
							"2.5",
							"3"
						]
					}
				]
			},
			{
				"key": "shredder_flamethrower_damage_per_second_width_length",
				"id": "item_dark_carnival_affix_shredder_flamethrower_damage_per_second_width_length",
				"abilityName": "喷火装置",
				"pickRate": 16.7,
				"sample": 9,
				"rows": [
					{
						"label": "每秒伤害",
						"tiers": [
							"24",
							"36",
							"48",
							"60"
						]
					},
					{
						"label": "宽度",
						"tiers": [
							"30",
							"45",
							"60",
							"75"
						]
					},
					{
						"label": "距离",
						"tiers": [
							"40",
							"60",
							"80",
							"100"
						]
					}
				]
			},
			{
				"key": "shredder_whirling_death_level",
				"id": "item_dark_carnival_affix_shredder_whirling_death_level",
				"abilityName": "死亡旋风",
				"pickRate": 16.7,
				"sample": 9,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "shredder_reactive_armor_level",
				"id": "item_dark_carnival_affix_shredder_reactive_armor_level",
				"abilityName": "活性护甲",
				"pickRate": 9.3,
				"sample": 5,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "shredder_chakram_level",
				"id": "item_dark_carnival_affix_shredder_chakram_level",
				"abilityName": "锯齿飞轮",
				"pickRate": 5.6,
				"sample": 3,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			},
			{
				"key": "shredder_timber_chain_level",
				"id": "item_dark_carnival_affix_shredder_timber_chain_level",
				"abilityName": "伐木锯链",
				"pickRate": 1.9,
				"sample": 1,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_apex",
			"item_dc_ballista",
			"item_necronomicon_4",
			"item_watchers_gaze",
			"item_dc_trickster_cloak",
			"item_dc_telescope",
			"item_wand_of_the_brine",
			"item_treads_of_ermacor",
			"item_dc_spell_prism",
			"item_dc_force_boots",
			"item_dc_princes_knife",
			"item_dc_timeless_relic",
			"item_dc_khanda"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_gummy_vitamin",
				"item_dark_carnival_relic_side_gunner",
				"item_dark_carnival_relic_clasureme_cloak",
				"item_dark_carnival_relic_gorgons_gem",
				"item_dark_carnival_relic_trample_hooves",
				"item_dark_carnival_relic_seed_repeater",
				"item_dark_carnival_relic_bandits_net",
				"item_dark_carnival_relic_conifer_caltrops",
				"item_dark_carnival_relic_squirrel_scope",
				"item_dark_carnival_relic_old_pebble",
				"item_dark_carnival_relic_arcane_bolt",
				"item_dark_carnival_relic_death_ward",
				"item_dark_carnival_relic_blade_dance",
				"item_dark_carnival_relic_proximity_mine",
				"item_dark_carnival_relic_deploy_turrets",
				"item_dark_carnival_relic_wisp_spirits"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_stormcrafters_armor",
				"item_dark_carnival_relic_eldwurms_heart",
				"item_dark_carnival_relic_chaotic_sacrifice",
				"item_dark_carnival_relic_frostbite_skull",
				"item_dark_carnival_relic_wild_raptors",
				"item_dark_carnival_relic_lightning_hands",
				"item_dark_carnival_relic_overload",
				"item_dark_carnival_relic_kazurai_katana",
				"item_dark_carnival_relic_gatling_core",
				"item_dark_carnival_relic_mark",
				"item_dark_carnival_relic_moon_glaive",
				"item_dark_carnival_relic_unicycle"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_seed_repeater",
				"pickRate": 66.2,
				"sample": 47,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_conifer_caltrops",
				"pickRate": 28.2,
				"sample": 20,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_bandits_net",
				"pickRate": 9.9,
				"sample": 7,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_moon_glaive",
				"pickRate": 9.9,
				"sample": 7,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_side_gunner",
				"pickRate": 7,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_kazurai_katana",
				"pickRate": 5.6,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_clasureme_cloak",
				"pickRate": 4.2,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_gatling_core",
				"pickRate": 4.2,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_proximity_mine",
				"pickRate": 4.2,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 2.8,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_blade_dance",
				"pickRate": 2.8,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_mark",
				"pickRate": 2.8,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_squirrel_scope",
				"pickRate": 2.8,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_arcane_bolt",
				"pickRate": 1.4,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_deploy_turrets",
				"pickRate": 1.4,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_eldwurms_heart",
				"pickRate": 1.4,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_frostbite_skull",
				"pickRate": 1.4,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_gorgons_gem",
				"pickRate": 1.4,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_old_pebble",
				"pickRate": 1.4,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_unicycle",
				"pickRate": 1.4,
				"sample": 1,
				"availability": "flex"
			}
		],
		"augments": [
			{
				"key": "hoodwink_acorn_shot_base_damage_pct",
				"id": "item_dark_carnival_affix_hoodwink_acorn_shot_base_damage_pct",
				"abilityName": "爆栗出击",
				"pickRate": 81.7,
				"sample": 58,
				"rows": [
					{
						"label": "额外伤害",
						"tiers": [
							"60",
							"90",
							"120",
							"150"
						]
					},
					{
						"label": "基础攻击力",
						"tiers": [
							"5%",
							"10%",
							"15%",
							"20%"
						]
					}
				]
			},
			{
				"key": "hoodwink_acorn_shot_bounce_count",
				"id": "item_dark_carnival_affix_hoodwink_acorn_shot_bounce_count",
				"abilityName": "爆栗出击",
				"pickRate": 77.5,
				"sample": 55,
				"rows": [
					{
						"label": "弹射次数",
						"tiers": [
							"1",
							"2",
							"3",
							"4"
						]
					}
				]
			},
			{
				"key": "hoodwink_scurry_duration",
				"id": "item_dark_carnival_affix_hoodwink_scurry_duration",
				"abilityName": "密林奔走",
				"pickRate": 63.4,
				"sample": 45,
				"rows": [
					{
						"label": "加成持续时间",
						"tiers": [
							"1.5",
							"2",
							"2.5",
							"3"
						]
					}
				]
			},
			{
				"key": "hoodwink_scurry_movement_speed_pct",
				"id": "item_dark_carnival_affix_hoodwink_scurry_movement_speed_pct",
				"abilityName": "密林奔走",
				"pickRate": 54.9,
				"sample": 39,
				"rows": [
					{
						"label": "移动速度加成",
						"tiers": [
							"10%",
							"12%",
							"14%",
							"16%"
						]
					}
				]
			},
			{
				"key": "hoodwink_acorn_shot_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_hoodwink_acorn_shot_AbilityCooldown_AbilityManaCost",
				"abilityName": "爆栗出击",
				"pickRate": 50.7,
				"sample": 36,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "hoodwink_sharpshooter_max_damage",
				"id": "item_dark_carnival_affix_hoodwink_sharpshooter_max_damage",
				"abilityName": "一箭穿心",
				"pickRate": 46.5,
				"sample": 33,
				"rows": [
					{
						"label": "最高伤害",
						"tiers": [
							"440",
							"660",
							"880",
							"1100"
						]
					}
				]
			},
			{
				"key": "hoodwink_mistwoods_wayfarer_redirect_chance",
				"id": "item_dark_carnival_affix_hoodwink_mistwoods_wayfarer_redirect_chance",
				"abilityName": "林渊旅人",
				"pickRate": 43.7,
				"sample": 31,
				"rows": [
					{
						"label": "转向几率",
						"tiers": [
							"5%",
							"10%",
							"15%",
							"20%"
						]
					}
				]
			},
			{
				"key": "hoodwink_sharpshooter_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_hoodwink_sharpshooter_AbilityCooldown_AbilityManaCost",
				"abilityName": "一箭穿心",
				"pickRate": 38,
				"sample": 27,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "hoodwink_bushwack_trap_radius",
				"id": "item_dark_carnival_affix_hoodwink_bushwack_trap_radius",
				"abilityName": "野地奇袭",
				"pickRate": 36.6,
				"sample": 26,
				"rows": [
					{
						"label": "作用范围",
						"tiers": [
							"65",
							"100",
							"135",
							"170"
						]
					}
				]
			},
			{
				"key": "hoodwink_bushwack_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_hoodwink_bushwack_AbilityCooldown_AbilityManaCost",
				"abilityName": "野地奇袭",
				"pickRate": 32.4,
				"sample": 23,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "hoodwink_bushwack_total_damage",
				"id": "item_dark_carnival_affix_hoodwink_bushwack_total_damage",
				"abilityName": "野地奇袭",
				"pickRate": 31,
				"sample": 22,
				"rows": [
					{
						"label": "总伤害",
						"tiers": [
							"125",
							"190",
							"255",
							"320"
						]
					}
				]
			},
			{
				"key": "hoodwink_acorn_shot_level",
				"id": "item_dark_carnival_affix_hoodwink_acorn_shot_level",
				"abilityName": "爆栗出击",
				"pickRate": 23.9,
				"sample": 17,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "hoodwink_scurry_level",
				"id": "item_dark_carnival_affix_hoodwink_scurry_level",
				"abilityName": "密林奔走",
				"pickRate": 12.7,
				"sample": 9,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "hoodwink_hunters_boomerang_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_hoodwink_hunters_boomerang_AbilityCooldown_AbilityManaCost",
				"abilityName": "猎手旋镖",
				"pickRate": 2.8,
				"sample": 2,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "hoodwink_hunters_boomerang_damage_spell_amp",
				"id": "item_dark_carnival_affix_hoodwink_hunters_boomerang_damage_spell_amp",
				"abilityName": "猎手旋镖",
				"pickRate": 2.8,
				"sample": 2,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					},
					{
						"label": "技能伤害提升",
						"tiers": [
							"2%",
							"3%",
							"4%",
							"5%"
						]
					}
				]
			},
			{
				"key": "hoodwink_bushwhack_level",
				"id": "item_dark_carnival_affix_hoodwink_bushwhack_level",
				"abilityName": "野地奇袭",
				"pickRate": 1.4,
				"sample": 1,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "hoodwink_sharpshooter_level",
				"id": "item_dark_carnival_affix_hoodwink_sharpshooter_level",
				"abilityName": "一箭穿心",
				"pickRate": null,
				"sample": null,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			},
			{
				"key": "hoodwink_decoy_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_hoodwink_decoy_AbilityCooldown_AbilityManaCost",
				"abilityName": "诱敌奇术",
				"pickRate": null,
				"sample": null,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "hoodwink_decoy_sharpshooter_damage_pct_detonate_radius",
				"id": "item_dark_carnival_affix_hoodwink_decoy_sharpshooter_damage_pct_detonate_radius",
				"abilityName": "诱敌奇术",
				"pickRate": null,
				"sample": null,
				"rows": [
					{
						"label": "一箭穿心伤害",
						"tiers": [
							"26%",
							"32%",
							"38%",
							"44%"
						]
					},
					{
						"label": "野地奇袭作用范围",
						"tiers": [
							"65",
							"100",
							"135",
							"170"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_apex",
			"item_dc_penta_edged_sword",
			"item_dc_vindicators_axe",
			"item_watchers_gaze",
			"item_slippers_of_the_abyss",
			"item_dc_giants_ring",
			"item_dc_elven_tunic",
			"item_treads_of_ermacor",
			"item_dc_spell_prism",
			"item_dc_paladin_sword",
			"item_dc_princes_knife"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_rampage_paws",
				"item_dark_carnival_relic_bear_scouts_sash",
				"item_dark_carnival_relic_dirty_claws",
				"item_dark_carnival_relic_sharp_shredders",
				"item_dark_carnival_relic_blade_dance",
				"item_dark_carnival_relic_dark_rift_scythe",
				"item_dark_carnival_relic_jaw_of_the_vile",
				"item_dark_carnival_relic_eldwurms_heart",
				"item_dark_carnival_relic_kazurai_katana",
				"item_dark_carnival_relic_old_pebble",
				"item_dark_carnival_relic_kraken_shell",
				"item_dark_carnival_relic_veil_of_avernus",
				"item_dark_carnival_relic_tailwind",
				"item_dark_carnival_relic_counter_helix",
				"item_dark_carnival_relic_oyo_malt_draught",
				"item_dark_carnival_relic_juxtapose"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_admirals_cutlass",
				"item_dark_carnival_relic_deploy_turrets",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_proximity_mine",
				"item_dark_carnival_relic_gummy_vitamin",
				"item_dark_carnival_relic_unicycle",
				"item_dark_carnival_relic_bristleback",
				"item_dark_carnival_relic_shadow_wave",
				"item_dark_carnival_relic_wisp_spirits",
				"item_dark_carnival_relic_moon_glaive",
				"item_dark_carnival_relic_side_gunner",
				"item_dark_carnival_relic_clasureme_cloak",
				"item_dark_carnival_relic_spectral_prowlers",
				"item_dark_carnival_relic_tag_team"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_bear_scouts_sash",
				"pickRate": 28.6,
				"sample": 8,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_rampage_paws",
				"pickRate": 25,
				"sample": 7,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_tag_team",
				"pickRate": 21.4,
				"sample": 6,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_sharp_shredders",
				"pickRate": 17.9,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_side_gunner",
				"pickRate": 17.9,
				"sample": 5,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_blade_dance",
				"pickRate": 14.3,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_dark_rift_scythe",
				"pickRate": 14.3,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_kazurai_katana",
				"pickRate": 10.7,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_moon_glaive",
				"pickRate": 10.7,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_dirty_claws",
				"pickRate": 7.1,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_juxtapose",
				"pickRate": 7.1,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_old_pebble",
				"pickRate": 7.1,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_tailwind",
				"pickRate": 7.1,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 3.6,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_bristleback",
				"pickRate": 3.6,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_clasureme_cloak",
				"pickRate": 3.6,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_counter_helix",
				"pickRate": 3.6,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_jaw_of_the_vile",
				"pickRate": 3.6,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_kraken_shell",
				"pickRate": 3.6,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_proximity_mine",
				"pickRate": 3.6,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_shadow_wave",
				"pickRate": 3.6,
				"sample": 1,
				"availability": "flex"
			}
		],
		"augments": [
			{
				"key": "ursa_fury_swipes_dc_damage_per_stack",
				"id": "item_dark_carnival_affix_ursa_fury_swipes_dc_damage_per_stack",
				"abilityName": "怒意狂击",
				"pickRate": 67.9,
				"sample": 19,
				"rows": [
					{
						"label": "每次攻击伤害",
						"tiers": [
							"8",
							"10",
							"12",
							"14"
						]
					}
				]
			},
			{
				"key": "ursa_fury_swipes_dc_max_swipe_stack",
				"id": "item_dark_carnival_affix_ursa_fury_swipes_dc_max_swipe_stack",
				"abilityName": "怒意狂击",
				"pickRate": 67.9,
				"sample": 19,
				"rows": [
					{
						"label": "最大叠加层数",
						"tiers": [
							"1",
							"2",
							"3",
							"4"
						]
					},
					{
						"label": "重置时间",
						"tiers": [
							"1",
							"1.5",
							"2",
							"2.5"
						]
					},
					{
						"label": "重置时间（首领）",
						"tiers": [
							"1",
							"1.5",
							"2",
							"2.5"
						]
					}
				]
			},
			{
				"key": "ursa_earthshock_AbilityDamage",
				"id": "item_dark_carnival_affix_ursa_earthshock_AbilityDamage",
				"abilityName": "震撼大地",
				"pickRate": 46.4,
				"sample": 13,
				"rows": [
					{
						"label": "AbilityDamage",
						"tiers": [
							"125",
							"190",
							"255",
							"320"
						]
					}
				]
			},
			{
				"key": "ursa_enrage_duration",
				"id": "item_dark_carnival_affix_ursa_enrage_duration",
				"abilityName": "激怒",
				"pickRate": 46.4,
				"sample": 13,
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"0.6",
							"0.9",
							"1.2",
							"1.5"
						]
					}
				]
			},
			{
				"key": "ursa_enrage_AbilityCooldown",
				"id": "item_dark_carnival_affix_ursa_enrage_AbilityCooldown",
				"abilityName": "激怒",
				"pickRate": 42.9,
				"sample": 12,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					}
				]
			},
			{
				"key": "ursa_enrage_damage_reduction",
				"id": "item_dark_carnival_affix_ursa_enrage_damage_reduction",
				"abilityName": "激怒",
				"pickRate": 39.3,
				"sample": 11,
				"rows": [
					{
						"label": "承受伤害降低",
						"tiers": [
							"2%",
							"3%",
							"4%",
							"5%"
						]
					}
				]
			},
			{
				"key": "ursa_maul_health_as_damage_pct",
				"id": "item_dark_carnival_affix_ursa_maul_health_as_damage_pct",
				"abilityName": "暴烈之爪",
				"pickRate": 35.7,
				"sample": 10,
				"rows": [
					{
						"label": "生命值转为攻击力",
						"tiers": [
							"0.2%",
							"0.3%",
							"0.4%",
							"0.5%"
						]
					}
				]
			},
			{
				"key": "ursa_overpower_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_ursa_overpower_AbilityCooldown_AbilityManaCost",
				"abilityName": "超强力量",
				"pickRate": 35.7,
				"sample": 10,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "ursa_earthshock_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_ursa_earthshock_AbilityCooldown_AbilityManaCost",
				"abilityName": "震撼大地",
				"pickRate": 32.1,
				"sample": 9,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "ursa_overpower_attack_speed_bonus_pct",
				"id": "item_dark_carnival_affix_ursa_overpower_attack_speed_bonus_pct",
				"abilityName": "超强力量",
				"pickRate": 32.1,
				"sample": 9,
				"rows": [
					{
						"label": "攻击速度提升",
						"tiers": [
							"40",
							"60",
							"80",
							"100"
						]
					}
				]
			},
			{
				"key": "ursa_overpower_max_attacks",
				"id": "item_dark_carnival_affix_ursa_overpower_max_attacks",
				"abilityName": "超强力量",
				"pickRate": 32.1,
				"sample": 9,
				"rows": [
					{
						"label": "攻击次数",
						"tiers": [
							"0",
							"1",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "ursa_earthshock_shock_radius_hop_distance",
				"id": "item_dark_carnival_affix_ursa_earthshock_shock_radius_hop_distance",
				"abilityName": "震撼大地",
				"pickRate": 28.6,
				"sample": 8,
				"rows": [
					{
						"label": "作用范围",
						"tiers": [
							"65",
							"100",
							"135",
							"170"
						]
					},
					{
						"label": "跳跃距离",
						"tiers": [
							"65",
							"100",
							"135",
							"170"
						]
					},
					{
						"label": "移动速度减缓",
						"tiers": [
							"-5%",
							"-8%",
							"-11%",
							"-14%"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_vermillion_robe",
			"item_dc_apex",
			"item_dc_trident",
			"item_dc_ballista",
			"item_necronomicon_4",
			"item_dc_vindicators_axe",
			"item_dc_trickster_cloak",
			"item_slippers_of_the_abyss",
			"item_dc_giants_ring",
			"item_dc_telescope",
			"item_wand_of_the_brine",
			"item_dc_spell_prism",
			"item_dc_paladin_sword",
			"item_dc_force_boots",
			"item_dc_princes_knife",
			"item_dc_timeless_relic"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_tether",
				"item_dark_carnival_relic_gummy_vitamin",
				"item_dark_carnival_relic_side_gunner",
				"item_dark_carnival_relic_clasureme_cloak",
				"item_dark_carnival_relic_gorgons_gem",
				"item_dark_carnival_relic_chaotic_sacrifice",
				"item_dark_carnival_relic_miasma_fang",
				"item_dark_carnival_relic_serpent_locket",
				"item_dark_carnival_relic_nesting_urn",
				"item_dark_carnival_relic_spiteblood_gland",
				"item_dark_carnival_relic_frostbite_skull",
				"item_dark_carnival_relic_froglings",
				"item_dark_carnival_relic_arcane_bolt",
				"item_dark_carnival_relic_deploy_turrets",
				"item_dark_carnival_relic_purification",
				"item_dark_carnival_relic_fatal_bonds"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_oyo_malt_draught",
				"item_dark_carnival_relic_moon_glaive",
				"item_dark_carnival_relic_stormcrafters_armor",
				"item_dark_carnival_relic_wild_raptors",
				"item_dark_carnival_relic_wisp_spirits",
				"item_dark_carnival_relic_caustic_finale",
				"item_dark_carnival_relic_old_pebble",
				"item_dark_carnival_relic_lightning_hands",
				"item_dark_carnival_relic_healing_ward",
				"item_dark_carnival_relic_unicycle",
				"item_dark_carnival_relic_bone_guard",
				"item_dark_carnival_relic_overload"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_serpent_locket",
				"pickRate": 37.9,
				"sample": 11,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_caustic_finale",
				"pickRate": 27.6,
				"sample": 8,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_deploy_turrets",
				"pickRate": 20.7,
				"sample": 6,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_spiteblood_gland",
				"pickRate": 20.7,
				"sample": 6,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_frostbite_skull",
				"pickRate": 17.2,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_purification",
				"pickRate": 13.8,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_miasma_fang",
				"pickRate": 10.3,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_tether",
				"pickRate": 10.3,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_arcane_bolt",
				"pickRate": 6.9,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_bone_guard",
				"pickRate": 6.9,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_fatal_bonds",
				"pickRate": 6.9,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_froglings",
				"pickRate": 6.9,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_clasureme_cloak",
				"pickRate": 3.4,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_gorgons_gem",
				"pickRate": 3.4,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_gummy_vitamin",
				"pickRate": 3.4,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_healing_ward",
				"pickRate": 3.4,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_lightning_hands",
				"pickRate": 3.4,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_old_pebble",
				"pickRate": 3.4,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_overload",
				"pickRate": 3.4,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_side_gunner",
				"pickRate": 3.4,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_wisp_spirits",
				"pickRate": 3.4,
				"sample": 1,
				"availability": "flex"
			}
		],
		"augments": [
			{
				"key": "venomancer_poison_sting_damage",
				"id": "item_dark_carnival_affix_venomancer_poison_sting_damage",
				"abilityName": "毒刺",
				"pickRate": 82.8,
				"sample": 24,
				"rows": [
					{
						"label": "每秒伤害",
						"tiers": [
							"12",
							"15",
							"18",
							"21"
						]
					}
				]
			},
			{
				"key": "venomancer_snakekiss_attack_speed_movement_speed",
				"id": "item_dark_carnival_affix_venomancer_snakekiss_attack_speed_movement_speed",
				"abilityName": "蛇吻",
				"pickRate": 65.5,
				"sample": 19,
				"rows": [
					{
						"label": "额外移动速度",
						"tiers": [
							"6%",
							"8%",
							"10%",
							"12%"
						]
					},
					{
						"label": "攻击速度加成",
						"tiers": [
							"6",
							"12",
							"15",
							"18"
						]
					}
				]
			},
			{
				"key": "venomancer_snakekiss_duration",
				"id": "item_dark_carnival_affix_venomancer_snakekiss_duration",
				"abilityName": "蛇吻",
				"pickRate": 65.5,
				"sample": 19,
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"1.5",
							"2",
							"2.5",
							"3"
						]
					}
				]
			},
			{
				"key": "venomancer_plague_ward_ward_base_damage",
				"id": "item_dark_carnival_affix_venomancer_plague_ward_ward_base_damage",
				"abilityName": "瘟疫守卫",
				"pickRate": 62.1,
				"sample": 18,
				"rows": [
					{
						"label": "守卫攻击力",
						"tiers": [
							"25",
							"40",
							"55",
							"70"
						]
					},
					{
						"label": "守卫生命值",
						"tiers": [
							"65",
							"130",
							"195",
							"260"
						]
					}
				]
			},
			{
				"key": "venomancer_noxious_plague_impact_damage",
				"id": "item_dark_carnival_affix_venomancer_noxious_plague_impact_damage",
				"abilityName": "恶性瘟疫",
				"pickRate": 58.6,
				"sample": 17,
				"rows": [
					{
						"label": "初始伤害",
						"tiers": [
							"90",
							"135",
							"180",
							"225"
						]
					},
					{
						"label": "每秒伤害",
						"tiers": [
							"60",
							"80",
							"100",
							"120"
						]
					}
				]
			},
			{
				"key": "venomancer_plague_ward_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_venomancer_plague_ward_AbilityCooldown_AbilityManaCost",
				"abilityName": "瘟疫守卫",
				"pickRate": 58.6,
				"sample": 17,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "venomancer_venomous_gale_strike_damage_tick_damage",
				"id": "item_dark_carnival_affix_venomancer_venomous_gale_strike_damage_tick_damage",
				"abilityName": "瘴气",
				"pickRate": 51.7,
				"sample": 15,
				"rows": [
					{
						"label": "初始伤害",
						"tiers": [
							"100",
							"130",
							"160",
							"190"
						]
					},
					{
						"label": "每次伤害",
						"tiers": [
							"40",
							"60",
							"80",
							"100"
						]
					}
				]
			},
			{
				"key": "venomancer_noxious_plague_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_venomancer_noxious_plague_AbilityCooldown_AbilityManaCost",
				"abilityName": "恶性瘟疫",
				"pickRate": 44.8,
				"sample": 13,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "venomancer_snakekiss_heal",
				"id": "item_dark_carnival_affix_venomancer_snakekiss_heal",
				"abilityName": "蛇吻",
				"pickRate": 41.4,
				"sample": 12,
				"rows": [
					{
						"label": "初始治疗",
						"tiers": [
							"20",
							"25",
							"30",
							"35"
						]
					},
					{
						"label": "每秒治疗量",
						"tiers": [
							"6",
							"8",
							"10",
							"12"
						]
					}
				]
			},
			{
				"key": "venomancer_venomous_gale_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_venomancer_venomous_gale_AbilityCooldown_AbilityManaCost",
				"abilityName": "瘴气",
				"pickRate": 41.4,
				"sample": 12,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "venomancer_venomous_gale_cast_range_speed",
				"id": "item_dark_carnival_affix_venomancer_venomous_gale_cast_range_speed",
				"abilityName": "瘴气",
				"pickRate": 31,
				"sample": 9,
				"rows": [
					{
						"label": "施法距离",
						"tiers": [
							"315",
							"380",
							"445",
							"510"
						]
					},
					{
						"label": "弹道速度",
						"tiers": [
							"410",
							"565",
							"660",
							"750"
						]
					}
				]
			},
			{
				"key": "venomancer_snakekiss_level",
				"id": "item_dark_carnival_affix_venomancer_snakekiss_level",
				"abilityName": "蛇吻",
				"pickRate": 17.2,
				"sample": 5,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "venomancer_plague_ward_level",
				"id": "item_dark_carnival_affix_venomancer_plague_ward_level",
				"abilityName": "瘟疫守卫",
				"pickRate": 13.8,
				"sample": 4,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "venomancer_noxious_plague_spread_count",
				"id": "item_dark_carnival_affix_venomancer_noxious_plague_spread_count",
				"abilityName": "恶性瘟疫",
				"pickRate": 3.4,
				"sample": 1,
				"rows": [
					{
						"label": "扩散次数",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			},
			{
				"key": "venomancer_venomous_gale_level",
				"id": "item_dark_carnival_affix_venomancer_venomous_gale_level",
				"abilityName": "瘴气",
				"pickRate": 3.4,
				"sample": 1,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "venomancer_noxious_plague_level",
				"id": "item_dark_carnival_affix_venomancer_noxious_plague_level",
				"abilityName": "恶性瘟疫",
				"pickRate": null,
				"sample": null,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_vermillion_robe",
			"item_dc_arcanists_armor",
			"item_dc_apex",
			"item_dc_penta_edged_sword",
			"item_dc_giants_ring",
			"item_dc_elven_tunic",
			"item_treads_of_ermacor",
			"item_dc_spell_prism",
			"item_dc_havoc_hammer",
			"item_dc_paladin_sword",
			"item_dc_timeless_relic",
			"item_dc_minotaur_horn"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_oyo_malt_draught",
				"item_dark_carnival_relic_tether",
				"item_dark_carnival_relic_trample_hooves",
				"item_dark_carnival_relic_wild_raptors",
				"item_dark_carnival_relic_veil_of_avernus",
				"item_dark_carnival_relic_old_pebble",
				"item_dark_carnival_relic_raging_rotor",
				"item_dark_carnival_relic_red_mist_war_drum",
				"item_dark_carnival_relic_executioners_whetstone",
				"item_dark_carnival_relic_bloody_stew",
				"item_dark_carnival_relic_dark_rift_scythe",
				"item_dark_carnival_relic_bristleback",
				"item_dark_carnival_relic_kraken_shell",
				"item_dark_carnival_relic_shadow_wave",
				"item_dark_carnival_relic_healing_ward",
				"item_dark_carnival_relic_berserkers_blood"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_admirals_cutlass",
				"item_dark_carnival_relic_jaw_of_the_vile",
				"item_dark_carnival_relic_nishai_totem",
				"item_dark_carnival_relic_froglings",
				"item_dark_carnival_relic_proximity_mine",
				"item_dark_carnival_relic_deploy_turrets",
				"item_dark_carnival_relic_wisp_spirits",
				"item_dark_carnival_relic_caustic_finale",
				"item_dark_carnival_relic_purification",
				"item_dark_carnival_relic_arcane_bolt",
				"item_dark_carnival_relic_gummy_vitamin",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_whirling_death",
				"item_dark_carnival_relic_juxtapose",
				"item_dark_carnival_relic_unicycle"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_raging_rotor",
				"pickRate": 73,
				"sample": 54,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_berserkers_blood",
				"pickRate": 25.7,
				"sample": 19,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_whirling_death",
				"pickRate": 20.3,
				"sample": 15,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_kraken_shell",
				"pickRate": 8.1,
				"sample": 6,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_nishai_totem",
				"pickRate": 8.1,
				"sample": 6,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_executioners_whetstone",
				"pickRate": 6.8,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_red_mist_war_drum",
				"pickRate": 6.8,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_shadow_wave",
				"pickRate": 6.8,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_veil_of_avernus",
				"pickRate": 6.8,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_bristleback",
				"pickRate": 5.4,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_caustic_finale",
				"pickRate": 5.4,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_goblins_greed",
				"pickRate": 5.4,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_jaw_of_the_vile",
				"pickRate": 4.1,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_juxtapose",
				"pickRate": 4.1,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_supernova",
				"pickRate": 4.1,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 2.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_bloody_stew",
				"pickRate": 2.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_healing_ward",
				"pickRate": 2.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_old_pebble",
				"pickRate": 2.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_purification",
				"pickRate": 2.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_strygwyrs_tooth",
				"pickRate": 2.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_wild_raptors",
				"pickRate": 2.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_deploy_turrets",
				"pickRate": 1.4,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_proximity_mine",
				"pickRate": 1.4,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_shopkeepers_favor",
				"pickRate": 1.4,
				"sample": 1,
				"availability": "flex"
			}
		],
		"augments": [
			{
				"key": "axe_counter_helix_dc_damage",
				"id": "item_dark_carnival_affix_axe_counter_helix_dc_damage",
				"abilityName": "反击螺旋",
				"pickRate": 91.9,
				"sample": 68,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"40",
							"70",
							"100",
							"130"
						]
					}
				]
			},
			{
				"key": "axe_counter_helix_dc_radius",
				"id": "item_dark_carnival_affix_axe_counter_helix_dc_radius",
				"abilityName": "反击螺旋",
				"pickRate": 82.4,
				"sample": 61,
				"rows": [
					{
						"label": "范围",
						"tiers": [
							"50",
							"75",
							"100",
							"125"
						]
					}
				]
			},
			{
				"key": "axe_counter_helix_dc_level",
				"id": "item_dark_carnival_affix_axe_counter_helix_dc_level",
				"abilityName": "反击螺旋",
				"pickRate": 47.3,
				"sample": 35,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "axe_berserkers_call_bonus_armor",
				"id": "item_dark_carnival_affix_axe_berserkers_call_bonus_armor",
				"abilityName": "狂战士之吼",
				"pickRate": 43.2,
				"sample": 32,
				"rows": [
					{
						"label": "范围",
						"tiers": [
							"65",
							"100",
							"135",
							"170"
						]
					},
					{
						"label": "持续时间",
						"tiers": [
							"0.7",
							"1",
							"1.3",
							"1.6"
						]
					}
				]
			},
			{
				"key": "axe_counter_helix_dc_damage_reduction",
				"id": "item_dark_carnival_affix_axe_counter_helix_dc_damage_reduction",
				"abilityName": "反击螺旋",
				"pickRate": 43.2,
				"sample": 32,
				"rows": [
					{
						"label": "攻击伤害降低",
						"tiers": [
							"3",
							"5",
							"7",
							"9"
						]
					}
				]
			},
			{
				"key": "axe_one_man_army_armor_pct_as_strength",
				"id": "item_dark_carnival_affix_axe_one_man_army_armor_pct_as_strength",
				"abilityName": "一人之军",
				"pickRate": 41.9,
				"sample": 31,
				"rows": [
					{
						"label": "护甲转为力量",
						"tiers": [
							"20%",
							"30%",
							"40%",
							"50%"
						]
					}
				]
			},
			{
				"key": "axe_culling_blade_dc_speed_bonus_speed_duration",
				"id": "item_dark_carnival_affix_axe_culling_blade_dc_speed_bonus_speed_duration",
				"abilityName": "淘汰之刃",
				"pickRate": 39.2,
				"sample": 29,
				"rows": [
					{
						"label": "速度提升",
						"tiers": [
							"12%",
							"16%",
							"20%",
							"24%"
						]
					},
					{
						"label": "加速持续时间",
						"tiers": [
							"2",
							"3",
							"4",
							"5"
						]
					}
				]
			},
			{
				"key": "axe_culling_blade_dc_leap_distance",
				"id": "item_dark_carnival_affix_axe_culling_blade_dc_leap_distance",
				"abilityName": "淘汰之刃",
				"pickRate": 37.8,
				"sample": 28,
				"rows": [
					{
						"label": "跳跃距离",
						"tiers": [
							"125",
							"220",
							"315",
							"410"
						]
					},
					{
						"label": "施法距离",
						"tiers": [
							"125",
							"220",
							"315",
							"410"
						]
					}
				]
			},
			{
				"key": "axe_battle_hunger_dc_lifesteal_percent",
				"id": "item_dark_carnival_affix_axe_battle_hunger_dc_lifesteal_percent",
				"abilityName": "战斗饥渴",
				"pickRate": 36.5,
				"sample": 27,
				"rows": [
					{
						"label": "吸血",
						"tiers": [
							"3%",
							"5%",
							"7%",
							"9%"
						]
					},
					{
						"label": "每秒治疗",
						"tiers": [
							"6",
							"9",
							"12",
							"15"
						]
					}
				]
			},
			{
				"key": "axe_culling_blade_dc_damage",
				"id": "item_dark_carnival_affix_axe_culling_blade_dc_damage",
				"abilityName": "淘汰之刃",
				"pickRate": 36.5,
				"sample": 27,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"125",
							"190",
							"255",
							"320"
						]
					}
				]
			},
			{
				"key": "axe_battle_hunger_dc_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_axe_battle_hunger_dc_AbilityCooldown_AbilityManaCost",
				"abilityName": "战斗饥渴",
				"pickRate": 35.1,
				"sample": 26,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "axe_battle_hunger_dc_duration",
				"id": "item_dark_carnival_affix_axe_battle_hunger_dc_duration",
				"abilityName": "战斗饥渴",
				"pickRate": 31.1,
				"sample": 23,
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"2",
							"3",
							"4",
							"5"
						]
					}
				]
			},
			{
				"key": "axe_berserkers_call_radius",
				"id": "item_dark_carnival_affix_axe_berserkers_call_radius",
				"abilityName": "狂战士之吼",
				"pickRate": 31.1,
				"sample": 23,
				"rows": [
					{
						"label": "护甲提升",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "额外攻击速度",
						"tiers": [
							"20",
							"40",
							"60",
							"80"
						]
					}
				]
			},
			{
				"key": "axe_berserkers_call_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_axe_berserkers_call_AbilityCooldown_AbilityManaCost",
				"abilityName": "狂战士之吼",
				"pickRate": 29.7,
				"sample": 22,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "axe_berserkers_call_level",
				"id": "item_dark_carnival_affix_axe_berserkers_call_level",
				"abilityName": "狂战士之吼",
				"pickRate": 5.4,
				"sample": 4,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "axe_battle_hunger_dc_level",
				"id": "item_dark_carnival_affix_axe_battle_hunger_dc_level",
				"abilityName": "战斗饥渴",
				"pickRate": 2.7,
				"sample": 2,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "axe_culling_blade_dc_level",
				"id": "item_dark_carnival_affix_axe_culling_blade_dc_level",
				"abilityName": "淘汰之刃",
				"pickRate": null,
				"sample": null,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_apex",
			"item_dc_trident",
			"item_dc_ballista",
			"item_dc_vindicators_axe",
			"item_watchers_gaze",
			"item_dc_trickster_cloak",
			"item_dc_elven_tunic",
			"item_treads_of_ermacor",
			"item_dc_spell_prism",
			"item_dc_paladin_sword",
			"item_dc_princes_knife"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_sunbreeze_twine",
				"item_dark_carnival_relic_behemoths_sinew",
				"item_dark_carnival_relic_bladed_fletchettes",
				"item_dark_carnival_relic_scattering_prism",
				"item_dark_carnival_relic_eldwurms_heart",
				"item_dark_carnival_relic_side_gunner",
				"item_dark_carnival_relic_kazurai_katana",
				"item_dark_carnival_relic_mark",
				"item_dark_carnival_relic_overload",
				"item_dark_carnival_relic_lightning_hands",
				"item_dark_carnival_relic_fatal_bonds",
				"item_dark_carnival_relic_caustic_finale",
				"item_dark_carnival_relic_proximity_mine",
				"item_dark_carnival_relic_moon_glaive",
				"item_dark_carnival_relic_chaotic_sacrifice",
				"item_dark_carnival_relic_strygwyrs_tooth"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_deploy_turrets",
				"item_dark_carnival_relic_holy_persuasion",
				"item_dark_carnival_relic_wild_raptors",
				"item_dark_carnival_relic_gummy_vitamin",
				"item_dark_carnival_relic_death_ward",
				"item_dark_carnival_relic_stormcrafters_armor",
				"item_dark_carnival_relic_spectral_prowlers",
				"item_dark_carnival_relic_wisp_spirits",
				"item_dark_carnival_relic_old_pebble",
				"item_dark_carnival_relic_curiosity",
				"item_dark_carnival_relic_unicycle",
				"item_dark_carnival_relic_veil_of_avernus"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_bladed_fletchettes",
				"pickRate": 34.8,
				"sample": 23,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_scattering_prism",
				"pickRate": 34.8,
				"sample": 23,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_behemoths_sinew",
				"pickRate": 10.6,
				"sample": 7,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_side_gunner",
				"pickRate": 10.6,
				"sample": 7,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_eldwurms_heart",
				"pickRate": 9.1,
				"sample": 6,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_spectral_prowlers",
				"pickRate": 9.1,
				"sample": 6,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_kazurai_katana",
				"pickRate": 7.6,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_sunbreeze_twine",
				"pickRate": 7.6,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_caustic_finale",
				"pickRate": 6.1,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_lightning_hands",
				"pickRate": 6.1,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 4.5,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_chaotic_sacrifice",
				"pickRate": 4.5,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_curiosity",
				"pickRate": 4.5,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_shopkeepers_favor",
				"pickRate": 4.5,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_stormcrafters_armor",
				"pickRate": 4.5,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_deploy_turrets",
				"pickRate": 3,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_goblins_greed",
				"pickRate": 3,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_gummy_vitamin",
				"pickRate": 3,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_mark",
				"pickRate": 3,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_moon_glaive",
				"pickRate": 3,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_strygwyrs_tooth",
				"pickRate": 3,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_veil_of_avernus",
				"pickRate": 3,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_holy_persuasion",
				"pickRate": 1.5,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_old_pebble",
				"pickRate": 1.5,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_wisp_spirits",
				"pickRate": 1.5,
				"sample": 1,
				"availability": "flex"
			}
		],
		"augments": [
			{
				"key": "windrunner_focusfire_dc_AbilityDuration",
				"id": "item_dark_carnival_affix_windrunner_focusfire_dc_AbilityDuration",
				"abilityName": "集中火力",
				"pickRate": 72.7,
				"sample": 48,
				"rows": [
					{
						"label": "DURATION",
						"tiers": [
							"2",
							"3",
							"4",
							"5"
						]
					}
				]
			},
			{
				"key": "windrunner_focusfire_dc_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_windrunner_focusfire_dc_AbilityCooldown_AbilityManaCost",
				"abilityName": "集中火力",
				"pickRate": 63.6,
				"sample": 42,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "windrunner_focusfire_dc_focusfire_damage_reduction",
				"id": "item_dark_carnival_affix_windrunner_focusfire_dc_focusfire_damage_reduction",
				"abilityName": "集中火力",
				"pickRate": 57.6,
				"sample": 38,
				"rows": [
					{
						"label": "攻击力/技能伤害降低",
						"tiers": [
							"3%",
							"6%",
							"9%",
							"12%"
						]
					}
				]
			},
			{
				"key": "windrunner_windrun_dc_AbilityDuration",
				"id": "item_dark_carnival_affix_windrunner_windrun_dc_AbilityDuration",
				"abilityName": "风行",
				"pickRate": 47,
				"sample": 31,
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"0.75",
							"1",
							"1.25",
							"1.5"
						]
					}
				]
			},
			{
				"key": "windrunner_powershot_dc_slow_slow_duration",
				"id": "item_dark_carnival_affix_windrunner_powershot_dc_slow_slow_duration",
				"abilityName": "强力击",
				"pickRate": 40.9,
				"sample": 27,
				"rows": [
					{
						"label": "额外伤害",
						"tiers": [
							"125",
							"190",
							"255",
							"320"
						]
					}
				]
			},
			{
				"key": "windrunner_windrun_dc_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_windrunner_windrun_dc_AbilityCooldown_AbilityManaCost",
				"abilityName": "风行",
				"pickRate": 40.9,
				"sample": 27,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "windrunner_powershot_dc_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_windrunner_powershot_dc_AbilityCooldown_AbilityManaCost",
				"abilityName": "强力击",
				"pickRate": 34.8,
				"sample": 23,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "windrunner_shackleshot_dc_damage_amplification",
				"id": "item_dark_carnival_affix_windrunner_shackleshot_dc_damage_amplification",
				"abilityName": "束缚击",
				"pickRate": 30.3,
				"sample": 20,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "windrunner_shackleshot_dc_stun_duration",
				"id": "item_dark_carnival_affix_windrunner_shackleshot_dc_stun_duration",
				"abilityName": "束缚击",
				"pickRate": 30.3,
				"sample": 20,
				"rows": [
					{
						"label": "束缚时间",
						"tiers": [
							"1",
							"1.5",
							"2",
							"2.5"
						]
					}
				]
			},
			{
				"key": "windrunner_shackleshot_dc_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_windrunner_shackleshot_dc_AbilityCooldown_AbilityManaCost",
				"abilityName": "束缚击",
				"pickRate": 28.8,
				"sample": 19,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "windrunner_tailwind_dc_movespeed_bonus_max_movespeed",
				"id": "item_dark_carnival_affix_windrunner_tailwind_dc_movespeed_bonus_max_movespeed",
				"abilityName": "一路顺风",
				"pickRate": 28.8,
				"sample": 19,
				"rows": [
					{
						"label": "每层叠加移动速度加成",
						"tiers": [
							"4%",
							"6%",
							"8%",
							"10%"
						]
					},
					{
						"label": "最大移动速度",
						"tiers": [
							"40",
							"60",
							"80",
							"100"
						]
					}
				]
			},
			{
				"key": "windrunner_windrun_dc_movespeed_bonus_pct",
				"id": "item_dark_carnival_affix_windrunner_windrun_dc_movespeed_bonus_pct",
				"abilityName": "风行",
				"pickRate": 28.8,
				"sample": 19,
				"rows": [
					{
						"label": "移动速度加成",
						"tiers": [
							"10%",
							"15%",
							"20%",
							"25%"
						]
					}
				]
			},
			{
				"key": "windrunner_powershot_dc_arrow_width_arrow_range_AbilityCastRange",
				"id": "item_dark_carnival_affix_windrunner_powershot_dc_arrow_width_arrow_range_AbilityCastRange",
				"abilityName": "强力击",
				"pickRate": 25.8,
				"sample": 17,
				"rows": [
					{
						"label": "弩箭宽度",
						"tiers": [
							"13",
							"26",
							"39",
							"52"
						]
					},
					{
						"label": "移动速度减缓",
						"tiers": [
							"13%",
							"20%",
							"27%",
							"34%"
						]
					},
					{
						"label": "减速持续时间",
						"tiers": [
							"1.25",
							"2",
							"2.75",
							"3.5"
						]
					}
				]
			},
			{
				"key": "windrunner_tailwind_dc_duration",
				"id": "item_dark_carnival_affix_windrunner_tailwind_dc_duration",
				"abilityName": "一路顺风",
				"pickRate": 25.8,
				"sample": 17,
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"0.5",
							"0.75",
							"1",
							"1.25"
						]
					}
				]
			},
			{
				"key": "windrunner_windrun_dc_level",
				"id": "item_dark_carnival_affix_windrunner_windrun_dc_level",
				"abilityName": "风行",
				"pickRate": 15.2,
				"sample": 10,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "windrunner_powershot_dc_level",
				"id": "item_dark_carnival_affix_windrunner_powershot_dc_level",
				"abilityName": "强力击",
				"pickRate": 7.6,
				"sample": 5,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "windrunner_focusfire_dc_level",
				"id": "item_dark_carnival_affix_windrunner_focusfire_dc_level",
				"abilityName": "集中火力",
				"pickRate": 6.1,
				"sample": 4,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			},
			{
				"key": "windrunner_shackleshot_dc_level",
				"id": "item_dark_carnival_affix_windrunner_shackleshot_dc_level",
				"abilityName": "束缚击",
				"pickRate": null,
				"sample": null,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_vermillion_robe",
			"item_dc_devils_will",
			"item_dc_arcanists_armor",
			"item_dc_apex",
			"item_dc_trident",
			"item_necronomicon_4",
			"item_dc_trickster_cloak",
			"item_wand_of_the_brine",
			"item_treads_of_ermacor",
			"item_dc_spell_prism",
			"item_dc_havoc_hammer",
			"item_dc_paladin_sword",
			"item_dc_force_boots",
			"item_dc_timeless_relic"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_bloated_bilesac",
				"item_dark_carnival_relic_fertile_wraps",
				"item_dark_carnival_relic_curse_whistle",
				"item_dark_carnival_relic_engorgers_orb",
				"item_dark_carnival_relic_oyo_malt_draught",
				"item_dark_carnival_relic_stormcrafters_armor",
				"item_dark_carnival_relic_chaotic_sacrifice",
				"item_dark_carnival_relic_frostbite_skull",
				"item_dark_carnival_relic_wisp_spirits",
				"item_dark_carnival_relic_arcane_bolt",
				"item_dark_carnival_relic_veil_of_avernus",
				"item_dark_carnival_relic_proximity_mine",
				"item_dark_carnival_relic_deploy_turrets",
				"item_dark_carnival_relic_death_ward",
				"item_dark_carnival_relic_clasureme_cloak",
				"item_dark_carnival_relic_shadow_wave"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_nishai_totem",
				"item_dark_carnival_relic_runic_infusion",
				"item_dark_carnival_relic_gorgons_gem",
				"item_dark_carnival_relic_overload",
				"item_dark_carnival_relic_healing_ward",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_unicycle",
				"item_dark_carnival_relic_holy_persuasion",
				"item_dark_carnival_relic_bone_guard",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_caustic_finale",
				"item_dark_carnival_relic_old_pebble",
				"item_dark_carnival_relic_whirling_death",
				"item_dark_carnival_relic_fatal_bonds"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_bloated_bilesac",
				"pickRate": 54.3,
				"sample": 19,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_engorgers_orb",
				"pickRate": 22.9,
				"sample": 8,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_fertile_wraps",
				"pickRate": 17.1,
				"sample": 6,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_curse_whistle",
				"pickRate": 14.3,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_fatal_bonds",
				"pickRate": 14.3,
				"sample": 5,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_arcane_bolt",
				"pickRate": 11.4,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_deploy_turrets",
				"pickRate": 8.6,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_gorgons_gem",
				"pickRate": 8.6,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 5.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_bone_guard",
				"pickRate": 5.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_caustic_finale",
				"pickRate": 5.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_frostbite_skull",
				"pickRate": 5.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_shadow_wave",
				"pickRate": 5.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_shopkeepers_favor",
				"pickRate": 5.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_stormcrafters_armor",
				"pickRate": 5.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_veil_of_avernus",
				"pickRate": 5.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_clasureme_cloak",
				"pickRate": 2.9,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_goblins_greed",
				"pickRate": 2.9,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_holy_persuasion",
				"pickRate": 2.9,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_strygwyrs_tooth",
				"pickRate": 2.9,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_whirling_death",
				"pickRate": 2.9,
				"sample": 1,
				"availability": "flex"
			}
		],
		"augments": [
			{
				"key": "bex_cosmic_horrors_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_bex_cosmic_horrors_AbilityCooldown_AbilityManaCost",
				"abilityName": "寰宇魔物",
				"pickRate": 74.3,
				"sample": 26,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "bex_cosmic_horrors_horror_stats",
				"id": "item_dark_carnival_affix_bex_cosmic_horrors_horror_stats",
				"abilityName": "寰宇魔物",
				"pickRate": 68.6,
				"sample": 24,
				"rows": [
					{
						"label": "魔物生命值",
						"tiers": [
							"80",
							"120",
							"160",
							"200"
						]
					},
					{
						"label": "魔物伤害",
						"tiers": [
							"15",
							"20",
							"25",
							"30"
						]
					},
					{
						"label": "魔物最低生命值",
						"tiers": [
							"15",
							"20",
							"25",
							"30"
						]
					},
					{
						"label": "魔物最高生命值",
						"tiers": [
							"15",
							"20",
							"25",
							"30"
						]
					},
					{
						"label": "魔物移动速度",
						"tiers": [
							"20",
							"30",
							"40",
							"50"
						]
					}
				]
			},
			{
				"key": "bex_cosmic_horrors_impact",
				"id": "item_dark_carnival_affix_bex_cosmic_horrors_impact",
				"abilityName": "寰宇魔物",
				"pickRate": 60,
				"sample": 21,
				"rows": [
					{
						"label": "冲击伤害",
						"tiers": [
							"80",
							"120",
							"160",
							"200"
						]
					},
					{
						"label": "作用范围",
						"tiers": [
							"50",
							"75",
							"100",
							"125"
						]
					},
					{
						"label": "缠绕持续时间",
						"tiers": [
							"0.6",
							"0.8",
							"1",
							"1.2"
						]
					}
				]
			},
			{
				"key": "bex_howling_mass_duration_barrier",
				"id": "item_dark_carnival_affix_bex_howling_mass_duration_barrier",
				"abilityName": "神嚎之沌",
				"pickRate": 57.1,
				"sample": 20,
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"1",
							"1.5",
							"2",
							"2.5"
						]
					},
					{
						"label": "护盾",
						"tiers": [
							"300",
							"400",
							"500",
							"600"
						]
					}
				]
			},
			{
				"key": "bex_howling_mass_damage",
				"id": "item_dark_carnival_affix_bex_howling_mass_damage",
				"abilityName": "神嚎之沌",
				"pickRate": 51.4,
				"sample": 18,
				"rows": [
					{
						"label": "每秒伤害",
						"tiers": [
							"35",
							"50",
							"65",
							"80"
						]
					},
					{
						"label": "伤害范围",
						"tiers": [
							"50",
							"75",
							"100",
							"125"
						]
					}
				]
			},
			{
				"key": "bex_howling_mass_damage",
				"id": "item_dark_carnival_affix_bex_howling_mass_damage",
				"abilityName": "鲸吞",
				"pickRate": 51.4,
				"sample": 18,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "bex_howling_mass_horror_release_threshold",
				"id": "item_dark_carnival_affix_bex_howling_mass_horror_release_threshold",
				"abilityName": "神嚎之沌",
				"pickRate": 51.4,
				"sample": 18,
				"rows": [
					{
						"label": "护盾临界值",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					}
				]
			},
			{
				"key": "bex_howling_mass_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_bex_howling_mass_AbilityCooldown_AbilityManaCost",
				"abilityName": "神嚎之沌",
				"pickRate": 48.6,
				"sample": 17,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "bex_howling_mass_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_bex_howling_mass_AbilityCooldown_AbilityManaCost",
				"abilityName": "鲸吞",
				"pickRate": 48.6,
				"sample": 17,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "bex_shriek_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_bex_shriek_AbilityCooldown_AbilityManaCost",
				"abilityName": "舒格斯尖啸",
				"pickRate": 48.6,
				"sample": 17,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "bex_madness_damage",
				"id": "item_dark_carnival_affix_bex_madness_damage",
				"abilityName": "疯狂之渊",
				"pickRate": 42.9,
				"sample": 15,
				"rows": [
					{
						"label": "额外魔法伤害",
						"tiers": [
							"20",
							"30",
							"40",
							"50"
						]
					},
					{
						"label": "爆发伤害",
						"tiers": [
							"80",
							"120",
							"160",
							"200"
						]
					}
				]
			},
			{
				"key": "bex_shriek_damage_instances",
				"id": "item_dark_carnival_affix_bex_shriek_damage_instances",
				"abilityName": "舒格斯尖啸",
				"pickRate": 37.1,
				"sample": 13,
				"rows": [
					{
						"label": "每次伤害",
						"tiers": [
							"12",
							"18",
							"24",
							"30"
						]
					},
					{
						"label": "伤害次数",
						"tiers": [
							"4",
							"5",
							"6",
							"7"
						]
					}
				]
			},
			{
				"key": "bex_eldritch_grasp_radius_slow_snap",
				"id": "item_dark_carnival_affix_bex_eldritch_grasp_radius_slow_snap",
				"abilityName": "邪异之握",
				"pickRate": 31.4,
				"sample": 11,
				"rows": [
					{
						"label": "作用范围",
						"tiers": [
							"65",
							"100",
							"135",
							"170"
						]
					},
					{
						"label": "抓取范围",
						"tiers": [
							"65",
							"100",
							"135",
							"170"
						]
					},
					{
						"label": "移动速度减缓",
						"tiers": [
							"10%",
							"15%",
							"20%",
							"25%"
						]
					},
					{
						"label": "挣脱距离",
						"tiers": [
							"65",
							"220",
							"125",
							"160"
						]
					}
				]
			},
			{
				"key": "bex_shriek_radius",
				"id": "item_dark_carnival_affix_bex_shriek_radius",
				"abilityName": "舒格斯尖啸",
				"pickRate": 31.4,
				"sample": 11,
				"rows": [
					{
						"label": "作用范围",
						"tiers": [
							"30",
							"60",
							"90",
							"120"
						]
					},
					{
						"label": "神嚎之沌作用范围",
						"tiers": [
							"30",
							"60",
							"90",
							"120"
						]
					}
				]
			},
			{
				"key": "bex_eldritch_grasp_damage",
				"id": "item_dark_carnival_affix_bex_eldritch_grasp_damage",
				"abilityName": "邪异之握",
				"pickRate": 28.6,
				"sample": 10,
				"rows": [
					{
						"label": "每秒伤害",
						"tiers": [
							"13",
							"20",
							"27",
							"34"
						]
					},
					{
						"label": "拉拽伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "bex_eldritch_grasp_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_bex_eldritch_grasp_AbilityCooldown_AbilityManaCost",
				"abilityName": "邪异之握",
				"pickRate": 22.9,
				"sample": 8,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "bex_shriek_level",
				"id": "item_dark_carnival_affix_bex_shriek_level",
				"abilityName": "舒格斯尖啸",
				"pickRate": 14.3,
				"sample": 5,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "bex_cosmic_horrors_level",
				"id": "item_dark_carnival_affix_bex_cosmic_horrors_level",
				"abilityName": "寰宇魔物",
				"pickRate": 11.4,
				"sample": 4,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "bex_tendril_attack_range_slow",
				"id": "item_dark_carnival_affix_bex_tendril_attack_range_slow",
				"abilityName": "彼端触须",
				"pickRate": 11.4,
				"sample": 4,
				"rows": [
					{
						"label": "攻击距离",
						"tiers": [
							"75",
							"125",
							"175",
							"200"
						]
					},
					{
						"label": "减速持续时间",
						"tiers": [
							"0.2",
							"0.3",
							"0.4",
							"0.5"
						]
					}
				]
			},
			{
				"key": "bex_tendril_damage_attack_rate",
				"id": "item_dark_carnival_affix_bex_tendril_damage_attack_rate",
				"abilityName": "彼端触须",
				"pickRate": 8.6,
				"sample": 3,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					},
					{
						"label": "攻击频率",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					}
				]
			},
			{
				"key": "bex_eldritch_grasp_level",
				"id": "item_dark_carnival_affix_bex_eldritch_grasp_level",
				"abilityName": "邪异之握",
				"pickRate": 2.9,
				"sample": 1,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "bex_howling_mass_level",
				"id": "item_dark_carnival_affix_bex_howling_mass_level",
				"abilityName": "神嚎之沌",
				"pickRate": 2.9,
				"sample": 1,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_vermillion_robe",
			"item_dc_arcanists_armor",
			"item_dc_apex",
			"item_dc_penta_edged_sword",
			"item_dc_vindicators_axe",
			"item_watchers_gaze",
			"item_dc_giants_ring",
			"item_dc_elven_tunic",
			"item_treads_of_ermacor",
			"item_dc_spell_prism",
			"item_dc_havoc_hammer",
			"item_dc_paladin_sword",
			"item_dc_timeless_relic",
			"item_dc_minotaur_horn"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_gleaming_hammer",
				"item_dark_carnival_relic_pulsar_explosion",
				"item_dark_carnival_relic_solar_battery",
				"item_dark_carnival_relic_oyo_malt_draught",
				"item_dark_carnival_relic_tether",
				"item_dark_carnival_relic_trample_hooves",
				"item_dark_carnival_relic_wild_raptors",
				"item_dark_carnival_relic_veil_of_avernus",
				"item_dark_carnival_relic_old_pebble",
				"item_dark_carnival_relic_dark_rift_scythe",
				"item_dark_carnival_relic_bristleback",
				"item_dark_carnival_relic_shadow_wave",
				"item_dark_carnival_relic_counter_helix",
				"item_dark_carnival_relic_nishai_totem",
				"item_dark_carnival_relic_sunward_armor",
				"item_dark_carnival_relic_fire_remnant"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_admirals_cutlass",
				"item_dark_carnival_relic_proximity_mine",
				"item_dark_carnival_relic_deploy_turrets",
				"item_dark_carnival_relic_wisp_spirits",
				"item_dark_carnival_relic_caustic_finale",
				"item_dark_carnival_relic_purification",
				"item_dark_carnival_relic_arcane_bolt",
				"item_dark_carnival_relic_gummy_vitamin",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_whirling_death",
				"item_dark_carnival_relic_juxtapose",
				"item_dark_carnival_relic_unicycle",
				"item_dark_carnival_relic_runic_infusion",
				"item_dark_carnival_relic_berserkers_blood",
				"item_dark_carnival_relic_tag_team"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_sunward_armor",
				"pickRate": 44.7,
				"sample": 17,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_gleaming_hammer",
				"pickRate": 31.6,
				"sample": 12,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_solar_battery",
				"pickRate": 28.9,
				"sample": 11,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_pulsar_explosion",
				"pickRate": 10.5,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_admirals_cutlass",
				"pickRate": 5.3,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_fire_remnant",
				"pickRate": 5.3,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_nishai_totem",
				"pickRate": 5.3,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_tag_team",
				"pickRate": 5.3,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_whirling_death",
				"pickRate": 5.3,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 2.6,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_berserkers_blood",
				"pickRate": 2.6,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_caustic_finale",
				"pickRate": 2.6,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_counter_helix",
				"pickRate": 2.6,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_dark_rift_scythe",
				"pickRate": 2.6,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_goblins_greed",
				"pickRate": 2.6,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_gummy_vitamin",
				"pickRate": 2.6,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_old_pebble",
				"pickRate": 2.6,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_oyo_malt_draught",
				"pickRate": 2.6,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_runic_infusion",
				"pickRate": 2.6,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_shadow_wave",
				"pickRate": 2.6,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_supernova",
				"pickRate": 2.6,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_trample_hooves",
				"pickRate": 2.6,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_veil_of_avernus",
				"pickRate": 2.6,
				"sample": 1,
				"availability": "primary"
			}
		],
		"augments": [
			{
				"key": "dawnbreaker_luminosity_bonus_damage",
				"id": "item_dark_carnival_affix_dawnbreaker_luminosity_bonus_damage",
				"abilityName": "熠熠生辉",
				"pickRate": 71.1,
				"sample": 27,
				"rows": [
					{
						"label": "致命一击伤害",
						"tiers": [
							"20%",
							"30%",
							"40%",
							"50%"
						]
					}
				]
			},
			{
				"key": "dawnbreaker_luminosity_heal",
				"id": "item_dark_carnival_affix_dawnbreaker_luminosity_heal",
				"abilityName": "熠熠生辉",
				"pickRate": 65.8,
				"sample": 25,
				"rows": [
					{
						"label": "来自队长的治疗",
						"tiers": [
							"4%",
							"8%",
							"12%",
							"16%"
						]
					},
					{
						"label": "来自单位的治疗",
						"tiers": [
							"2%",
							"4%",
							"6%",
							"8%"
						]
					},
					{
						"label": "治疗作用范围",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "dawnbreaker_solar_guardian_pulse",
				"id": "item_dark_carnival_affix_dawnbreaker_solar_guardian_pulse",
				"abilityName": "天光现世",
				"pickRate": 52.6,
				"sample": 20,
				"rows": [
					{
						"label": "每次脉冲治疗",
						"tiers": [
							"45",
							"50",
							"65",
							"80"
						]
					},
					{
						"label": "每次脉冲伤害",
						"tiers": [
							"30",
							"40",
							"50",
							"60"
						]
					}
				]
			},
			{
				"key": "dawnbreaker_break_of_dawn_damage",
				"id": "item_dark_carnival_affix_dawnbreaker_break_of_dawn_damage",
				"abilityName": "辰星破晓",
				"pickRate": 47.4,
				"sample": 18,
				"rows": [
					{
						"label": "每层攻击力",
						"tiers": [
							"0.1%",
							"0.2%",
							"0.3%",
							"0.4%"
						]
					}
				]
			},
			{
				"key": "dawnbreaker_fire_wreath_damage",
				"id": "item_dark_carnival_affix_dawnbreaker_fire_wreath_damage",
				"abilityName": "星破天惊",
				"pickRate": 47.4,
				"sample": 18,
				"rows": [
					{
						"label": "挥击/撞击额外伤害",
						"tiers": [
							"40",
							"60",
							"80",
							"100"
						]
					},
					{
						"label": "smash_damage",
						"tiers": [
							"40",
							"60",
							"80",
							"100"
						]
					}
				]
			},
			{
				"key": "dawnbreaker_solar_guardian_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_dawnbreaker_solar_guardian_AbilityCooldown_AbilityManaCost",
				"abilityName": "天光现世",
				"pickRate": 44.7,
				"sample": 17,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "dawnbreaker_solar_guardian_radius_landing",
				"id": "item_dark_carnival_affix_dawnbreaker_solar_guardian_radius_landing",
				"abilityName": "天光现世",
				"pickRate": 42.1,
				"sample": 16,
				"rows": [
					{
						"label": "落地作用范围",
						"tiers": [
							"50",
							"75",
							"100",
							"125"
						]
					},
					{
						"label": "落地眩晕时间",
						"tiers": [
							"0.2",
							"0.3",
							"0.4",
							"0.5"
						]
					},
					{
						"label": "落地伤害",
						"tiers": [
							"40",
							"60",
							"80",
							"100"
						]
					}
				]
			},
			{
				"key": "dawnbreaker_celestial_hammer_damage",
				"id": "item_dark_carnival_affix_dawnbreaker_celestial_hammer_damage",
				"abilityName": "上界重锤",
				"pickRate": 39.5,
				"sample": 15,
				"rows": [
					{
						"label": "战锤伤害",
						"tiers": [
							"65",
							"100",
							"135",
							"170"
						]
					},
					{
						"label": "炽烈之径每秒烧灼",
						"tiers": [
							"20",
							"30",
							"40",
							"50"
						]
					},
					{
						"label": "炽烈之径持续时间",
						"tiers": [
							"0.7",
							"1",
							"1.3",
							"1.6"
						]
					}
				]
			},
			{
				"key": "dawnbreaker_celestial_hammer_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_dawnbreaker_celestial_hammer_AbilityCooldown_AbilityManaCost",
				"abilityName": "上界重锤",
				"pickRate": 36.8,
				"sample": 14,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "dawnbreaker_fire_wreath_radius_stun",
				"id": "item_dark_carnival_affix_dawnbreaker_fire_wreath_radius_stun",
				"abilityName": "星破天惊",
				"pickRate": 36.8,
				"sample": 14,
				"rows": [
					{
						"label": "挥击/撞击范围",
						"tiers": [
							"40",
							"60",
							"80",
							"100"
						]
					},
					{
						"label": "smash_radius",
						"tiers": [
							"40",
							"60",
							"80",
							"100"
						]
					},
					{
						"label": "撞击眩晕时间",
						"tiers": [
							"0.2",
							"0.3",
							"0.4",
							"0.5"
						]
					}
				]
			},
			{
				"key": "dawnbreaker_fire_wreath_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_dawnbreaker_fire_wreath_AbilityCooldown_AbilityManaCost",
				"abilityName": "星破天惊",
				"pickRate": 34.2,
				"sample": 13,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "dawnbreaker_celestial_hammer_range_radius",
				"id": "item_dark_carnival_affix_dawnbreaker_celestial_hammer_range_radius",
				"abilityName": "上界重锤",
				"pickRate": 31.6,
				"sample": 12,
				"rows": [
					{
						"label": "施法距离",
						"tiers": [
							"190",
							"285",
							"380",
							"475"
						]
					},
					{
						"label": "炽烈之径作用范围",
						"tiers": [
							"50",
							"75",
							"100",
							"125"
						]
					}
				]
			},
			{
				"key": "dawnbreaker_luminosity_level",
				"id": "item_dark_carnival_affix_dawnbreaker_luminosity_level",
				"abilityName": "熠熠生辉",
				"pickRate": 18.4,
				"sample": 7,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "dawnbreaker_solar_guardian_scepter_aura_duration",
				"id": "item_dark_carnival_affix_dawnbreaker_solar_guardian_scepter_aura_duration",
				"abilityName": "天光现世",
				"pickRate": 18.4,
				"sample": 7,
				"rows": [
					{
						"label": "神杖升级光环持续时间",
						"tiers": [
							"1",
							"1.5",
							"2",
							"2.5"
						]
					}
				]
			},
			{
				"key": "dawnbreaker_solar_guardian_level",
				"id": "item_dark_carnival_affix_dawnbreaker_solar_guardian_level",
				"abilityName": "天光现世",
				"pickRate": 10.5,
				"sample": 4,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			},
			{
				"key": "dawnbreaker_fire_wreath_level",
				"id": "item_dark_carnival_affix_dawnbreaker_fire_wreath_level",
				"abilityName": "星破天惊",
				"pickRate": 7.9,
				"sample": 3,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "dawnbreaker_celestial_hammer_level",
				"id": "item_dark_carnival_affix_dawnbreaker_celestial_hammer_level",
				"abilityName": "上界重锤",
				"pickRate": 5.3,
				"sample": 2,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_vermillion_robe",
			"item_dc_arcanists_armor",
			"item_dc_apex",
			"item_dc_penta_edged_sword",
			"item_dc_giants_ring",
			"item_dc_elven_tunic",
			"item_treads_of_ermacor",
			"item_dc_spell_prism",
			"item_dc_havoc_hammer",
			"item_dc_paladin_sword",
			"item_dc_timeless_relic",
			"item_dc_minotaur_horn"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_oyo_malt_draught",
				"item_dark_carnival_relic_tether",
				"item_dark_carnival_relic_trample_hooves",
				"item_dark_carnival_relic_wild_raptors",
				"item_dark_carnival_relic_veil_of_avernus",
				"item_dark_carnival_relic_old_pebble",
				"item_dark_carnival_relic_boomstick",
				"item_dark_carnival_relic_total_rebuke",
				"item_dark_carnival_relic_legion_standard",
				"item_dark_carnival_relic_colosseum",
				"item_dark_carnival_relic_dark_rift_scythe",
				"item_dark_carnival_relic_bristleback",
				"item_dark_carnival_relic_kraken_shell",
				"item_dark_carnival_relic_shadow_wave",
				"item_dark_carnival_relic_healing_ward",
				"item_dark_carnival_relic_berserkers_blood"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_admirals_cutlass",
				"item_dark_carnival_relic_jaw_of_the_vile",
				"item_dark_carnival_relic_nishai_totem",
				"item_dark_carnival_relic_proximity_mine",
				"item_dark_carnival_relic_deploy_turrets",
				"item_dark_carnival_relic_wisp_spirits",
				"item_dark_carnival_relic_caustic_finale",
				"item_dark_carnival_relic_purification",
				"item_dark_carnival_relic_tag_team",
				"item_dark_carnival_relic_gummy_vitamin",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_whirling_death",
				"item_dark_carnival_relic_juxtapose",
				"item_dark_carnival_relic_unicycle"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_colosseum",
				"pickRate": 62.6,
				"sample": 57,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_legion_standard",
				"pickRate": 14.3,
				"sample": 13,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_boomstick",
				"pickRate": 12.1,
				"sample": 11,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_froglings",
				"pickRate": 11,
				"sample": 10,
				"availability": "outside"
			},
			{
				"key": "item_dark_carnival_relic_nishai_totem",
				"pickRate": 9.9,
				"sample": 9,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_total_rebuke",
				"pickRate": 9.9,
				"sample": 9,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_shadow_wave",
				"pickRate": 7.7,
				"sample": 7,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_purification",
				"pickRate": 5.5,
				"sample": 5,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 3.3,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_bristleback",
				"pickRate": 3.3,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_deploy_turrets",
				"pickRate": 3.3,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_shopkeepers_favor",
				"pickRate": 3.3,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_tag_team",
				"pickRate": 3.3,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_tether",
				"pickRate": 3.3,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_jaw_of_the_vile",
				"pickRate": 2.2,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_kraken_shell",
				"pickRate": 2.2,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_old_pebble",
				"pickRate": 2.2,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_veil_of_avernus",
				"pickRate": 2.2,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_whirling_death",
				"pickRate": 2.2,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_caustic_finale",
				"pickRate": 1.1,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_goblins_greed",
				"pickRate": 1.1,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_healing_ward",
				"pickRate": 1.1,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_juxtapose",
				"pickRate": 1.1,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_oyo_malt_draught",
				"pickRate": 1.1,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_strygwyrs_tooth",
				"pickRate": 1.1,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_supernova",
				"pickRate": 1.1,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_trample_hooves",
				"pickRate": 1.1,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_unicycle",
				"pickRate": 1.1,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_wild_raptors",
				"pickRate": 1.1,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_wisp_spirits",
				"pickRate": 1.1,
				"sample": 1,
				"availability": "flex"
			}
		],
		"augments": [
			{
				"key": "mars_arena_of_blood_dc_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_mars_arena_of_blood_dc_AbilityCooldown_AbilityManaCost",
				"abilityName": "热血竞技场",
				"pickRate": 93.4,
				"sample": 85,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "mars_arena_of_blood_dc_health_regen",
				"id": "item_dark_carnival_affix_mars_arena_of_blood_dc_health_regen",
				"abilityName": "热血竞技场",
				"pickRate": 72.5,
				"sample": 66,
				"rows": [
					{
						"label": "友军生命恢复",
						"tiers": [
							"40",
							"60",
							"80",
							"100"
						]
					}
				]
			},
			{
				"key": "mars_arena_of_blood_dc_spear_damage",
				"id": "item_dark_carnival_affix_mars_arena_of_blood_dc_spear_damage",
				"abilityName": "热血竞技场",
				"pickRate": 64.8,
				"sample": 59,
				"rows": [
					{
						"label": "战矛伤害",
						"tiers": [
							"80",
							"120",
							"160",
							"200"
						]
					}
				]
			},
			{
				"key": "mars_arena_of_blood_dc_arena_kill_buff",
				"id": "item_dark_carnival_affix_mars_arena_of_blood_dc_arena_kill_buff",
				"abilityName": "热血竞技场",
				"pickRate": 61.5,
				"sample": 56,
				"rows": [
					{
						"label": "击杀后攻击力",
						"tiers": [
							"10%",
							"15%",
							"20%",
							"25%"
						]
					},
					{
						"label": "击杀后生命/魔法",
						"tiers": [
							"5%",
							"10%",
							"15%",
							"20%"
						]
					}
				]
			},
			{
				"key": "mars_dauntless_dc_regen_pct",
				"id": "item_dark_carnival_affix_mars_dauntless_dc_regen_pct",
				"abilityName": "无畏",
				"pickRate": 49.5,
				"sample": 45,
				"rows": [
					{
						"label": "每个单位提供生命恢复",
						"tiers": [
							"0.5%",
							"1%",
							"1.5%",
							"2%"
						]
					},
					{
						"label": "每个队长提供生命恢复",
						"tiers": [
							"2.5%",
							"5%",
							"7.5%",
							"10%"
						]
					},
					{
						"label": "每个首领提供生命恢复",
						"tiers": [
							"5%",
							"10%",
							"15%",
							"20%"
						]
					}
				]
			},
			{
				"key": "mars_bulwark_dc_redirect_speed_penatly",
				"id": "item_dark_carnival_affix_mars_bulwark_dc_redirect_speed_penatly",
				"abilityName": "护身甲盾",
				"pickRate": 37.4,
				"sample": 34,
				"rows": [
					{
						"label": "开启后移速损失",
						"tiers": [
							"-4%",
							"-8%",
							"-12%",
							"-16%"
						]
					},
					{
						"label": "护甲加成",
						"tiers": [
							"3",
							"5",
							"7",
							"9"
						]
					}
				]
			},
			{
				"key": "mars_bulwark_dc_physical_damage_reduction",
				"id": "item_dark_carnival_affix_mars_bulwark_dc_physical_damage_reduction",
				"abilityName": "护身甲盾",
				"pickRate": 35.2,
				"sample": 32,
				"rows": [
					{
						"label": "正面伤害降低",
						"tiers": [
							"2%",
							"3%",
							"4%",
							"5%"
						]
					},
					{
						"label": "侧面伤害降低",
						"tiers": [
							"1%",
							"2%",
							"3%",
							"4%"
						]
					}
				]
			},
			{
				"key": "mars_spear_dc_damage",
				"id": "item_dark_carnival_affix_mars_spear_dc_damage",
				"abilityName": "战神迅矛",
				"pickRate": 34.1,
				"sample": 31,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "mars_gods_rebuke_dc_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_mars_gods_rebuke_dc_AbilityCooldown_AbilityManaCost",
				"abilityName": "神之谴戒",
				"pickRate": 30.8,
				"sample": 28,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "mars_gods_rebuke_dc_radius",
				"id": "item_dark_carnival_affix_mars_gods_rebuke_dc_radius",
				"abilityName": "神之谴戒",
				"pickRate": 28.6,
				"sample": 26,
				"rows": [
					{
						"label": "对队长和首领的额外伤害",
						"tiers": [
							"35",
							"65",
							"95",
							"125"
						]
					}
				]
			},
			{
				"key": "mars_gods_rebuke_dc_crit_mult",
				"id": "item_dark_carnival_affix_mars_gods_rebuke_dc_crit_mult",
				"abilityName": "神之谴戒",
				"pickRate": 26.4,
				"sample": 24,
				"rows": [
					{
						"label": "致命一击伤害",
						"tiers": [
							"50%",
							"75%",
							"100%",
							"125%"
						]
					}
				]
			},
			{
				"key": "mars_spear_dc_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_mars_spear_dc_AbilityCooldown_AbilityManaCost",
				"abilityName": "战神迅矛",
				"pickRate": 25.3,
				"sample": 23,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "mars_spear_dc_stun_duration",
				"id": "item_dark_carnival_affix_mars_spear_dc_stun_duration",
				"abilityName": "战神迅矛",
				"pickRate": 24.2,
				"sample": 22,
				"rows": [
					{
						"label": "眩晕时间",
						"tiers": [
							"0.4",
							"0.6",
							"0.8",
							"1"
						]
					},
					{
						"label": "长矛宽度",
						"tiers": [
							"20",
							"30",
							"40",
							"50"
						]
					}
				]
			},
			{
				"key": "mars_spear_dc_shard_dps",
				"id": "item_dark_carnival_affix_mars_spear_dc_shard_dps",
				"abilityName": "战神迅矛",
				"pickRate": 23.1,
				"sample": 21,
				"rows": [
					{
						"label": "长矛每秒伤害",
						"tiers": [
							"6%",
							"9%",
							"12%",
							"15%"
						]
					},
					{
						"label": "最多刺中队长数量",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "mars_arena_of_blood_dc_level",
				"id": "item_dark_carnival_affix_mars_arena_of_blood_dc_level",
				"abilityName": "热血竞技场",
				"pickRate": 8.8,
				"sample": 8,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			},
			{
				"key": "mars_bulwark_dc_level",
				"id": "item_dark_carnival_affix_mars_bulwark_dc_level",
				"abilityName": "护身甲盾",
				"pickRate": 6.6,
				"sample": 6,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "mars_gods_rebuke_dc_level",
				"id": "item_dark_carnival_affix_mars_gods_rebuke_dc_level",
				"abilityName": "神之谴戒",
				"pickRate": 5.5,
				"sample": 5,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "mars_spear_dc_level",
				"id": "item_dark_carnival_affix_mars_spear_dc_level",
				"abilityName": "战神迅矛",
				"pickRate": 4.4,
				"sample": 4,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_apex",
			"item_dc_ballista",
			"item_necronomicon_4",
			"item_dc_vindicators_axe",
			"item_slippers_of_the_abyss",
			"item_dc_telescope",
			"item_wand_of_the_brine",
			"item_treads_of_ermacor",
			"item_dc_spell_prism",
			"item_dc_paladin_sword",
			"item_dc_princes_knife",
			"item_dc_timeless_relic"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_eldwurms_heart",
				"item_dark_carnival_relic_moon_glaive",
				"item_dark_carnival_relic_gummy_vitamin",
				"item_dark_carnival_relic_side_gunner",
				"item_dark_carnival_relic_clasureme_cloak",
				"item_dark_carnival_relic_gorgons_gem",
				"item_dark_carnival_relic_gatling_core",
				"item_dark_carnival_relic_chaotic_sacrifice",
				"item_dark_carnival_relic_revenant_charm",
				"item_dark_carnival_relic_deadeye_flintlocks",
				"item_dark_carnival_relic_restless_round",
				"item_dark_carnival_relic_arcane_bolt",
				"item_dark_carnival_relic_overload",
				"item_dark_carnival_relic_frostbite_skull",
				"item_dark_carnival_relic_lightning_hands",
				"item_dark_carnival_relic_veilwalkers_shroud"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_old_pebble",
				"item_dark_carnival_relic_jaw_of_the_vile",
				"item_dark_carnival_relic_healing_hammer",
				"item_dark_carnival_relic_mark",
				"item_dark_carnival_relic_wild_raptors",
				"item_dark_carnival_relic_caustic_finale",
				"item_dark_carnival_relic_unicycle",
				"item_dark_carnival_relic_curiosity",
				"item_dark_carnival_relic_death_ward",
				"item_dark_carnival_relic_holy_persuasion",
				"item_dark_carnival_relic_stormcrafters_armor"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_gatling_core",
				"pickRate": 27.6,
				"sample": 24,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_veilwalkers_shroud",
				"pickRate": 26.4,
				"sample": 23,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_lightning_hands",
				"pickRate": 19.5,
				"sample": 17,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_deadeye_flintlocks",
				"pickRate": 18.4,
				"sample": 16,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_side_gunner",
				"pickRate": 17.2,
				"sample": 15,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_eldwurms_heart",
				"pickRate": 13.8,
				"sample": 12,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_gorgons_gem",
				"pickRate": 12.6,
				"sample": 11,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_revenant_charm",
				"pickRate": 12.6,
				"sample": 11,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_moon_glaive",
				"pickRate": 11.5,
				"sample": 10,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_curiosity",
				"pickRate": 10.3,
				"sample": 9,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_restless_round",
				"pickRate": 9.2,
				"sample": 8,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_frostbite_skull",
				"pickRate": 8,
				"sample": 7,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_caustic_finale",
				"pickRate": 6.9,
				"sample": 6,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_shopkeepers_favor",
				"pickRate": 4.6,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_arcane_bolt",
				"pickRate": 3.4,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_goblins_greed",
				"pickRate": 3.4,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_healing_hammer",
				"pickRate": 3.4,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_holy_persuasion",
				"pickRate": 2.3,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_mark",
				"pickRate": 2.3,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_overload",
				"pickRate": 2.3,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_supernova",
				"pickRate": 2.3,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 1.1,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_chaotic_sacrifice",
				"pickRate": 1.1,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_clasureme_cloak",
				"pickRate": 1.1,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_gummy_vitamin",
				"pickRate": 1.1,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_jaw_of_the_vile",
				"pickRate": 1.1,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_old_pebble",
				"pickRate": 1.1,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_stormcrafters_armor",
				"pickRate": 1.1,
				"sample": 1,
				"availability": "flex"
			}
		],
		"augments": [
			{
				"key": "muerta_gunslinger_double_shot_chance",
				"id": "item_dark_carnival_affix_muerta_gunslinger_double_shot_chance",
				"abilityName": "神枪在手",
				"pickRate": 77,
				"sample": 67,
				"rows": [
					{
						"label": "触发几率",
						"tiers": [
							"6%",
							"9%",
							"12%",
							"15%"
						]
					}
				]
			},
			{
				"key": "muerta_gunslinger_bonus_damage",
				"id": "item_dark_carnival_affix_muerta_gunslinger_bonus_damage",
				"abilityName": "神枪在手",
				"pickRate": 66.7,
				"sample": 58,
				"rows": [
					{
						"label": "额外伤害",
						"tiers": [
							"12",
							"16",
							"20",
							"24"
						]
					}
				]
			},
			{
				"key": "muerta_pierce_the_veil_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_muerta_pierce_the_veil_AbilityCooldown_AbilityManaCost",
				"abilityName": "越界",
				"pickRate": 60.9,
				"sample": 53,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "muerta_pierce_the_veil_base_damage_percent",
				"id": "item_dark_carnival_affix_muerta_pierce_the_veil_base_damage_percent",
				"abilityName": "越界",
				"pickRate": 55.2,
				"sample": 48,
				"rows": [
					{
						"label": "基础攻击力加成",
						"tiers": [
							"6%",
							"9%",
							"12%",
							"15%"
						]
					}
				]
			},
			{
				"key": "muerta_supernatural_spell_amp_per_round",
				"id": "item_dark_carnival_affix_muerta_supernatural_spell_amp_per_round",
				"abilityName": "超自然",
				"pickRate": 54,
				"sample": 47,
				"rows": [
					{
						"label": "每个关卡技能增强",
						"tiers": [
							"0.4%",
							"0.6%",
							"0.8%",
							"1%"
						]
					}
				]
			},
			{
				"key": "muerta_pierce_the_veil_duration",
				"id": "item_dark_carnival_affix_muerta_pierce_the_veil_duration",
				"abilityName": "越界",
				"pickRate": 51.7,
				"sample": 45,
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"0.5",
							"0.75",
							"1",
							"1.25"
						]
					}
				]
			},
			{
				"key": "muerta_the_calling_damage",
				"id": "item_dark_carnival_affix_muerta_the_calling_damage",
				"abilityName": "唤魂",
				"pickRate": 37.9,
				"sample": 33,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"50",
							"75",
							"100",
							"125"
						]
					}
				]
			},
			{
				"key": "muerta_the_calling_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_muerta_the_calling_AbilityCooldown_AbilityManaCost",
				"abilityName": "唤魂",
				"pickRate": 31,
				"sample": 27,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "muerta_dead_shot_damage",
				"id": "item_dark_carnival_affix_muerta_dead_shot_damage",
				"abilityName": "弹无虚发",
				"pickRate": 27.6,
				"sample": 24,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "muerta_dead_shot_radius",
				"id": "item_dark_carnival_affix_muerta_dead_shot_radius",
				"abilityName": "弹无虚发",
				"pickRate": 26.4,
				"sample": 23,
				"rows": [
					{
						"label": "radius",
						"tiers": [
							"25",
							"50",
							"75",
							"100"
						]
					},
					{
						"label": "范围",
						"tiers": [
							"25",
							"50",
							"75",
							"100"
						]
					},
					{
						"label": "ricochet_radius_end",
						"tiers": [
							"25",
							"50",
							"75",
							"100"
						]
					}
				]
			},
			{
				"key": "muerta_dead_shot_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_muerta_dead_shot_AbilityCooldown_AbilityManaCost",
				"abilityName": "弹无虚发",
				"pickRate": 24.1,
				"sample": 21,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "muerta_gunslinger_level",
				"id": "item_dark_carnival_affix_muerta_gunslinger_level",
				"abilityName": "神枪在手",
				"pickRate": 23,
				"sample": 20,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "muerta_the_calling_dead_zone_distance",
				"id": "item_dark_carnival_affix_muerta_the_calling_dead_zone_distance",
				"abilityName": "唤魂",
				"pickRate": 19.5,
				"sample": 17,
				"rows": [
					{
						"label": "范围",
						"tiers": [
							"50",
							"75",
							"100",
							"125"
						]
					}
				]
			},
			{
				"key": "muerta_the_calling_num_revenants",
				"id": "item_dark_carnival_affix_muerta_the_calling_num_revenants",
				"abilityName": "唤魂",
				"pickRate": 16.1,
				"sample": 14,
				"rows": [
					{
						"label": "亡魂数量",
						"tiers": [
							"0",
							"1",
							"2",
							"3"
						]
					},
					{
						"label": "最大速度",
						"tiers": [
							"0",
							"0.2",
							"0.3",
							"0.4"
						]
					}
				]
			},
			{
				"key": "muerta_the_calling_level",
				"id": "item_dark_carnival_affix_muerta_the_calling_level",
				"abilityName": "唤魂",
				"pickRate": 9.2,
				"sample": 8,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "muerta_pierce_the_veil_level",
				"id": "item_dark_carnival_affix_muerta_pierce_the_veil_level",
				"abilityName": "越界",
				"pickRate": 5.7,
				"sample": 5,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			},
			{
				"key": "muerta_spectral_blast_damage_knockback_distance",
				"id": "item_dark_carnival_affix_muerta_spectral_blast_damage_knockback_distance",
				"abilityName": "幽魂爆弹",
				"pickRate": 5.7,
				"sample": 5,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					},
					{
						"label": "最远击退距离",
						"tiers": [
							"50",
							"75",
							"100",
							"125"
						]
					}
				]
			},
			{
				"key": "muerta_dead_shot_level",
				"id": "item_dark_carnival_affix_muerta_dead_shot_level",
				"abilityName": "弹无虚发",
				"pickRate": 2.3,
				"sample": 2,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "muerta_dead_shot_ricochet_radius_expansion_per_second",
				"id": "item_dark_carnival_affix_muerta_dead_shot_ricochet_radius_expansion_per_second",
				"abilityName": "弹无虚发",
				"pickRate": 1.1,
				"sample": 1,
				"rows": [
					{
						"label": "每秒跳弹扩展范围",
						"tiers": [
							"75",
							"100",
							"125",
							"150"
						]
					}
				]
			},
			{
				"key": "muerta_spectral_blast_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_muerta_spectral_blast_AbilityCooldown_AbilityManaCost",
				"abilityName": "幽魂爆弹",
				"pickRate": 1.1,
				"sample": 1,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_devils_will",
			"item_dc_arcanists_armor",
			"item_dc_apex",
			"item_necronomicon_4",
			"item_dc_trickster_cloak",
			"item_dc_telescope",
			"item_wand_of_the_brine",
			"item_dc_spell_prism",
			"item_dc_paladin_sword",
			"item_dc_force_boots",
			"item_dc_timeless_relic"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_clasureme_cloak",
				"item_dark_carnival_relic_gorgons_gem",
				"item_dark_carnival_relic_stormcrafters_armor",
				"item_dark_carnival_relic_chaotic_sacrifice",
				"item_dark_carnival_relic_frostbite_skull",
				"item_dark_carnival_relic_frosty_locket",
				"item_dark_carnival_relic_miniature_igloo",
				"item_dark_carnival_relic_chilling_cane",
				"item_dark_carnival_relic_arctic_coat",
				"item_dark_carnival_relic_death_ward",
				"item_dark_carnival_relic_wisp_spirits",
				"item_dark_carnival_relic_arcane_bolt",
				"item_dark_carnival_relic_sun_beam",
				"item_dark_carnival_relic_healing_ward",
				"item_dark_carnival_relic_curiosity",
				"item_dark_carnival_relic_froglings"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_tether",
				"item_dark_carnival_relic_holy_persuasion",
				"item_dark_carnival_relic_proximity_mine",
				"item_dark_carnival_relic_wild_raptors",
				"item_dark_carnival_relic_lightning_hands",
				"item_dark_carnival_relic_deploy_turrets",
				"item_dark_carnival_relic_overload",
				"item_dark_carnival_relic_bone_guard",
				"item_dark_carnival_relic_fatal_bonds",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_unicycle",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_shukuchi"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_deploy_turrets",
				"pickRate": 44.2,
				"sample": 19,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_gorgons_gem",
				"pickRate": 20.9,
				"sample": 9,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_arctic_coat",
				"pickRate": 18.6,
				"sample": 8,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_miniature_igloo",
				"pickRate": 18.6,
				"sample": 8,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_stormcrafters_armor",
				"pickRate": 16.3,
				"sample": 7,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_arcane_bolt",
				"pickRate": 11.6,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_curiosity",
				"pickRate": 11.6,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_fatal_bonds",
				"pickRate": 9.3,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_froglings",
				"pickRate": 9.3,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_chilling_cane",
				"pickRate": 7,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_death_ward",
				"pickRate": 7,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_chaotic_sacrifice",
				"pickRate": 4.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_clasureme_cloak",
				"pickRate": 4.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_frostbite_skull",
				"pickRate": 4.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_frosty_locket",
				"pickRate": 4.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_proximity_mine",
				"pickRate": 4.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_tether",
				"pickRate": 4.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 2.3,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_healing_ward",
				"pickRate": 2.3,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_lightning_hands",
				"pickRate": 2.3,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_overload",
				"pickRate": 2.3,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_shopkeepers_favor",
				"pickRate": 2.3,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_shukuchi",
				"pickRate": 2.3,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_wild_raptors",
				"pickRate": 2.3,
				"sample": 1,
				"availability": "flex"
			}
		],
		"augments": [
			{
				"key": "crystal_maiden_brilliance_aura_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_crystal_maiden_brilliance_aura_AbilityCooldown_AbilityManaCost",
				"abilityName": "奥术光环",
				"pickRate": 60.5,
				"sample": 26,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					}
				]
			},
			{
				"key": "crystal_maiden_brilliance_aura_mana_regen",
				"id": "item_dark_carnival_affix_crystal_maiden_brilliance_aura_mana_regen",
				"abilityName": "奥术光环",
				"pickRate": 46.5,
				"sample": 20,
				"rows": [
					{
						"label": "魔法恢复",
						"tiers": [
							"1",
							"1.25",
							"1.5",
							"1.75"
						]
					},
					{
						"label": "魔法回复",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "crystal_maiden_freezing_field_damage",
				"id": "item_dark_carnival_affix_crystal_maiden_freezing_field_damage",
				"abilityName": "极寒领域",
				"pickRate": 46.5,
				"sample": 20,
				"rows": [
					{
						"label": "冰爆伤害",
						"tiers": [
							"60",
							"90",
							"120",
							"150"
						]
					},
					{
						"label": "爆炸次数",
						"tiers": [
							"12",
							"16",
							"20",
							"24"
						]
					}
				]
			},
			{
				"key": "crystal_maiden_frostbite_duration",
				"id": "item_dark_carnival_affix_crystal_maiden_frostbite_duration",
				"abilityName": "冰封禁制",
				"pickRate": 46.5,
				"sample": 20,
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"1.75",
							"2",
							"2.25",
							"2.5"
						]
					}
				]
			},
			{
				"key": "crystal_maiden_crystal_nova_duration",
				"id": "item_dark_carnival_affix_crystal_maiden_crystal_nova_duration",
				"abilityName": "冰霜新星",
				"pickRate": 44.2,
				"sample": 19,
				"rows": [
					{
						"label": "作用范围",
						"tiers": [
							"50",
							"75",
							"100",
							"125"
						]
					},
					{
						"label": "移动速度减缓",
						"tiers": [
							"-10%",
							"-14%",
							"-18%",
							"-22%"
						]
					}
				]
			},
			{
				"key": "crystal_maiden_freezing_field_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_crystal_maiden_freezing_field_AbilityCooldown_AbilityManaCost",
				"abilityName": "极寒领域",
				"pickRate": 44.2,
				"sample": 19,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "crystal_maiden_freezing_field_radius_slows",
				"id": "item_dark_carnival_affix_crystal_maiden_freezing_field_radius_slows",
				"abilityName": "极寒领域",
				"pickRate": 44.2,
				"sample": 19,
				"rows": [
					{
						"label": "范围",
						"tiers": [
							"75",
							"100",
							"125",
							"150"
						]
					},
					{
						"label": "攻击速度降低",
						"tiers": [
							"-40",
							"-60",
							"-80",
							"-100"
						]
					},
					{
						"label": "移动速度减缓",
						"tiers": [
							"-10%",
							"-15%",
							"-20%",
							"-25%"
						]
					}
				]
			},
			{
				"key": "crystal_maiden_frostbite_damage_per_second",
				"id": "item_dark_carnival_affix_crystal_maiden_frostbite_damage_per_second",
				"abilityName": "冰封禁制",
				"pickRate": 44.2,
				"sample": 19,
				"rows": [
					{
						"label": "每秒伤害",
						"tiers": [
							"35",
							"50",
							"65",
							"80"
						]
					}
				]
			},
			{
				"key": "crystal_maiden_crystal_nova_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_crystal_maiden_crystal_nova_AbilityCooldown_AbilityManaCost",
				"abilityName": "冰霜新星",
				"pickRate": 39.5,
				"sample": 17,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "crystal_maiden_glacial_guard_mana_multiplier_barrier_duration",
				"id": "item_dark_carnival_affix_crystal_maiden_glacial_guard_mana_multiplier_barrier_duration",
				"abilityName": "冰川护体",
				"pickRate": 39.5,
				"sample": 17,
				"rows": [
					{
						"label": "魔法转为护盾",
						"tiers": [
							"10%",
							"15%",
							"20%",
							"25%"
						]
					}
				]
			},
			{
				"key": "crystal_maiden_frostbite_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_crystal_maiden_frostbite_AbilityCooldown_AbilityManaCost",
				"abilityName": "冰封禁制",
				"pickRate": 37.2,
				"sample": 16,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "crystal_maiden_crystal_nova_damage",
				"id": "item_dark_carnival_affix_crystal_maiden_crystal_nova_damage",
				"abilityName": "冰霜新星",
				"pickRate": 23.3,
				"sample": 10,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "crystal_maiden_crystal_nova_level",
				"id": "item_dark_carnival_affix_crystal_maiden_crystal_nova_level",
				"abilityName": "冰霜新星",
				"pickRate": 14,
				"sample": 6,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "crystal_maiden_freezing_field_level",
				"id": "item_dark_carnival_affix_crystal_maiden_freezing_field_level",
				"abilityName": "极寒领域",
				"pickRate": 14,
				"sample": 6,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			},
			{
				"key": "crystal_maiden_brilliance_aura_level",
				"id": "item_dark_carnival_affix_crystal_maiden_brilliance_aura_level",
				"abilityName": "奥术光环",
				"pickRate": 9.3,
				"sample": 4,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "crystal_maiden_frostbite_level",
				"id": "item_dark_carnival_affix_crystal_maiden_frostbite_level",
				"abilityName": "冰封禁制",
				"pickRate": 7,
				"sample": 3,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_apex",
			"item_dc_ballista",
			"item_dc_penta_edged_sword",
			"item_dc_vindicators_axe",
			"item_watchers_gaze",
			"item_slippers_of_the_abyss",
			"item_dc_giants_ring",
			"item_dc_elven_tunic",
			"item_treads_of_ermacor",
			"item_dc_spell_prism",
			"item_dc_paladin_sword",
			"item_dc_princes_knife"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_eldwurms_heart",
				"item_dark_carnival_relic_oyo_malt_draught",
				"item_dark_carnival_relic_clasureme_cloak",
				"item_dark_carnival_relic_wild_raptors",
				"item_dark_carnival_relic_trick_hatchets",
				"item_dark_carnival_relic_berserkers_kit",
				"item_dark_carnival_relic_rage_band",
				"item_dark_carnival_relic_hypnotic_salts",
				"item_dark_carnival_relic_jaw_of_the_vile",
				"item_dark_carnival_relic_berserkers_blood",
				"item_dark_carnival_relic_dark_rift_scythe",
				"item_dark_carnival_relic_kazurai_katana",
				"item_dark_carnival_relic_tag_team",
				"item_dark_carnival_relic_old_pebble",
				"item_dark_carnival_relic_blade_dance",
				"item_dark_carnival_relic_healing_hammer"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_side_gunner",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_moon_glaive",
				"item_dark_carnival_relic_admirals_cutlass",
				"item_dark_carnival_relic_mark",
				"item_dark_carnival_relic_bone_guard",
				"item_dark_carnival_relic_counter_helix",
				"item_dark_carnival_relic_shadow_wave",
				"item_dark_carnival_relic_gatling_core",
				"item_dark_carnival_relic_veil_of_avernus",
				"item_dark_carnival_relic_bristleback",
				"item_dark_carnival_relic_kraken_shell",
				"item_dark_carnival_relic_fatal_bonds",
				"item_dark_carnival_relic_spectral_prowlers",
				"item_dark_carnival_relic_unicycle"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_berserkers_blood",
				"pickRate": 29.7,
				"sample": 35,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_tag_team",
				"pickRate": 16.9,
				"sample": 20,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_berserkers_kit",
				"pickRate": 14.4,
				"sample": 17,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_jaw_of_the_vile",
				"pickRate": 12.7,
				"sample": 15,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_hypnotic_salts",
				"pickRate": 10.2,
				"sample": 12,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_counter_helix",
				"pickRate": 8.5,
				"sample": 10,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_supernova",
				"pickRate": 8.5,
				"sample": 10,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_trick_hatchets",
				"pickRate": 8.5,
				"sample": 10,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_blade_dance",
				"pickRate": 7.6,
				"sample": 9,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_dark_rift_scythe",
				"pickRate": 7.6,
				"sample": 9,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_goblins_greed",
				"pickRate": 7.6,
				"sample": 9,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_rage_band",
				"pickRate": 7.6,
				"sample": 9,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_clasureme_cloak",
				"pickRate": 6.8,
				"sample": 8,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_kazurai_katana",
				"pickRate": 6.8,
				"sample": 8,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_old_pebble",
				"pickRate": 6.8,
				"sample": 8,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_shopkeepers_favor",
				"pickRate": 6.8,
				"sample": 8,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_bristleback",
				"pickRate": 5.1,
				"sample": 6,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_healing_hammer",
				"pickRate": 5.1,
				"sample": 6,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_oyo_malt_draught",
				"pickRate": 5.1,
				"sample": 6,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_spectral_prowlers",
				"pickRate": 5.1,
				"sample": 6,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_fatal_bonds",
				"pickRate": 4.2,
				"sample": 5,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_strygwyrs_tooth",
				"pickRate": 3.4,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_veil_of_avernus",
				"pickRate": 3.4,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_mark",
				"pickRate": 2.5,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_side_gunner",
				"pickRate": 2.5,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 1.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_bone_guard",
				"pickRate": 1.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_gatling_core",
				"pickRate": 1.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_kraken_shell",
				"pickRate": 1.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_shadow_wave",
				"pickRate": 1.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_unicycle",
				"pickRate": 1.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_admirals_cutlass",
				"pickRate": 0.8,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_moon_glaive",
				"pickRate": 0.8,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_wild_raptors",
				"pickRate": 0.8,
				"sample": 1,
				"availability": "primary"
			}
		],
		"augments": [
			{
				"key": "troll_warlord_whirling_axes_damage",
				"id": "item_dark_carnival_affix_troll_warlord_whirling_axes_damage",
				"abilityName": "旋风飞斧（远程）",
				"pickRate": 86.4,
				"sample": 102,
				"rows": [
					{
						"label": "飞斧伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "troll_warlord_whirling_axes_damage",
				"id": "item_dark_carnival_affix_troll_warlord_whirling_axes_damage",
				"abilityName": "旋风飞斧（近战）",
				"pickRate": 86.4,
				"sample": 102,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "troll_warlord_whirling_axes_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_troll_warlord_whirling_axes_AbilityCooldown_AbilityManaCost",
				"abilityName": "旋风飞斧（远程）",
				"pickRate": 83.1,
				"sample": 98,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "troll_warlord_whirling_axes_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_troll_warlord_whirling_axes_AbilityCooldown_AbilityManaCost",
				"abilityName": "旋风飞斧（近战）",
				"pickRate": 83.1,
				"sample": 98,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "troll_warlord_whirling_axes_range_radius",
				"id": "item_dark_carnival_affix_troll_warlord_whirling_axes_range_radius",
				"abilityName": "旋风飞斧（远程）",
				"pickRate": 53.4,
				"sample": 63,
				"rows": [
					{
						"label": "距离",
						"tiers": [
							"150",
							"225",
							"300",
							"375"
						]
					},
					{
						"label": "减速持续时间",
						"tiers": [
							"1.5",
							"2",
							"2.5",
							"3"
						]
					}
				]
			},
			{
				"key": "troll_warlord_whirling_axes_range_radius",
				"id": "item_dark_carnival_affix_troll_warlord_whirling_axes_range_radius",
				"abilityName": "旋风飞斧（近战）",
				"pickRate": 53.4,
				"sample": 63,
				"rows": [
					{
						"label": "作用范围",
						"tiers": [
							"50",
							"75",
							"100",
							"125"
						]
					},
					{
						"label": "攻击落空持续时间",
						"tiers": [
							"1.5",
							"2",
							"2.5",
							"3"
						]
					}
				]
			},
			{
				"key": "troll_warlord_fervor_attack_speed",
				"id": "item_dark_carnival_affix_troll_warlord_fervor_attack_speed",
				"abilityName": "热血战魂",
				"pickRate": 50,
				"sample": 59,
				"rows": [
					{
						"label": "每层效果攻速加成",
						"tiers": [
							"2",
							"3",
							"4",
							"5"
						]
					}
				]
			},
			{
				"key": "troll_warlord_battle_trance_attack_speed",
				"id": "item_dark_carnival_affix_troll_warlord_battle_trance_attack_speed",
				"abilityName": "战斗专注",
				"pickRate": 33.1,
				"sample": 39,
				"rows": [
					{
						"label": "攻击速度",
						"tiers": [
							"15",
							"20",
							"25",
							"30"
						]
					}
				]
			},
			{
				"key": "troll_warlord_battle_trance_lifesteal",
				"id": "item_dark_carnival_affix_troll_warlord_battle_trance_lifesteal",
				"abilityName": "战斗专注",
				"pickRate": 28,
				"sample": 33,
				"rows": [
					{
						"label": "吸血",
						"tiers": [
							"6%",
							"9%",
							"12%",
							"15%"
						]
					}
				]
			},
			{
				"key": "troll_warlord_berserkers_rage_chance",
				"id": "item_dark_carnival_affix_troll_warlord_berserkers_rage_chance",
				"abilityName": "狂战士之怒",
				"pickRate": 28,
				"sample": 33,
				"rows": [
					{
						"label": "诱捕概率",
						"tiers": [
							"6%",
							"8%",
							"10%",
							"12%"
						]
					},
					{
						"label": "残废几率",
						"tiers": [
							"6%",
							"8%",
							"10%",
							"12%"
						]
					},
					{
						"label": "诱捕持续时间",
						"tiers": [
							"0.4",
							"0.6",
							"0.8",
							"1"
						]
					},
					{
						"label": "残废持续时间",
						"tiers": [
							"0.4",
							"0.6",
							"0.8",
							"1"
						]
					}
				]
			},
			{
				"key": "troll_warlord_switch_stance_armor_per_interval",
				"id": "item_dark_carnival_affix_troll_warlord_switch_stance_armor_per_interval",
				"abilityName": "战斗姿态",
				"pickRate": 28,
				"sample": 33,
				"rows": [
					{
						"label": "每30攻击速度提供护甲",
						"tiers": [
							"0.2",
							"0.3",
							"0.4",
							"0.5"
						]
					}
				]
			},
			{
				"key": "troll_warlord_battle_trance_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_troll_warlord_battle_trance_AbilityCooldown_AbilityManaCost",
				"abilityName": "战斗专注",
				"pickRate": 25.4,
				"sample": 30,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "troll_warlord_berserkers_rage_bonus_move_speed",
				"id": "item_dark_carnival_affix_troll_warlord_berserkers_rage_bonus_move_speed",
				"abilityName": "狂战士之怒",
				"pickRate": 24.6,
				"sample": 29,
				"rows": [
					{
						"label": "移动速度加成",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					}
				]
			},
			{
				"key": "troll_warlord_berserkers_rage_maim",
				"id": "item_dark_carnival_affix_troll_warlord_berserkers_rage_maim",
				"abilityName": "狂战士之怒",
				"pickRate": 24.6,
				"sample": 29,
				"rows": [
					{
						"label": "残废伤害",
						"tiers": [
							"6",
							"9",
							"12",
							"15"
						]
					},
					{
						"label": "残废攻击速度降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "残废移动速度减缓",
						"tiers": [
							"8%",
							"12%",
							"16%",
							"20%"
						]
					}
				]
			},
			{
				"key": "troll_warlord_whirling_axes_level",
				"id": "item_dark_carnival_affix_troll_warlord_whirling_axes_level",
				"abilityName": "旋风飞斧（远程）",
				"pickRate": 18.6,
				"sample": 22,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "troll_warlord_whirling_axes_level",
				"id": "item_dark_carnival_affix_troll_warlord_whirling_axes_level",
				"abilityName": "旋风飞斧（近战）",
				"pickRate": 18.6,
				"sample": 22,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "troll_warlord_fervor_level",
				"id": "item_dark_carnival_affix_troll_warlord_fervor_level",
				"abilityName": "热血战魂",
				"pickRate": 7.6,
				"sample": 9,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "troll_warlord_fervor_max_stacks",
				"id": "item_dark_carnival_affix_troll_warlord_fervor_max_stacks",
				"abilityName": "热血战魂",
				"pickRate": 5.1,
				"sample": 6,
				"rows": [
					{
						"label": "最大叠加层数",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "troll_warlord_berserkers_rage_level",
				"id": "item_dark_carnival_affix_troll_warlord_berserkers_rage_level",
				"abilityName": "狂战士之怒",
				"pickRate": 2.5,
				"sample": 3,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "troll_warlord_battle_trance_trance_duration",
				"id": "item_dark_carnival_affix_troll_warlord_battle_trance_trance_duration",
				"abilityName": "战斗专注",
				"pickRate": 1.7,
				"sample": 2,
				"rows": [
					{
						"label": "专注持续时间",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			},
			{
				"key": "troll_warlord_battle_trance_level",
				"id": "item_dark_carnival_affix_troll_warlord_battle_trance_level",
				"abilityName": "战斗专注",
				"pickRate": 0.8,
				"sample": 1,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_vermillion_robe",
			"item_dc_apex",
			"item_dc_penta_edged_sword",
			"item_watchers_gaze",
			"item_slippers_of_the_abyss",
			"item_dc_giants_ring",
			"item_treads_of_ermacor",
			"item_dc_spell_prism",
			"item_dc_havoc_hammer",
			"item_dc_paladin_sword",
			"item_dc_timeless_relic",
			"item_dc_minotaur_horn"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_oyo_malt_draught",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_clasureme_cloak",
				"item_dark_carnival_relic_trample_hooves",
				"item_dark_carnival_relic_wild_raptors",
				"item_dark_carnival_relic_veil_of_avernus",
				"item_dark_carnival_relic_sea_legs",
				"item_dark_carnival_relic_captains_wheel",
				"item_dark_carnival_relic_claddish_cutlass",
				"item_dark_carnival_relic_tiny_boat",
				"item_dark_carnival_relic_eldwurms_heart",
				"item_dark_carnival_relic_counter_helix",
				"item_dark_carnival_relic_proximity_mine",
				"item_dark_carnival_relic_old_pebble",
				"item_dark_carnival_relic_kraken_shell",
				"item_dark_carnival_relic_bristleback"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_chaotic_sacrifice",
				"item_dark_carnival_relic_jaw_of_the_vile",
				"item_dark_carnival_relic_mark",
				"item_dark_carnival_relic_tag_team",
				"item_dark_carnival_relic_nishai_totem",
				"item_dark_carnival_relic_arcane_bolt",
				"item_dark_carnival_relic_blade_dance",
				"item_dark_carnival_relic_bone_guard",
				"item_dark_carnival_relic_curiosity",
				"item_dark_carnival_relic_caustic_finale",
				"item_dark_carnival_relic_healing_ward",
				"item_dark_carnival_relic_wisp_spirits",
				"item_dark_carnival_relic_unicycle"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_captains_wheel",
				"pickRate": 56.1,
				"sample": 37,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_claddish_cutlass",
				"pickRate": 30.3,
				"sample": 20,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_tiny_boat",
				"pickRate": 12.1,
				"sample": 8,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_curiosity",
				"pickRate": 7.6,
				"sample": 5,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_sea_legs",
				"pickRate": 7.6,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_jaw_of_the_vile",
				"pickRate": 6.1,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_nishai_totem",
				"pickRate": 6.1,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_goblins_greed",
				"pickRate": 4.5,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_kraken_shell",
				"pickRate": 4.5,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_mark",
				"pickRate": 4.5,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_old_pebble",
				"pickRate": 3,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_tag_team",
				"pickRate": 3,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_veil_of_avernus",
				"pickRate": 3,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 1.5,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_blade_dance",
				"pickRate": 1.5,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_bone_guard",
				"pickRate": 1.5,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_bristleback",
				"pickRate": 1.5,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_caustic_finale",
				"pickRate": 1.5,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_chaotic_sacrifice",
				"pickRate": 1.5,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_clasureme_cloak",
				"pickRate": 1.5,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_shopkeepers_favor",
				"pickRate": 1.5,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_wisp_spirits",
				"pickRate": 1.5,
				"sample": 1,
				"availability": "flex"
			}
		],
		"augments": [
			{
				"key": "kunkka_ghostship_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_kunkka_ghostship_AbilityCooldown_AbilityManaCost",
				"abilityName": "幽灵船",
				"pickRate": 56.1,
				"sample": 37,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "kunkka_torrent_torrent_damage",
				"id": "item_dark_carnival_affix_kunkka_torrent_torrent_damage",
				"abilityName": "洪流",
				"pickRate": 56.1,
				"sample": 37,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "kunkka_tidebringer_damage_bonus_cleave_damage",
				"id": "item_dark_carnival_affix_kunkka_tidebringer_damage_bonus_cleave_damage",
				"abilityName": "潮汐使者",
				"pickRate": 51.5,
				"sample": 34,
				"rows": [
					{
						"label": "攻击力加成",
						"tiers": [
							"40",
							"70",
							"100",
							"130"
						]
					},
					{
						"label": "分裂伤害",
						"tiers": [
							"25%",
							"30%",
							"35%",
							"40%"
						]
					}
				]
			},
			{
				"key": "kunkka_ghostship_width_stun_duration",
				"id": "item_dark_carnival_affix_kunkka_ghostship_width_stun_duration",
				"abilityName": "幽灵船",
				"pickRate": 48.5,
				"sample": 32,
				"rows": [
					{
						"label": "作用宽度",
						"tiers": [
							"50",
							"75",
							"100",
							"125"
						]
					},
					{
						"label": "眩晕时间",
						"tiers": [
							"1",
							"1.5",
							"2",
							"2.5"
						]
					}
				]
			},
			{
				"key": "kunkka_ghostship_AbilityDamage",
				"id": "item_dark_carnival_affix_kunkka_ghostship_AbilityDamage",
				"abilityName": "幽灵船",
				"pickRate": 47,
				"sample": 31,
				"rows": [
					{
						"label": "AbilityDamage",
						"tiers": [
							"160",
							"240",
							"320",
							"400"
						]
					}
				]
			},
			{
				"key": "kunkka_torrent_radius_movespeed_bonus",
				"id": "item_dark_carnival_affix_kunkka_torrent_radius_movespeed_bonus",
				"abilityName": "洪流",
				"pickRate": 43.9,
				"sample": 29,
				"rows": [
					{
						"label": "作用范围",
						"tiers": [
							"50",
							"75",
							"100",
							"125"
						]
					},
					{
						"label": "移速减缓",
						"tiers": [
							"-10%",
							"-15%",
							"-20%",
							"-25%"
						]
					}
				]
			},
			{
				"key": "kunkka_ghostship_cannon_ball_damage_pct",
				"id": "item_dark_carnival_affix_kunkka_ghostship_cannon_ball_damage_pct",
				"abilityName": "幽灵船",
				"pickRate": 40.9,
				"sample": 27,
				"rows": [
					{
						"label": "炮弹伤害",
						"tiers": [
							"10%",
							"15%",
							"20%",
							"25%"
						]
					},
					{
						"label": "num_cannon_volleys",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "kunkka_tidebringer_AbilityCooldown",
				"id": "item_dark_carnival_affix_kunkka_tidebringer_AbilityCooldown",
				"abilityName": "潮汐使者",
				"pickRate": 39.4,
				"sample": 26,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					}
				]
			},
			{
				"key": "kunkka_tidebringer_cleave_distance",
				"id": "item_dark_carnival_affix_kunkka_tidebringer_cleave_distance",
				"abilityName": "潮汐使者",
				"pickRate": 39.4,
				"sample": 26,
				"rows": [
					{
						"label": "分裂距离",
						"tiers": [
							"125",
							"150",
							"175",
							"200"
						]
					}
				]
			},
			{
				"key": "kunkka_admirals_rum_ghostship_absorb_AbilityCooldown",
				"id": "item_dark_carnival_affix_kunkka_admirals_rum_ghostship_absorb_AbilityCooldown",
				"abilityName": "统帅朗姆酒",
				"pickRate": 37.9,
				"sample": 25,
				"rows": [
					{
						"label": "延后结算伤害",
						"tiers": [
							"3%",
							"5%",
							"7%",
							"9%"
						]
					},
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					}
				]
			},
			{
				"key": "kunkka_torrent_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_kunkka_torrent_AbilityCooldown_AbilityManaCost",
				"abilityName": "洪流",
				"pickRate": 37.9,
				"sample": 25,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "kunkka_x_marks_the_spot_ally_ms_armor",
				"id": "item_dark_carnival_affix_kunkka_x_marks_the_spot_ally_ms_armor",
				"abilityName": "X标记",
				"pickRate": 28.8,
				"sample": 19,
				"rows": [
					{
						"label": "移动速度加成",
						"tiers": [
							"8%",
							"12%",
							"16%",
							"20%"
						]
					},
					{
						"label": "护甲加成",
						"tiers": [
							"5",
							"6",
							"7",
							"8"
						]
					}
				]
			},
			{
				"key": "kunkka_tidebringer_level",
				"id": "item_dark_carnival_affix_kunkka_tidebringer_level",
				"abilityName": "潮汐使者",
				"pickRate": 25.8,
				"sample": 17,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "kunkka_x_marks_the_spot_return_damage",
				"id": "item_dark_carnival_affix_kunkka_x_marks_the_spot_return_damage",
				"abilityName": "X标记",
				"pickRate": 21.2,
				"sample": 14,
				"rows": [
					{
						"label": "返回伤害",
						"tiers": [
							"125",
							"190",
							"255",
							"320"
						]
					}
				]
			},
			{
				"key": "kunkka_torrent_level",
				"id": "item_dark_carnival_affix_kunkka_torrent_level",
				"abilityName": "洪流",
				"pickRate": 16.7,
				"sample": 11,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "kunkka_ghostship_level",
				"id": "item_dark_carnival_affix_kunkka_ghostship_level",
				"abilityName": "幽灵船",
				"pickRate": 9.1,
				"sample": 6,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			},
			{
				"key": "kunkka_ghostship_fleet_count",
				"id": "item_dark_carnival_affix_kunkka_ghostship_fleet_count",
				"abilityName": "幽灵船",
				"pickRate": 6.1,
				"sample": 4,
				"rows": [
					{
						"label": "额外舰船数量",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			},
			{
				"key": "kunkka_tidal_wave_damage",
				"id": "item_dark_carnival_affix_kunkka_tidal_wave_damage",
				"abilityName": "潮汐波",
				"pickRate": 6.1,
				"sample": 4,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "kunkka_tidal_wave_radius_duration",
				"id": "item_dark_carnival_affix_kunkka_tidal_wave_radius_duration",
				"abilityName": "潮汐波",
				"pickRate": 4.5,
				"sample": 3,
				"rows": [
					{
						"label": "作用范围",
						"tiers": [
							"75",
							"100",
							"125",
							"150"
						]
					},
					{
						"label": "拖拽持续时间",
						"tiers": [
							"0.25",
							"0.5",
							"0.75",
							"1"
						]
					}
				]
			},
			{
				"key": "kunkka_x_marks_the_spot_level",
				"id": "item_dark_carnival_affix_kunkka_x_marks_the_spot_level",
				"abilityName": "X标记",
				"pickRate": 1.5,
				"sample": 1,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_apex",
			"item_dc_ballista",
			"item_necronomicon_4",
			"item_dc_vindicators_axe",
			"item_watchers_gaze",
			"item_dc_trickster_cloak",
			"item_slippers_of_the_abyss",
			"item_dc_giants_ring",
			"item_dc_telescope",
			"item_wand_of_the_brine",
			"item_treads_of_ermacor",
			"item_dc_spell_prism",
			"item_dc_havoc_hammer",
			"item_dc_paladin_sword",
			"item_dc_force_boots",
			"item_dc_timeless_relic"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_eldwurms_heart",
				"item_dark_carnival_relic_oyo_malt_draught",
				"item_dark_carnival_relic_moon_glaive",
				"item_dark_carnival_relic_gummy_vitamin",
				"item_dark_carnival_relic_side_gunner",
				"item_dark_carnival_relic_clasureme_cloak",
				"item_dark_carnival_relic_trample_hooves",
				"item_dark_carnival_relic_spread_shooter",
				"item_dark_carnival_relic_sugarsnaps",
				"item_dark_carnival_relic_autocannon",
				"item_dark_carnival_relic_dragon_shells",
				"item_dark_carnival_relic_wisp_spirits",
				"item_dark_carnival_relic_wild_raptors",
				"item_dark_carnival_relic_frostbite_skull",
				"item_dark_carnival_relic_whirling_death",
				"item_dark_carnival_relic_curiosity"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_arcane_bolt",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_gorgons_gem",
				"item_dark_carnival_relic_chaotic_sacrifice",
				"item_dark_carnival_relic_lightning_hands",
				"item_dark_carnival_relic_berserkers_blood",
				"item_dark_carnival_relic_veil_of_avernus",
				"item_dark_carnival_relic_mark",
				"item_dark_carnival_relic_unicycle",
				"item_dark_carnival_relic_proximity_mine",
				"item_dark_carnival_relic_deploy_turrets",
				"item_dark_carnival_relic_bone_guard"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_spread_shooter",
				"pickRate": 65,
				"sample": 78,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_moon_glaive",
				"pickRate": 15,
				"sample": 18,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_autocannon",
				"pickRate": 9.2,
				"sample": 11,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_dragon_shells",
				"pickRate": 9.2,
				"sample": 11,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_eldwurms_heart",
				"pickRate": 6.7,
				"sample": 8,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_gummy_vitamin",
				"pickRate": 6.7,
				"sample": 8,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_side_gunner",
				"pickRate": 6.7,
				"sample": 8,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_shopkeepers_favor",
				"pickRate": 5.8,
				"sample": 7,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 5,
				"sample": 6,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_bone_guard",
				"pickRate": 5,
				"sample": 6,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_berserkers_blood",
				"pickRate": 3.3,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_chaotic_sacrifice",
				"pickRate": 3.3,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_deploy_turrets",
				"pickRate": 3.3,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_lightning_hands",
				"pickRate": 3.3,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_mark",
				"pickRate": 3.3,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_supernova",
				"pickRate": 3.3,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_wisp_spirits",
				"pickRate": 3.3,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_goblins_greed",
				"pickRate": 2.5,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_clasureme_cloak",
				"pickRate": 1.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_sugarsnaps",
				"pickRate": 1.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_veil_of_avernus",
				"pickRate": 1.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_wild_raptors",
				"pickRate": 1.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_arcane_bolt",
				"pickRate": 0.8,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_curiosity",
				"pickRate": 0.8,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_frostbite_skull",
				"pickRate": 0.8,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_gorgons_gem",
				"pickRate": 0.8,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_strygwyrs_tooth",
				"pickRate": 0.8,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_unicycle",
				"pickRate": 0.8,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_whirling_death",
				"pickRate": 0.8,
				"sample": 1,
				"availability": "primary"
			}
		],
		"augments": [
			{
				"key": "snapfire_lil_shredder_buffed_attacks",
				"id": "item_dark_carnival_affix_snapfire_lil_shredder_buffed_attacks",
				"abilityName": "霹雳铁手",
				"pickRate": 95.8,
				"sample": 115,
				"rows": [
					{
						"label": "攻击次数",
						"tiers": [
							"1",
							"2",
							"3",
							"4"
						]
					}
				]
			},
			{
				"key": "snapfire_lil_shredder_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_snapfire_lil_shredder_AbilityCooldown_AbilityManaCost",
				"abilityName": "霹雳铁手",
				"pickRate": 95,
				"sample": 114,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "snapfire_lil_shredder_damage",
				"id": "item_dark_carnival_affix_snapfire_lil_shredder_damage",
				"abilityName": "霹雳铁手",
				"pickRate": 85.8,
				"sample": 103,
				"rows": [
					{
						"label": "每次射击基础伤害",
						"tiers": [
							"20",
							"30",
							"40",
							"50"
						]
					},
					{
						"label": "攻击伤害",
						"tiers": [
							"4%",
							"6%",
							"8%",
							"10%"
						]
					}
				]
			},
			{
				"key": "snapfire_lil_shredder_level",
				"id": "item_dark_carnival_affix_snapfire_lil_shredder_level",
				"abilityName": "霹雳铁手",
				"pickRate": 61.7,
				"sample": 74,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "snapfire_boomstick_damage_amp_max",
				"id": "item_dark_carnival_affix_snapfire_boomstick_damage_amp_max",
				"abilityName": "猎枪",
				"pickRate": 40,
				"sample": 48,
				"rows": [
					{
						"label": "最高伤害增强",
						"tiers": [
							"6%",
							"9%",
							"12%",
							"18%"
						]
					}
				]
			},
			{
				"key": "snapfire_scatterblast_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_snapfire_scatterblast_AbilityCooldown_AbilityManaCost",
				"abilityName": "电光石火",
				"pickRate": 21.7,
				"sample": 26,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "snapfire_scatterblast_damage",
				"id": "item_dark_carnival_affix_snapfire_scatterblast_damage",
				"abilityName": "电光石火",
				"pickRate": 21.7,
				"sample": 26,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"125",
							"190",
							"255",
							"320"
						]
					}
				]
			},
			{
				"key": "snapfire_scatterblast_AbilityCastRange",
				"id": "item_dark_carnival_affix_snapfire_scatterblast_AbilityCastRange",
				"abilityName": "电光石火",
				"pickRate": 20.8,
				"sample": 25,
				"rows": [
					{
						"label": "施法距离",
						"tiers": [
							"130",
							"160",
							"190",
							"220"
						]
					},
					{
						"label": "平射距离",
						"tiers": [
							"65",
							"100",
							"135",
							"170"
						]
					},
					{
						"label": "blast_width_end",
						"tiers": [
							"65",
							"100",
							"135",
							"170"
						]
					}
				]
			},
			{
				"key": "snapfire_mortimer_kisses_projectile_count",
				"id": "item_dark_carnival_affix_snapfire_mortimer_kisses_projectile_count",
				"abilityName": "蜥蜴绝吻",
				"pickRate": 16.7,
				"sample": 20,
				"rows": [
					{
						"label": "火团数量",
						"tiers": [
							"2",
							"3",
							"4",
							"5"
						]
					}
				]
			},
			{
				"key": "snapfire_firesnap_cookie_impact_damage_target_heal",
				"id": "item_dark_carnival_affix_snapfire_firesnap_cookie_impact_damage_target_heal",
				"abilityName": "龙炎饼干",
				"pickRate": 15.8,
				"sample": 19,
				"rows": [
					{
						"label": "撞击伤害",
						"tiers": [
							"125",
							"190",
							"255",
							"320"
						]
					}
				]
			},
			{
				"key": "snapfire_firesnap_cookie_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_snapfire_firesnap_cookie_AbilityCooldown_AbilityManaCost",
				"abilityName": "龙炎饼干",
				"pickRate": 14.2,
				"sample": 17,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "snapfire_mortimer_kisses_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_snapfire_mortimer_kisses_AbilityCooldown_AbilityManaCost",
				"abilityName": "蜥蜴绝吻",
				"pickRate": 14.2,
				"sample": 17,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "snapfire_mortimer_kisses_burn_ground_duration_impact_radius",
				"id": "item_dark_carnival_affix_snapfire_mortimer_kisses_burn_ground_duration_impact_radius",
				"abilityName": "蜥蜴绝吻",
				"pickRate": 14.2,
				"sample": 17,
				"rows": [
					{
						"label": "炎洼持续时间",
						"tiers": [
							"1.75",
							"2",
							"2.25",
							"2.5"
						]
					},
					{
						"label": "冲击范围",
						"tiers": [
							"40",
							"80",
							"120",
							"160"
						]
					}
				]
			},
			{
				"key": "snapfire_mortimer_kisses_damage_per_impact_burn_damage",
				"id": "item_dark_carnival_affix_snapfire_mortimer_kisses_damage_per_impact_burn_damage",
				"abilityName": "蜥蜴绝吻",
				"pickRate": 14.2,
				"sample": 17,
				"rows": [
					{
						"label": "火团伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					},
					{
						"label": "每秒烧灼",
						"tiers": [
							"45",
							"65",
							"85",
							"105"
						]
					}
				]
			},
			{
				"key": "snapfire_firesnap_cookie_impact_radius",
				"id": "item_dark_carnival_affix_snapfire_firesnap_cookie_impact_radius",
				"abilityName": "龙炎饼干",
				"pickRate": 12.5,
				"sample": 15,
				"rows": [
					{
						"label": "撞击范围",
						"tiers": [
							"65",
							"100",
							"135",
							"170"
						]
					}
				]
			},
			{
				"key": "snapfire_scatterblast_level",
				"id": "item_dark_carnival_affix_snapfire_scatterblast_level",
				"abilityName": "电光石火",
				"pickRate": 1.7,
				"sample": 2,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "snapfire_mortimer_kisses_level",
				"id": "item_dark_carnival_affix_snapfire_mortimer_kisses_level",
				"abilityName": "蜥蜴绝吻",
				"pickRate": 0.8,
				"sample": 1,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			},
			{
				"key": "snapfire_firesnap_cookie_level",
				"id": "item_dark_carnival_affix_snapfire_firesnap_cookie_level",
				"abilityName": "龙炎饼干",
				"pickRate": null,
				"sample": null,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_apex",
			"item_dc_ballista",
			"item_dc_vindicators_axe",
			"item_watchers_gaze",
			"item_slippers_of_the_abyss",
			"item_dc_telescope",
			"item_dc_elven_tunic",
			"item_treads_of_ermacor",
			"item_dc_spell_prism",
			"item_dc_paladin_sword",
			"item_dc_timeless_relic",
			"item_dc_khanda"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_eldwurms_heart",
				"item_dark_carnival_relic_moon_glaive",
				"item_dark_carnival_relic_gummy_vitamin",
				"item_dark_carnival_relic_side_gunner",
				"item_dark_carnival_relic_clasureme_cloak",
				"item_dark_carnival_relic_gatling_core",
				"item_dark_carnival_relic_drum_magazine",
				"item_dark_carnival_relic_sawed_off_barrel",
				"item_dark_carnival_relic_training_scope",
				"item_dark_carnival_relic_flak_bombs",
				"item_dark_carnival_relic_jaw_of_the_vile",
				"item_dark_carnival_relic_kazurai_katana",
				"item_dark_carnival_relic_chaotic_sacrifice",
				"item_dark_carnival_relic_tailwind",
				"item_dark_carnival_relic_death_ward",
				"item_dark_carnival_relic_healing_ward"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_lightning_hands",
				"item_dark_carnival_relic_frostbite_skull",
				"item_dark_carnival_relic_old_pebble",
				"item_dark_carnival_relic_bone_guard",
				"item_dark_carnival_relic_mark",
				"item_dark_carnival_relic_wild_raptors",
				"item_dark_carnival_relic_gorgons_gem",
				"item_dark_carnival_relic_overload",
				"item_dark_carnival_relic_healing_hammer",
				"item_dark_carnival_relic_wisp_spirits",
				"item_dark_carnival_relic_unicycle"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_training_scope",
				"pickRate": 30.4,
				"sample": 35,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_drum_magazine",
				"pickRate": 25.2,
				"sample": 29,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_gatling_core",
				"pickRate": 18.3,
				"sample": 21,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_flak_bombs",
				"pickRate": 16.5,
				"sample": 19,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_kazurai_katana",
				"pickRate": 14.8,
				"sample": 17,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_moon_glaive",
				"pickRate": 13,
				"sample": 15,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_eldwurms_heart",
				"pickRate": 10.4,
				"sample": 12,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_side_gunner",
				"pickRate": 10.4,
				"sample": 12,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_jaw_of_the_vile",
				"pickRate": 8.7,
				"sample": 10,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_healing_hammer",
				"pickRate": 7,
				"sample": 8,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_tailwind",
				"pickRate": 7,
				"sample": 8,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_sawed_off_barrel",
				"pickRate": 6.1,
				"sample": 7,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_goblins_greed",
				"pickRate": 5.2,
				"sample": 6,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_clasureme_cloak",
				"pickRate": 4.3,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_lightning_hands",
				"pickRate": 4.3,
				"sample": 5,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_shopkeepers_favor",
				"pickRate": 3.5,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_supernova",
				"pickRate": 3.5,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_gummy_vitamin",
				"pickRate": 2.6,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_mark",
				"pickRate": 2.6,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_old_pebble",
				"pickRate": 2.6,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_bone_guard",
				"pickRate": 1.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_wisp_spirits",
				"pickRate": 1.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 0.9,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_death_ward",
				"pickRate": 0.9,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_overload",
				"pickRate": 0.9,
				"sample": 1,
				"availability": "flex"
			}
		],
		"augments": [
			{
				"key": "sniper_take_aim_attack_range",
				"id": "item_dark_carnival_affix_sniper_take_aim_attack_range",
				"abilityName": "瞄准",
				"pickRate": 61.7,
				"sample": 71,
				"rows": [
					{
						"label": "主动效果攻击距离加成",
						"tiers": [
							"75",
							"100",
							"125",
							"150"
						]
					},
					{
						"label": "被动额外攻击距离",
						"tiers": [
							"30",
							"40",
							"50",
							"60"
						]
					}
				]
			},
			{
				"key": "sniper_headshot_proc_chance",
				"id": "item_dark_carnival_affix_sniper_headshot_proc_chance",
				"abilityName": "爆头",
				"pickRate": 56.5,
				"sample": 65,
				"rows": [
					{
						"label": "触发几率",
						"tiers": [
							"4%",
							"6%",
							"8%",
							"10%"
						]
					}
				]
			},
			{
				"key": "sniper_keen_scope_bonus_damage_for_range",
				"id": "item_dark_carnival_affix_sniper_keen_scope_bonus_damage_for_range",
				"abilityName": "基恩瞄准镜",
				"pickRate": 53.9,
				"sample": 62,
				"rows": [
					{
						"label": "额外伤害",
						"tiers": [
							"0.25%",
							"0.5%",
							"0.75%",
							"1%"
						]
					}
				]
			},
			{
				"key": "sniper_assassinate_damage",
				"id": "item_dark_carnival_affix_sniper_assassinate_damage",
				"abilityName": "暗杀",
				"pickRate": 53,
				"sample": 61,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"175",
							"250",
							"325",
							"400"
						]
					}
				]
			},
			{
				"key": "sniper_headshot_damage_knockback_distance",
				"id": "item_dark_carnival_affix_sniper_headshot_damage_knockback_distance",
				"abilityName": "爆头",
				"pickRate": 53,
				"sample": 61,
				"rows": [
					{
						"label": "额外伤害",
						"tiers": [
							"30",
							"45",
							"60",
							"75"
						]
					},
					{
						"label": "最远击退距离",
						"tiers": [
							"15",
							"20",
							"25",
							"30"
						]
					}
				]
			},
			{
				"key": "sniper_take_aim_duration",
				"id": "item_dark_carnival_affix_sniper_take_aim_duration",
				"abilityName": "瞄准",
				"pickRate": 52.2,
				"sample": 60,
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"1",
							"2",
							"3",
							"4"
						]
					}
				]
			},
			{
				"key": "sniper_assassinate_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_sniper_assassinate_AbilityCooldown_AbilityManaCost",
				"abilityName": "暗杀",
				"pickRate": 44.3,
				"sample": 51,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "sniper_shrapnel_AbilityChargeRestoreTime_AbilityManaCost",
				"id": "item_dark_carnival_affix_sniper_shrapnel_AbilityChargeRestoreTime_AbilityManaCost",
				"abilityName": "榴霰弹",
				"pickRate": 40.9,
				"sample": 47,
				"rows": [
					{
						"label": "AbilityChargeRestoreTime",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "sniper_shrapnel_damage",
				"id": "item_dark_carnival_affix_sniper_shrapnel_damage",
				"abilityName": "榴霰弹",
				"pickRate": 34.8,
				"sample": 40,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"25",
							"45",
							"65",
							"85"
						]
					}
				]
			},
			{
				"key": "sniper_shrapnel_radius",
				"id": "item_dark_carnival_affix_sniper_shrapnel_radius",
				"abilityName": "榴霰弹",
				"pickRate": 25.2,
				"sample": 29,
				"rows": [
					{
						"label": "作用范围",
						"tiers": [
							"65",
							"100",
							"135",
							"170"
						]
					}
				]
			},
			{
				"key": "sniper_concussive_grenade_damage_knockback_distance",
				"id": "item_dark_carnival_affix_sniper_concussive_grenade_damage_knockback_distance",
				"abilityName": "震荡手雷",
				"pickRate": 9.6,
				"sample": 11,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					},
					{
						"label": "击退距离",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "sniper_take_aim_level",
				"id": "item_dark_carnival_affix_sniper_take_aim_level",
				"abilityName": "瞄准",
				"pickRate": 8.7,
				"sample": 10,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "sniper_concussive_grenade_radius_slow_debuff_duration",
				"id": "item_dark_carnival_affix_sniper_concussive_grenade_radius_slow_debuff_duration",
				"abilityName": "震荡手雷",
				"pickRate": 6.1,
				"sample": 7,
				"rows": [
					{
						"label": "作用范围",
						"tiers": [
							"50",
							"75",
							"100",
							"125"
						]
					},
					{
						"label": "移动速度减缓",
						"tiers": [
							"10%",
							"15%",
							"20%",
							"25%"
						]
					},
					{
						"label": "减速持续时间",
						"tiers": [
							"1.25",
							"1.5",
							"1.75",
							"2"
						]
					}
				]
			},
			{
				"key": "sniper_headshot_level",
				"id": "item_dark_carnival_affix_sniper_headshot_level",
				"abilityName": "爆头",
				"pickRate": 6.1,
				"sample": 7,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "sniper_assassinate_level",
				"id": "item_dark_carnival_affix_sniper_assassinate_level",
				"abilityName": "暗杀",
				"pickRate": 3.5,
				"sample": 4,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			},
			{
				"key": "sniper_shrapnel_level",
				"id": "item_dark_carnival_affix_sniper_shrapnel_level",
				"abilityName": "榴霰弹",
				"pickRate": 2.6,
				"sample": 3,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_devils_will",
			"item_dc_apex",
			"item_dc_ballista",
			"item_necronomicon_4",
			"item_dc_vindicators_axe",
			"item_slippers_of_the_abyss",
			"item_dc_telescope",
			"item_wand_of_the_brine",
			"item_dc_elven_tunic",
			"item_treads_of_ermacor",
			"item_dc_spell_prism",
			"item_dc_paladin_sword",
			"item_dc_force_boots",
			"item_dc_timeless_relic",
			"item_dc_khanda"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_eldwurms_heart",
				"item_dark_carnival_relic_gummy_vitamin",
				"item_dark_carnival_relic_side_gunner",
				"item_dark_carnival_relic_clasureme_cloak",
				"item_dark_carnival_relic_gorgons_gem",
				"item_dark_carnival_relic_stormcrafters_armor",
				"item_dark_carnival_relic_chaotic_sacrifice",
				"item_dark_carnival_relic_dancing_dragon",
				"item_dark_carnival_relic_brightest_core",
				"item_dark_carnival_relic_smoldering_soul",
				"item_dark_carnival_relic_splintered_bolt",
				"item_dark_carnival_relic_arcane_bolt",
				"item_dark_carnival_relic_lightning_hands",
				"item_dark_carnival_relic_frostbite_skull",
				"item_dark_carnival_relic_deploy_turrets",
				"item_dark_carnival_relic_overload"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_moon_glaive",
				"item_dark_carnival_relic_gatling_core",
				"item_dark_carnival_relic_mark",
				"item_dark_carnival_relic_healing_hammer",
				"item_dark_carnival_relic_tailwind",
				"item_dark_carnival_relic_kazurai_katana",
				"item_dark_carnival_relic_berserkers_blood",
				"item_dark_carnival_relic_old_pebble",
				"item_dark_carnival_relic_curiosity",
				"item_dark_carnival_relic_wisp_spirits",
				"item_dark_carnival_relic_death_ward",
				"item_dark_carnival_relic_unicycle"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_dancing_dragon",
				"pickRate": 53.1,
				"sample": 43,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_splintered_bolt",
				"pickRate": 27.2,
				"sample": 22,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_brightest_core",
				"pickRate": 11.1,
				"sample": 9,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_smoldering_soul",
				"pickRate": 9.9,
				"sample": 8,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_eldwurms_heart",
				"pickRate": 7.4,
				"sample": 6,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_arcane_bolt",
				"pickRate": 6.2,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_gorgons_gem",
				"pickRate": 4.9,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_lightning_hands",
				"pickRate": 4.9,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_curiosity",
				"pickRate": 3.7,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 2.5,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_clasureme_cloak",
				"pickRate": 2.5,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_deploy_turrets",
				"pickRate": 2.5,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_goblins_greed",
				"pickRate": 2.5,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_moon_glaive",
				"pickRate": 2.5,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_side_gunner",
				"pickRate": 2.5,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_tailwind",
				"pickRate": 2.5,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_chaotic_sacrifice",
				"pickRate": 1.2,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_death_ward",
				"pickRate": 1.2,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_frostbite_skull",
				"pickRate": 1.2,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_healing_hammer",
				"pickRate": 1.2,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_kazurai_katana",
				"pickRate": 1.2,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_overload",
				"pickRate": 1.2,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_stormcrafters_armor",
				"pickRate": 1.2,
				"sample": 1,
				"availability": "primary"
			}
		],
		"augments": [
			{
				"key": "lina_light_strike_array_damage",
				"id": "item_dark_carnival_affix_lina_light_strike_array_damage",
				"abilityName": "光击阵",
				"pickRate": 61.7,
				"sample": 50,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "lina_dragon_slave_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_lina_dragon_slave_AbilityCooldown_AbilityManaCost",
				"abilityName": "龙破斩",
				"pickRate": 51.9,
				"sample": 42,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"7",
							"10",
							"13",
							"16"
						]
					}
				]
			},
			{
				"key": "lina_light_strike_array_aoe_stun_duration",
				"id": "item_dark_carnival_affix_lina_light_strike_array_aoe_stun_duration",
				"abilityName": "光击阵",
				"pickRate": 50.6,
				"sample": 41,
				"rows": [
					{
						"label": "作用范围",
						"tiers": [
							"50",
							"75",
							"100",
							"125"
						]
					},
					{
						"label": "眩晕时间",
						"tiers": [
							"0.4",
							"0.6",
							"0.8",
							"1"
						]
					}
				]
			},
			{
				"key": "lina_fiery_soul_attack_speed_move_speed",
				"id": "item_dark_carnival_affix_lina_fiery_soul_attack_speed_move_speed",
				"abilityName": "炽魂",
				"pickRate": 45.7,
				"sample": 37,
				"rows": [
					{
						"label": "攻击速度提升",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					},
					{
						"label": "移动速度提升",
						"tiers": [
							"0.5%",
							"0.75%",
							"1%",
							"1.25%"
						]
					}
				]
			},
			{
				"key": "lina_fiery_soul_max_stacks",
				"id": "item_dark_carnival_affix_lina_fiery_soul_max_stacks",
				"abilityName": "炽魂",
				"pickRate": 45.7,
				"sample": 37,
				"rows": [
					{
						"label": "最大叠加数",
						"tiers": [
							"1",
							"2",
							"3",
							"4"
						]
					}
				]
			},
			{
				"key": "lina_laguna_blade_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_lina_laguna_blade_AbilityCooldown_AbilityManaCost",
				"abilityName": "神灭斩",
				"pickRate": 44.4,
				"sample": 36,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "lina_laguna_blade_damage",
				"id": "item_dark_carnival_affix_lina_laguna_blade_damage",
				"abilityName": "神灭斩",
				"pickRate": 44.4,
				"sample": 36,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"150",
							"225",
							"300",
							"375"
						]
					}
				]
			},
			{
				"key": "lina_dragon_slave_damage",
				"id": "item_dark_carnival_affix_lina_dragon_slave_damage",
				"abilityName": "龙破斩",
				"pickRate": 42,
				"sample": 34,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"125",
							"190",
							"255",
							"320"
						]
					}
				]
			},
			{
				"key": "lina_slow_burn_burn_damage_pct",
				"id": "item_dark_carnival_affix_lina_slow_burn_burn_damage_pct",
				"abilityName": "慢热",
				"pickRate": 38.3,
				"sample": 31,
				"rows": [
					{
						"label": "燃烧伤害",
						"tiers": [
							"3%",
							"4%",
							"5%",
							"6%"
						]
					}
				]
			},
			{
				"key": "lina_light_strike_array_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_lina_light_strike_array_AbilityCooldown_AbilityManaCost",
				"abilityName": "光击阵",
				"pickRate": 35.8,
				"sample": 29,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "lina_dragon_slave_width",
				"id": "item_dark_carnival_affix_lina_dragon_slave_width",
				"abilityName": "龙破斩",
				"pickRate": 33.3,
				"sample": 27,
				"rows": [
					{
						"label": "宽度",
						"tiers": [
							"40",
							"80",
							"120",
							"160"
						]
					},
					{
						"label": "dragon_slave_width_end",
						"tiers": [
							"40",
							"80",
							"120",
							"160"
						]
					}
				]
			},
			{
				"key": "lina_light_strike_array_level",
				"id": "item_dark_carnival_affix_lina_light_strike_array_level",
				"abilityName": "光击阵",
				"pickRate": 16,
				"sample": 13,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "lina_flame_cloak_spell_amp_magic_resistance",
				"id": "item_dark_carnival_affix_lina_flame_cloak_spell_amp_magic_resistance",
				"abilityName": "腾焰斗篷",
				"pickRate": 13.6,
				"sample": 11,
				"rows": [
					{
						"label": "技能增强",
						"tiers": [
							"3%",
							"5%",
							"7%",
							"9%"
						]
					},
					{
						"label": "魔法抗性",
						"tiers": [
							"6%",
							"8%",
							"10%",
							"12%"
						]
					}
				]
			},
			{
				"key": "lina_dragon_slave_level",
				"id": "item_dark_carnival_affix_lina_dragon_slave_level",
				"abilityName": "龙破斩",
				"pickRate": 9.9,
				"sample": 8,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "lina_laguna_blade_level",
				"id": "item_dark_carnival_affix_lina_laguna_blade_level",
				"abilityName": "神灭斩",
				"pickRate": 7.4,
				"sample": 6,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			},
			{
				"key": "lina_fiery_soul_level",
				"id": "item_dark_carnival_affix_lina_fiery_soul_level",
				"abilityName": "炽魂",
				"pickRate": 6.2,
				"sample": 5,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "lina_flame_cloak_flame_cloak_duration",
				"id": "item_dark_carnival_affix_lina_flame_cloak_flame_cloak_duration",
				"abilityName": "腾焰斗篷",
				"pickRate": 4.9,
				"sample": 4,
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"0",
							"1",
							"2",
							"3"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_apex",
			"item_dc_ballista",
			"item_dc_vindicators_axe",
			"item_watchers_gaze",
			"item_slippers_of_the_abyss",
			"item_dc_elven_tunic",
			"item_treads_of_ermacor",
			"item_dc_spell_prism",
			"item_dc_paladin_sword",
			"item_dc_princes_knife",
			"item_dc_timeless_relic"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_eldwurms_heart",
				"item_dark_carnival_relic_moon_glaive",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_rocket_rig",
				"item_dark_carnival_relic_aviators_radio",
				"item_dark_carnival_relic_napalm_array",
				"item_dark_carnival_relic_wingmans_badge",
				"item_dark_carnival_relic_old_pebble",
				"item_dark_carnival_relic_jaw_of_the_vile",
				"item_dark_carnival_relic_deploy_turrets",
				"item_dark_carnival_relic_lightning_hands",
				"item_dark_carnival_relic_overload",
				"item_dark_carnival_relic_tailwind",
				"item_dark_carnival_relic_arcane_bolt",
				"item_dark_carnival_relic_chaotic_sacrifice",
				"item_dark_carnival_relic_proximity_mine"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_frostbite_skull",
				"item_dark_carnival_relic_gummy_vitamin",
				"item_dark_carnival_relic_caustic_finale",
				"item_dark_carnival_relic_gorgons_gem",
				"item_dark_carnival_relic_kazurai_katana",
				"item_dark_carnival_relic_veil_of_avernus",
				"item_dark_carnival_relic_bone_guard",
				"item_dark_carnival_relic_wild_raptors",
				"item_dark_carnival_relic_gatling_core",
				"item_dark_carnival_relic_curiosity",
				"item_dark_carnival_relic_mark",
				"item_dark_carnival_relic_shukuchi",
				"item_dark_carnival_relic_unicycle",
				"item_dark_carnival_relic_berserkers_blood"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_wingmans_badge",
				"pickRate": 53.8,
				"sample": 35,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_napalm_array",
				"pickRate": 24.6,
				"sample": 16,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 7.7,
				"sample": 5,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_aviators_radio",
				"pickRate": 7.7,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_eldwurms_heart",
				"pickRate": 7.7,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_jaw_of_the_vile",
				"pickRate": 7.7,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_bone_guard",
				"pickRate": 6.2,
				"sample": 4,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_gorgons_gem",
				"pickRate": 4.6,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_mark",
				"pickRate": 4.6,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_moon_glaive",
				"pickRate": 4.6,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_curiosity",
				"pickRate": 3.1,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_deploy_turrets",
				"pickRate": 3.1,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_frostbite_skull",
				"pickRate": 3.1,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_gatling_core",
				"pickRate": 3.1,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_goblins_greed",
				"pickRate": 3.1,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_old_pebble",
				"pickRate": 3.1,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_berserkers_blood",
				"pickRate": 1.5,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_caustic_finale",
				"pickRate": 1.5,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_chaotic_sacrifice",
				"pickRate": 1.5,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_gummy_vitamin",
				"pickRate": 1.5,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_lightning_hands",
				"pickRate": 1.5,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_overload",
				"pickRate": 1.5,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_rocket_rig",
				"pickRate": 1.5,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_shopkeepers_favor",
				"pickRate": 1.5,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_strygwyrs_tooth",
				"pickRate": 1.5,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_supernova",
				"pickRate": 1.5,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_tailwind",
				"pickRate": 1.5,
				"sample": 1,
				"availability": "primary"
			}
		],
		"augments": [
			{
				"key": "gyrocopter_call_down_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_gyrocopter_call_down_AbilityCooldown_AbilityManaCost",
				"abilityName": "召唤飞弹",
				"pickRate": 60,
				"sample": 39,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "gyrocopter_call_down_total_strikes",
				"id": "item_dark_carnival_affix_gyrocopter_call_down_total_strikes",
				"abilityName": "召唤飞弹",
				"pickRate": 60,
				"sample": 39,
				"rows": [
					{
						"label": "打击次数",
						"tiers": [
							"1",
							"2",
							"3",
							"4"
						]
					},
					{
						"label": "导弹伤害",
						"tiers": [
							"200",
							"275",
							"350",
							"425"
						]
					}
				]
			},
			{
				"key": "gyrocopter_rocket_barrage_rockets_per_second",
				"id": "item_dark_carnival_affix_gyrocopter_rocket_barrage_rockets_per_second",
				"abilityName": "火箭弹幕",
				"pickRate": 58.5,
				"sample": 38,
				"rows": [
					{
						"label": "每秒发射导弹数",
						"tiers": [
							"4",
							"5",
							"6",
							"7"
						]
					}
				]
			},
			{
				"key": "gyrocopter_rocket_barrage_radius",
				"id": "item_dark_carnival_affix_gyrocopter_rocket_barrage_radius",
				"abilityName": "火箭弹幕",
				"pickRate": 53.8,
				"sample": 35,
				"rows": [
					{
						"label": "范围",
						"tiers": [
							"75",
							"100",
							"125",
							"150"
						]
					}
				]
			},
			{
				"key": "gyrocopter_flak_cannon_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_gyrocopter_flak_cannon_AbilityCooldown_AbilityManaCost",
				"abilityName": "高射火炮",
				"pickRate": 44.6,
				"sample": 29,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "gyrocopter_flak_cannon_additional_targets",
				"id": "item_dark_carnival_affix_gyrocopter_flak_cannon_additional_targets",
				"abilityName": "高射火炮",
				"pickRate": 43.1,
				"sample": 28,
				"rows": [
					{
						"label": "额外目标数量",
						"tiers": [
							"2",
							"3",
							"4",
							"5"
						]
					}
				]
			},
			{
				"key": "gyrocopter_flak_cannon_max_attacks",
				"id": "item_dark_carnival_affix_gyrocopter_flak_cannon_max_attacks",
				"abilityName": "高射火炮",
				"pickRate": 41.5,
				"sample": 27,
				"rows": [
					{
						"label": "最多攻击次数",
						"tiers": [
							"1",
							"2",
							"3",
							"4"
						]
					}
				]
			},
			{
				"key": "gyrocopter_afterburner_bonus_movement_speed",
				"id": "item_dark_carnival_affix_gyrocopter_afterburner_bonus_movement_speed",
				"abilityName": "加力燃烧器",
				"pickRate": 38.5,
				"sample": 25,
				"rows": [
					{
						"label": "移动速度（英雄）",
						"tiers": [
							"1",
							"2",
							"3",
							"4"
						]
					},
					{
						"label": "移动速度（非英雄）",
						"tiers": [
							"0.5",
							"1",
							"1.5",
							"2"
						]
					}
				]
			},
			{
				"key": "gyrocopter_rocket_barrage_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_gyrocopter_rocket_barrage_AbilityCooldown_AbilityManaCost",
				"abilityName": "火箭弹幕",
				"pickRate": 36.9,
				"sample": 24,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "gyrocopter_homing_missile_AbilityChargeRestoreTime_AbilityManaCost",
				"id": "item_dark_carnival_affix_gyrocopter_homing_missile_AbilityChargeRestoreTime_AbilityManaCost",
				"abilityName": "追踪导弹",
				"pickRate": 33.8,
				"sample": 22,
				"rows": [
					{
						"label": "AbilityChargeRestoreTime",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "gyrocopter_call_down_radius_slow",
				"id": "item_dark_carnival_affix_gyrocopter_call_down_radius_slow",
				"abilityName": "召唤飞弹",
				"pickRate": 32.3,
				"sample": 21,
				"rows": [
					{
						"label": "作用范围",
						"tiers": [
							"50",
							"75",
							"100",
							"125"
						]
					},
					{
						"label": "导弹减速",
						"tiers": [
							"15%",
							"20%",
							"25%",
							"30%"
						]
					}
				]
			},
			{
				"key": "gyrocopter_homing_missile_damage",
				"id": "item_dark_carnival_affix_gyrocopter_homing_missile_damage",
				"abilityName": "追踪导弹",
				"pickRate": 32.3,
				"sample": 21,
				"rows": [
					{
						"label": "伤害",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "gyrocopter_homing_missile_damage_amplification",
				"id": "item_dark_carnival_affix_gyrocopter_homing_missile_damage_amplification",
				"abilityName": "追踪导弹",
				"pickRate": 32.3,
				"sample": 21,
				"rows": [
					{
						"label": "伤害加深",
						"tiers": [
							"3%",
							"4%",
							"5%",
							"6%"
						]
					},
					{
						"label": "伤害加深持续时间",
						"tiers": [
							"1.5",
							"2",
							"2.5",
							"3"
						]
					}
				]
			},
			{
				"key": "gyrocopter_rocket_barrage_level",
				"id": "item_dark_carnival_affix_gyrocopter_rocket_barrage_level",
				"abilityName": "火箭弹幕",
				"pickRate": 27.7,
				"sample": 18,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "gyrocopter_flak_cannon_level",
				"id": "item_dark_carnival_affix_gyrocopter_flak_cannon_level",
				"abilityName": "高射火炮",
				"pickRate": 13.8,
				"sample": 9,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "gyrocopter_side_gunner_spawn_ability_dc_sidegunner_fire_rate",
				"id": "item_dark_carnival_affix_gyrocopter_side_gunner_spawn_ability_dc_sidegunner_fire_rate",
				"abilityName": "侧翼机枪",
				"pickRate": 10.8,
				"sample": 7,
				"rows": [
					{
						"label": "攻击间隔",
						"tiers": [
							"0",
							"10",
							"15",
							"20"
						]
					}
				]
			},
			{
				"key": "gyrocopter_homing_missile_level",
				"id": "item_dark_carnival_affix_gyrocopter_homing_missile_level",
				"abilityName": "追踪导弹",
				"pickRate": 7.7,
				"sample": 5,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "gyrocopter_side_gunner_spawn_ability_dc_num_sidegunners",
				"id": "item_dark_carnival_affix_gyrocopter_side_gunner_spawn_ability_dc_num_sidegunners",
				"abilityName": "侧翼机枪",
				"pickRate": 4.6,
				"sample": 3,
				"rows": [
					{
						"label": "侧翼机枪数量",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			},
			{
				"key": "gyrocopter_call_down_level",
				"id": "item_dark_carnival_affix_gyrocopter_call_down_level",
				"abilityName": "召唤飞弹",
				"pickRate": 3.1,
				"sample": 2,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_devils_will",
			"item_dc_apex",
			"item_dc_trident",
			"item_dc_ballista",
			"item_necronomicon_4",
			"item_dc_telescope",
			"item_treads_of_ermacor",
			"item_dc_spell_prism",
			"item_dc_paladin_sword",
			"item_dc_force_boots",
			"item_dc_timeless_relic"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_clasureme_cloak",
				"item_dark_carnival_relic_gorgons_gem",
				"item_dark_carnival_relic_stormcrafters_armor",
				"item_dark_carnival_relic_chaotic_sacrifice",
				"item_dark_carnival_relic_overload",
				"item_dark_carnival_relic_frostbite_skull",
				"item_dark_carnival_relic_arcane_bolt",
				"item_dark_carnival_relic_curiosity",
				"item_dark_carnival_relic_frostbound_compass",
				"item_dark_carnival_relic_resounding_gong",
				"item_dark_carnival_relic_emberfall_gauntlets",
				"item_dark_carnival_relic_meteoric_lodestone",
				"item_dark_carnival_relic_solar_mirror",
				"item_dark_carnival_relic_fatal_bonds",
				"item_dark_carnival_relic_lightning_hands"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_unicycle",
				"item_dark_carnival_relic_wild_raptors",
				"item_dark_carnival_relic_veil_of_avernus",
				"item_dark_carnival_relic_proximity_mine",
				"item_dark_carnival_relic_nishai_totem",
				"item_dark_carnival_relic_bone_guard",
				"item_dark_carnival_relic_runic_infusion",
				"item_dark_carnival_relic_shukuchi",
				"item_dark_carnival_relic_side_gunner",
				"item_dark_carnival_relic_holy_persuasion",
				"item_dark_carnival_relic_sun_beam",
				"item_dark_carnival_relic_healing_ward"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_emberfall_gauntlets",
				"pickRate": 29.7,
				"sample": 11,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_frostbound_compass",
				"pickRate": 21.6,
				"sample": 8,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_resounding_gong",
				"pickRate": 18.9,
				"sample": 7,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_solar_mirror",
				"pickRate": 18.9,
				"sample": 7,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_arcane_bolt",
				"pickRate": 16.2,
				"sample": 6,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_lightning_hands",
				"pickRate": 16.2,
				"sample": 6,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_meteoric_lodestone",
				"pickRate": 16.2,
				"sample": 6,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_fatal_bonds",
				"pickRate": 13.5,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 8.1,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_frostbite_skull",
				"pickRate": 8.1,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_gorgons_gem",
				"pickRate": 8.1,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_side_gunner",
				"pickRate": 8.1,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_holy_persuasion",
				"pickRate": 5.4,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_overload",
				"pickRate": 5.4,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_proximity_mine",
				"pickRate": 5.4,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_shopkeepers_favor",
				"pickRate": 5.4,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_shukuchi",
				"pickRate": 5.4,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_curiosity",
				"pickRate": 2.7,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_nishai_totem",
				"pickRate": 2.7,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_stormcrafters_armor",
				"pickRate": 2.7,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_strygwyrs_tooth",
				"pickRate": 2.7,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_sun_beam",
				"pickRate": 2.7,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_supernova",
				"pickRate": 2.7,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_veil_of_avernus",
				"pickRate": 2.7,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_wild_raptors",
				"pickRate": 2.7,
				"sample": 1,
				"availability": "flex"
			}
		],
		"augments": [
			{
				"key": "invoker_chaos_meteor_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_invoker_chaos_meteor_AbilityCooldown_AbilityManaCost",
				"abilityName": "混沌陨石",
				"pickRate": 40.5,
				"sample": 15,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					}
				]
			},
			{
				"key": "invoker_exort_level",
				"id": "item_dark_carnival_affix_invoker_exort_level",
				"abilityName": "火",
				"pickRate": 40.5,
				"sample": 15,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "invoker_chaos_meteor_burn_dps_travel_distance",
				"id": "item_dark_carnival_affix_invoker_chaos_meteor_burn_dps_travel_distance",
				"abilityName": "混沌陨石",
				"pickRate": 37.8,
				"sample": 14,
				"rows": [
					{
						"label": "撞击伤害（火）",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					},
					{
						"label": "每秒烧灼伤害（火）",
						"tiers": [
							"8",
							"16",
							"32",
							"40"
						]
					},
					{
						"label": "滚动距离（雷）",
						"tiers": [
							"90",
							"170",
							"250",
							"330"
						]
					}
				]
			},
			{
				"key": "invoker_quas_level",
				"id": "item_dark_carnival_affix_invoker_quas_level",
				"abilityName": "冰",
				"pickRate": 37.8,
				"sample": 14,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "invoker_sun_strike_dc_area_of_effect_damage",
				"id": "item_dark_carnival_affix_invoker_sun_strike_dc_area_of_effect_damage",
				"abilityName": "阳炎冲击",
				"pickRate": 35.1,
				"sample": 13,
				"rows": [
					{
						"label": "范围",
						"tiers": [
							"20",
							"40",
							"60",
							"80"
						]
					},
					{
						"label": "伤害（火）",
						"tiers": [
							"45",
							"85",
							"125",
							"165"
						]
					}
				]
			},
			{
				"key": "invoker_alacrity_bonus_attack_speed_duration",
				"id": "item_dark_carnival_affix_invoker_alacrity_bonus_attack_speed_duration",
				"abilityName": "灵动迅捷",
				"pickRate": 32.4,
				"sample": 12,
				"rows": [
					{
						"label": "攻击速度提升（雷）",
						"tiers": [
							"16",
							"24",
							"32",
							"40"
						]
					},
					{
						"label": "攻击力提升（火）",
						"tiers": [
							"16",
							"24",
							"32",
							"40"
						]
					},
					{
						"label": "持续时间",
						"tiers": [
							"1",
							"2",
							"3",
							"4"
						]
					}
				]
			},
			{
				"key": "invoker_ghost_walk_self_slow_health_regen",
				"id": "item_dark_carnival_affix_invoker_ghost_walk_self_slow_health_regen",
				"abilityName": "幽灵漫步",
				"pickRate": 32.4,
				"sample": 12,
				"rows": [
					{
						"label": "自身速度变化（雷）",
						"tiers": [
							"5%",
							"10%",
							"15%",
							"20%"
						]
					},
					{
						"label": "生命恢复（冰）",
						"tiers": [
							"5",
							"8",
							"11",
							"14"
						]
					}
				]
			},
			{
				"key": "invoker_sun_strike_dc_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_invoker_sun_strike_dc_AbilityCooldown_AbilityManaCost",
				"abilityName": "阳炎冲击",
				"pickRate": 32.4,
				"sample": 12,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					}
				]
			},
			{
				"key": "invoker_wex_level",
				"id": "item_dark_carnival_affix_invoker_wex_level",
				"abilityName": "雷",
				"pickRate": 32.4,
				"sample": 12,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "invoker_forge_spirit_spirit_damage_spirit_hp",
				"id": "item_dark_carnival_affix_invoker_forge_spirit_spirit_damage_spirit_hp",
				"abilityName": "熔炉精灵",
				"pickRate": 29.7,
				"sample": 11,
				"rows": [
					{
						"label": "攻击力（火）",
						"tiers": [
							"16",
							"24",
							"32",
							"40"
						]
					},
					{
						"label": "生命值（冰）",
						"tiers": [
							"200",
							"300",
							"400",
							"500"
						]
					}
				]
			},
			{
				"key": "invoker_ice_wall_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_invoker_ice_wall_AbilityCooldown_AbilityManaCost",
				"abilityName": "寒冰之墙",
				"pickRate": 27,
				"sample": 10,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					}
				]
			},
			{
				"key": "invoker_tornado_dc_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_invoker_tornado_dc_AbilityCooldown_AbilityManaCost",
				"abilityName": "飓风",
				"pickRate": 27,
				"sample": 10,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					}
				]
			},
			{
				"key": "invoker_tornado_dc_base_damage_travel_distance",
				"id": "item_dark_carnival_affix_invoker_tornado_dc_base_damage_travel_distance",
				"abilityName": "飓风",
				"pickRate": 27,
				"sample": 10,
				"rows": [
					{
						"label": "基础伤害",
						"tiers": [
							"125",
							"190",
							"255",
							"320"
						]
					},
					{
						"label": "行进距离（雷）",
						"tiers": [
							"170",
							"320",
							"470",
							"620"
						]
					}
				]
			},
			{
				"key": "invoker_alacrity_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_invoker_alacrity_AbilityCooldown_AbilityManaCost",
				"abilityName": "灵动迅捷",
				"pickRate": 24.3,
				"sample": 9,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					}
				]
			},
			{
				"key": "invoker_cold_snap_dc_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_invoker_cold_snap_dc_AbilityCooldown_AbilityManaCost",
				"abilityName": "急速冷却",
				"pickRate": 24.3,
				"sample": 9,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					}
				]
			},
			{
				"key": "invoker_cold_snap_dc_freeze_damage_duration",
				"id": "item_dark_carnival_affix_invoker_cold_snap_dc_freeze_damage_duration",
				"abilityName": "急速冷却",
				"pickRate": 24.3,
				"sample": 9,
				"rows": [
					{
						"label": "冷却伤害（冰）",
						"tiers": [
							"10",
							"20",
							"30",
							"40"
						]
					},
					{
						"label": "急速冷却持续时间（冰）",
						"tiers": [
							"0.5",
							"1",
							"1.5",
							"2"
						]
					}
				]
			},
			{
				"key": "invoker_emp_dc_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_invoker_emp_dc_AbilityCooldown_AbilityManaCost",
				"abilityName": "电磁脉冲",
				"pickRate": 24.3,
				"sample": 9,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					}
				]
			},
			{
				"key": "invoker_emp_dc_mana_restore_damage",
				"id": "item_dark_carnival_affix_invoker_emp_dc_mana_restore_damage",
				"abilityName": "电磁脉冲",
				"pickRate": 24.3,
				"sample": 9,
				"rows": [
					{
						"label": "每个击中单位恢复魔法",
						"tiers": [
							"2",
							"3",
							"4",
							"5"
						]
					},
					{
						"label": "每个击中队长恢复魔法",
						"tiers": [
							"20",
							"30",
							"40",
							"50"
						]
					},
					{
						"label": "伤害（雷）",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "invoker_ice_wall_damage_per_second_duration",
				"id": "item_dark_carnival_affix_invoker_ice_wall_damage_per_second_duration",
				"abilityName": "寒冰之墙",
				"pickRate": 24.3,
				"sample": 9,
				"rows": [
					{
						"label": "每秒伤害（火）",
						"tiers": [
							"20",
							"30",
							"40",
							"50"
						]
					},
					{
						"label": "持续时间（冰）",
						"tiers": [
							"3.5",
							"4",
							"4.5",
							"5"
						]
					}
				]
			},
			{
				"key": "invoker_deafening_blast_damage_knockback_duration",
				"id": "item_dark_carnival_affix_invoker_deafening_blast_damage_knockback_duration",
				"abilityName": "超震声波",
				"pickRate": 21.6,
				"sample": 8,
				"rows": [
					{
						"label": "伤害（火）",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					},
					{
						"label": "击退持续时间（冰）",
						"tiers": [
							"0.4",
							"0.6",
							"0.8",
							"1"
						]
					}
				]
			},
			{
				"key": "invoker_ghost_walk_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_invoker_ghost_walk_AbilityCooldown_AbilityManaCost",
				"abilityName": "幽灵漫步",
				"pickRate": 21.6,
				"sample": 8,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"10",
							"15",
							"20",
							"25"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					}
				]
			},
			{
				"key": "invoker_forge_spirit_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_invoker_forge_spirit_AbilityCooldown_AbilityManaCost",
				"abilityName": "熔炉精灵",
				"pickRate": 16.2,
				"sample": 6,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					}
				]
			},
			{
				"key": "invoker_deafening_blast_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_invoker_deafening_blast_AbilityCooldown_AbilityManaCost",
				"abilityName": "超震声波",
				"pickRate": 13.5,
				"sample": 5,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					}
				]
			},
			{
				"key": "invoker_emp_dc_area_of_effect",
				"id": "item_dark_carnival_affix_invoker_emp_dc_area_of_effect",
				"abilityName": "电磁脉冲",
				"pickRate": 8.1,
				"sample": 3,
				"rows": [
					{
						"label": "范围",
						"tiers": [
							"100",
							"125",
							"150",
							"175"
						]
					}
				]
			},
			{
				"key": "invoker_forge_spirit_spirit_count",
				"id": "item_dark_carnival_affix_invoker_forge_spirit_spirit_count",
				"abilityName": "熔炉精灵",
				"pickRate": null,
				"sample": null,
				"rows": [
					{
						"label": "精灵数量（冰）",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					},
					{
						"label": "精灵数量（火）",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			}
		]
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
		},
		"antiques": [
			"item_dc_vermillion_robe",
			"item_dc_arcanists_armor",
			"item_dc_apex",
			"item_dc_trident",
			"item_dc_vindicators_axe",
			"item_dc_trickster_cloak",
			"item_slippers_of_the_abyss",
			"item_dc_giants_ring",
			"item_dc_elven_tunic",
			"item_dc_spell_prism",
			"item_dc_havoc_hammer",
			"item_dc_paladin_sword",
			"item_dc_princes_knife",
			"item_dc_timeless_relic",
			"item_dc_minotaur_horn"
		],
		"souvenirPool": {
			"primary": [
				"item_dark_carnival_relic_oyo_malt_draught",
				"item_dark_carnival_relic_clasureme_cloak",
				"item_dark_carnival_relic_wild_raptors",
				"item_dark_carnival_relic_tailwind",
				"item_dark_carnival_relic_veil_of_avernus",
				"item_dark_carnival_relic_old_pebble",
				"item_dark_carnival_relic_frenzied_whistle",
				"item_dark_carnival_relic_imperators_regalia",
				"item_dark_carnival_relic_heavy_dice",
				"item_dark_carnival_relic_planeshifting_gauntlets",
				"item_dark_carnival_relic_counter_helix",
				"item_dark_carnival_relic_bristleback",
				"item_dark_carnival_relic_proximity_mine",
				"item_dark_carnival_relic_trample_hooves",
				"item_dark_carnival_relic_jaw_of_the_vile",
				"item_dark_carnival_relic_caustic_finale"
			],
			"flex": [
				"item_dark_carnival_relic_shopkeepers_favor",
				"item_dark_carnival_relic_goblins_greed",
				"item_dark_carnival_relic_strygwyrs_tooth",
				"item_dark_carnival_relic_aggrons_lucky_tibia",
				"item_dark_carnival_relic_supernova",
				"item_dark_carnival_relic_spectral_prowlers",
				"item_dark_carnival_relic_mark",
				"item_dark_carnival_relic_tag_team",
				"item_dark_carnival_relic_kraken_shell",
				"item_dark_carnival_relic_wisp_spirits",
				"item_dark_carnival_relic_death_ward",
				"item_dark_carnival_relic_sun_beam",
				"item_dark_carnival_relic_runic_infusion",
				"item_dark_carnival_relic_unicycle",
				"item_dark_carnival_relic_admirals_cutlass"
			]
		},
		"souvenirs": [
			{
				"key": "item_dark_carnival_relic_imperators_regalia",
				"pickRate": 53.8,
				"sample": 14,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_frenzied_whistle",
				"pickRate": 34.6,
				"sample": 9,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_spectral_prowlers",
				"pickRate": 19.2,
				"sample": 5,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_trample_hooves",
				"pickRate": 19.2,
				"sample": 5,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_heavy_dice",
				"pickRate": 15.4,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_planeshifting_gauntlets",
				"pickRate": 15.4,
				"sample": 4,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_clasureme_cloak",
				"pickRate": 11.5,
				"sample": 3,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_death_ward",
				"pickRate": 11.5,
				"sample": 3,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_aggrons_lucky_tibia",
				"pickRate": 7.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_caustic_finale",
				"pickRate": 7.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_old_pebble",
				"pickRate": 7.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_proximity_mine",
				"pickRate": 7.7,
				"sample": 2,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_tag_team",
				"pickRate": 7.7,
				"sample": 2,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_bristleback",
				"pickRate": 3.8,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_oyo_malt_draught",
				"pickRate": 3.8,
				"sample": 1,
				"availability": "primary"
			},
			{
				"key": "item_dark_carnival_relic_runic_infusion",
				"pickRate": 3.8,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_shopkeepers_favor",
				"pickRate": 3.8,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_strygwyrs_tooth",
				"pickRate": 3.8,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_supernova",
				"pickRate": 3.8,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_unicycle",
				"pickRate": 3.8,
				"sample": 1,
				"availability": "flex"
			},
			{
				"key": "item_dark_carnival_relic_veil_of_avernus",
				"pickRate": 3.8,
				"sample": 1,
				"availability": "primary"
			}
		],
		"augments": [
			{
				"key": "spirit_breaker_charge_of_darkness_movement_speed",
				"id": "item_dark_carnival_affix_spirit_breaker_charge_of_darkness_movement_speed",
				"abilityName": "暗影冲刺",
				"pickRate": 76.9,
				"sample": 20,
				"rows": [
					{
						"label": "冲刺移速加成",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "spirit_breaker_charge_of_darkness_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_spirit_breaker_charge_of_darkness_AbilityCooldown_AbilityManaCost",
				"abilityName": "暗影冲刺",
				"pickRate": 69.2,
				"sample": 18,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "spirit_breaker_bulldoze_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_spirit_breaker_bulldoze_AbilityCooldown_AbilityManaCost",
				"abilityName": "威吓",
				"pickRate": 61.5,
				"sample": 16,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "spirit_breaker_greater_bash_damage",
				"id": "item_dark_carnival_affix_spirit_breaker_greater_bash_damage",
				"abilityName": "巨力重击",
				"pickRate": 57.7,
				"sample": 15,
				"rows": [
					{
						"label": "移动速度转为伤害",
						"tiers": [
							"6%",
							"9%",
							"12%",
							"15%"
						]
					}
				]
			},
			{
				"key": "spirit_breaker_bull_rush_movespeed_percent",
				"id": "item_dark_carnival_affix_spirit_breaker_bull_rush_movespeed_percent",
				"abilityName": "神行太保",
				"pickRate": 53.8,
				"sample": 14,
				"rows": [
					{
						"label": "英雄移动速度",
						"tiers": [
							"2%",
							"3%",
							"4%",
							"5%"
						]
					},
					{
						"label": "非英雄移动速度",
						"tiers": [
							"1%",
							"1.5%",
							"2%",
							"2.5%"
						]
					}
				]
			},
			{
				"key": "spirit_breaker_bulldoze_duration",
				"id": "item_dark_carnival_affix_spirit_breaker_bulldoze_duration",
				"abilityName": "威吓",
				"pickRate": 50,
				"sample": 13,
				"rows": [
					{
						"label": "持续时间",
						"tiers": [
							"2",
							"2.5",
							"3",
							"3.5"
						]
					}
				]
			},
			{
				"key": "spirit_breaker_bulldoze_movement_speed",
				"id": "item_dark_carnival_affix_spirit_breaker_bulldoze_movement_speed",
				"abilityName": "威吓",
				"pickRate": 38.5,
				"sample": 10,
				"rows": [
					{
						"label": "移动速度提升",
						"tiers": [
							"6%",
							"8%",
							"10%",
							"12%"
						]
					}
				]
			},
			{
				"key": "spirit_breaker_greater_bash_chance_pct",
				"id": "item_dark_carnival_affix_spirit_breaker_greater_bash_chance_pct",
				"abilityName": "巨力重击",
				"pickRate": 38.5,
				"sample": 10,
				"rows": [
					{
						"label": "重击概率",
						"tiers": [
							"2%",
							"3%",
							"4%",
							"5%"
						]
					}
				]
			},
			{
				"key": "spirit_breaker_nether_strike_AbilityCooldown_AbilityManaCost",
				"id": "item_dark_carnival_affix_spirit_breaker_nether_strike_AbilityCooldown_AbilityManaCost",
				"abilityName": "幽冥一击",
				"pickRate": 38.5,
				"sample": 10,
				"rows": [
					{
						"label": "冷却时间降低",
						"tiers": [
							"8",
							"12",
							"16",
							"20"
						]
					},
					{
						"label": "魔法消耗降低",
						"tiers": [
							"4",
							"6",
							"8",
							"10"
						]
					}
				]
			},
			{
				"key": "spirit_breaker_nether_strike_AbilityCastRange",
				"id": "item_dark_carnival_affix_spirit_breaker_nether_strike_AbilityCastRange",
				"abilityName": "幽冥一击",
				"pickRate": 34.6,
				"sample": 9,
				"rows": [
					{
						"label": "施法距离",
						"tiers": [
							"100",
							"150",
							"200",
							"250"
						]
					}
				]
			},
			{
				"key": "spirit_breaker_nether_strike_damage",
				"id": "item_dark_carnival_affix_spirit_breaker_nether_strike_damage",
				"abilityName": "幽冥一击",
				"pickRate": 34.6,
				"sample": 9,
				"rows": [
					{
						"label": "额外伤害",
						"tiers": [
							"150",
							"200",
							"250",
							"300"
						]
					}
				]
			},
			{
				"key": "spirit_breaker_greater_bash_debuff_immune_bonus_damage_pct",
				"id": "item_dark_carnival_affix_spirit_breaker_greater_bash_debuff_immune_bonus_damage_pct",
				"abilityName": "巨力重击",
				"pickRate": 30.8,
				"sample": 8,
				"rows": [
					{
						"label": "对减益免疫的额外伤害",
						"tiers": [
							"10%",
							"15%",
							"20%",
							"25%"
						]
					}
				]
			},
			{
				"key": "spirit_breaker_charge_of_darkness_level",
				"id": "item_dark_carnival_affix_spirit_breaker_charge_of_darkness_level",
				"abilityName": "暗影冲刺",
				"pickRate": 26.9,
				"sample": 7,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "spirit_breaker_bulldoze_damage_barrier",
				"id": "item_dark_carnival_affix_spirit_breaker_bulldoze_damage_barrier",
				"abilityName": "威吓",
				"pickRate": 19.2,
				"sample": 5,
				"rows": [
					{
						"label": "全伤害护盾",
						"tiers": [
							"50",
							"75",
							"100",
							"125"
						]
					}
				]
			},
			{
				"key": "spirit_breaker_bulldoze_level",
				"id": "item_dark_carnival_affix_spirit_breaker_bulldoze_level",
				"abilityName": "威吓",
				"pickRate": 11.5,
				"sample": 3,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "spirit_breaker_greater_bash_level",
				"id": "item_dark_carnival_affix_spirit_breaker_greater_bash_level",
				"abilityName": "巨力重击",
				"pickRate": 3.8,
				"sample": 1,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"1",
							"2"
						]
					}
				]
			},
			{
				"key": "spirit_breaker_nether_strike_level",
				"id": "item_dark_carnival_affix_spirit_breaker_nether_strike_level",
				"abilityName": "幽冥一击",
				"pickRate": null,
				"sample": null,
				"rows": [
					{
						"label": "额外技能等级",
						"tiers": [
							"0",
							"0",
							"0",
							"1"
						]
					}
				]
			}
		]
	}
];
