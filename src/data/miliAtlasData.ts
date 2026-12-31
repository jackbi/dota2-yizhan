/**
 * 迷乱奇境详细图鉴快照（生成文件，勿手改）。
 *
 * 运行 `node --experimental-strip-types scripts/buildMiliAtlasData.ts` 重建。
 *
 * 来源：https://miluantujian.com/ 公开游戏资料，图鉴日期 2026-12-30，客户端版本 7052。
 * 页面对数值、效果与机制只做站内重组展示，具体以游戏内为准；
 * 关卡首领技能说明为本站基于结构化数值重新整理，不搬运来源页面的叙述文案。
 */
export type MiliEquipmentKind = 'antique' | 'shop' | 'component';

export type MiliEquipmentValue = {
	label: string;
	value: string;
};

export type MiliEquipmentRecipe = {
	cost: number;
	components: string[][];
};

export type MiliEquipment = {
	key: string;
	name: string;
	nameEn: string;
	img: string;
	kind: MiliEquipmentKind;
	cost: number;
	totalCost: number;
	slots: number;
	dc: boolean;
	npcReward: boolean;
	effect: string;
	values: MiliEquipmentValue[];
	notes: string[];
	recipe: MiliEquipmentRecipe | null;
	buildsInto: string[];
	heroes: string[];
};

export type MiliHeroSkill = {
	id: string;
	name: string;
	desc: string;
	cooldown: string | null;
	manacost: string | null;
	values: MiliEquipmentValue[];
};

export type MiliUnlockGroup = 'initial' | 'cogs' | 'story' | 'new';

export type MiliHeroHandbook = {
	npc: string;
	name: string;
	attrName: string;
	unlock: { cost: number; requires: string[] } | null;
	unlockGroup: MiliUnlockGroup;
	abilities: MiliHeroSkill[];
};

export type MiliStageEncounter = {
	lane: string | null;
	name: string;
	sec: number | null;
};

export type MiliStageRound = {
	n: number;
	name: string;
	kind: string;
	gold: number;
	shopMax: number | null;
	reroll: number | null;
	after: string[];
	encounters: MiliStageEncounter[];
	bosses: Array<{ name: string; lane: string }>;
	chicken: number | null;
};

export type MiliBossAbility = {
	name: string;
	cd: string | null;
	type: string | null;
	note: string;
	scale: string[];
};

export type MiliBoss = {
	key: string;
	name: string;
	act: string;
	lane: string;
	title: string;
	hp: number;
	armor: number;
	mr: number;
	ms: number;
	range: number;
	melee: boolean;
	dmg: [number, number] | null;
	minAsc: number | null;
	abilities: MiliBossAbility[];
};

export type MiliMonster = {
	key: string;
	name: string;
	hp: number;
	armor: number;
	mr: number;
	ms: number;
	range: number;
	melee: boolean;
	dmg: [number, number] | null;
	appears: string[];
};

export type MiliNpc = {
	id: string;
	name: string;
	where: {
		type: string;
		rounds?: number[];
		chance?: number;
		minAsc?: number;
		pick?: number;
		back?: number;
		hid?: number;
	};
	line: string;
	options: Array<{ name: string; desc: string }>;
};

export type MiliCogsNode = {
	id: string;
	title: string;
	desc: string;
	cost: number;
	value: string | number | null;
};

export type MiliCogsRoute = {
	key: string;
	name: string;
	totalCost: number;
	nodes: MiliCogsNode[];
};

export type MiliTip = {
	kind: '秘闻' | '奇技';
	highlight: string;
	title: string;
	body: string;
};

export const MILI_ATLAS_META = {
	"source": "https://miluantujian.com/",
	"built": "2026-12-30",
	"gameVersion": "7052",
	"note": "公开游戏资料整理快照；装备/关卡/齿轮/技巧为静态事实，具体数值以游戏内为准。",
	"equipmentCount": 183,
	"antiqueCount": 26,
	"shopCount": 38,
	"componentCount": 119,
	"bossCount": 9,
	"monsterCount": 33,
	"npcCount": 16,
	"roundCount": 15,
	"skillCount": 153,
	"cogRouteCount": 8,
	"cogNodeCount": 64,
	"tipCount": 30
} as const;

export const MILI_EQUIPMENT: readonly MiliEquipment[] = [
	{
		"key": "dc_vermillion_robe",
		"name": "朱红长袍",
		"nameEn": "Vermillion Robe",
		"kind": "antique",
		"cost": 9425,
		"totalCost": 9425,
		"slots": 6,
		"dc": true,
		"npcReward": false,
		"effect": "主动：三昧真火\n7秒内，使附近友方英雄和建筑每次受到攻击时拥有100%几率格挡相当于70 + 2%佩戴者最大生命值的伤害。长袍还会爆出火焰，对附近敌人造成200 + 10%佩戴者最大生命值的魔法伤害。作用范围：1200\n\n被动：辉耀烧灼\n烧灼附近敌人，每秒造成75点魔法伤害。幻象每秒造成35点魔法伤害。作用范围：650\n\n被动：伤害格挡\n每次受到攻击（近战/远程英雄）都有60%几率格挡75/50点伤害。\n\n被动：玄冥光环\n使友方玩家单位获得2点护甲。作用范围：1200",
		"values": [
			{
				"label": "生命值",
				"value": "+300"
			},
			{
				"label": "生命恢复",
				"value": "+10"
			},
			{
				"label": "护甲",
				"value": "+6"
			},
			{
				"label": "攻击力",
				"value": "+60"
			},
			{
				"label": "闪避",
				"value": "+25%"
			}
		],
		"notes": [
			"多种伤害格挡效果不会叠加。",
			"坚盾的加成效果施加给远程英雄时，格挡的伤害减少25点。"
		],
		"recipe": {
			"cost": 1000,
			"components": [
				[
					"radiance",
					"crimson_guard"
				]
			]
		},
		"buildsInto": [],
		"heroes": [
			"npc_dota_hero_legion_commander",
			"npc_dota_hero_venomancer",
			"npc_dota_hero_largo",
			"npc_dota_hero_shredder",
			"npc_dota_hero_kunkka",
			"npc_dota_hero_axe",
			"npc_dota_hero_marci",
			"npc_dota_hero_spirit_breaker",
			"npc_dota_hero_mars",
			"npc_dota_hero_dawnbreaker",
			"npc_dota_hero_bex"
		],
		"img": "/events/mili/items/dc_vermillion_robe.png"
	},
	{
		"key": "dc_devils_will",
		"name": "魔鬼意志",
		"nameEn": "Devil's Will",
		"kind": "antique",
		"cost": 8500,
		"totalCost": 8500,
		"slots": 3,
		"dc": true,
		"npcReward": false,
		"effect": "主动：能量爆发\n对敌方目标单位释放一股强大的魔法伤害爆发能量。伤害：900\n\n被动：亵渎之力\n能量爆发击中队长后3秒内阵亡会永久提升魔鬼意志的威力。每级会提升100点伤害和30施法距离加成，但每次升级需要击杀的队长比上一次增加1个。等级：1升级需击杀队长：1",
		"values": [
			{
				"label": "全属性",
				"value": "+11"
			},
			{
				"label": "生命值",
				"value": "+250"
			},
			{
				"label": "魔法值",
				"value": "+475"
			},
			{
				"label": "施法距离",
				"value": "+210"
			}
		],
		"notes": [
			"以太透镜、达贡之神力和魔鬼意志提供的施法距离加成不会叠加。"
		],
		"recipe": {
			"cost": 1100,
			"components": [
				[
					"dagon_5"
				]
			]
		},
		"buildsInto": [],
		"heroes": [
			"npc_dota_hero_techies",
			"npc_dota_hero_lina",
			"npc_dota_hero_crystal_maiden",
			"npc_dota_hero_shredder",
			"npc_dota_hero_void_spirit",
			"npc_dota_hero_invoker",
			"npc_dota_hero_oracle",
			"npc_dota_hero_keeper_of_the_light",
			"npc_dota_hero_bex"
		],
		"img": "/events/mili/antiques/dc_devils_will.webp"
	},
	{
		"key": "dc_arcanists_armor",
		"name": "秘术师铠甲",
		"nameEn": "Arcanist's Armor",
		"kind": "antique",
		"cost": 8250,
		"totalCost": 8250,
		"slots": 7,
		"dc": true,
		"npcReward": false,
		"effect": "主动：巨盾\n使附近友方单位获得一个护盾，可以吸收425点纯粹伤害，并且25%所受伤害反弹给攻击者。持续8秒。作用范围：1200\n\n被动：盾护\n使附近友军获得+5 护甲和+10% 魔法抗性。作用范围：1200\n\n被动：神圣化\n只要受到伤害，所有叠加层数都会被消耗，并获得全伤害护盾，持续5秒，每层叠加可以吸收120点伤害。叠加层数自上次受到伤害算起，每4秒叠加层数获得一层，最高为3层。每层恢复的叠加效果提供15%移动速度，持续5秒。",
		"values": [
			{
				"label": "生命值",
				"value": "+250"
			},
			{
				"label": "全属性",
				"value": "+5"
			},
			{
				"label": "护甲",
				"value": "+5"
			},
			{
				"label": "生命恢复",
				"value": "+15"
			},
			{
				"label": "魔法抗性",
				"value": "+30%"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 1500,
			"components": [
				[
					"consecrated_wraps",
					"pipe",
					"buckler"
				]
			]
		},
		"buildsInto": [],
		"heroes": [
			"npc_dota_hero_legion_commander",
			"npc_dota_hero_techies",
			"npc_dota_hero_largo",
			"npc_dota_hero_crystal_maiden",
			"npc_dota_hero_shredder",
			"npc_dota_hero_dark_seer",
			"npc_dota_hero_axe",
			"npc_dota_hero_marci",
			"npc_dota_hero_dazzle",
			"npc_dota_hero_spirit_breaker",
			"npc_dota_hero_oracle",
			"npc_dota_hero_keeper_of_the_light",
			"npc_dota_hero_mars",
			"npc_dota_hero_dawnbreaker",
			"npc_dota_hero_bex"
		],
		"img": "/events/mili/items/dc_arcanists_armor.png"
	},
	{
		"key": "dc_apex",
		"name": "极",
		"nameEn": "Apex",
		"kind": "antique",
		"cost": 7800,
		"totalCost": 7800,
		"slots": 5,
		"dc": true,
		"npcReward": false,
		"effect": "主动：切换属性\n激活后可在力量、敏捷和智力之间切换当前生效的属性。极提供+15点选定属性，并提供+10点其他两种属性。\n\n力量：+175点生命，+3点/秒生命恢复。\n敏捷：+6点护甲，+20攻击速度。\n智力：+10%最大魔法值，+3点/秒魔法恢复。\n\n被动：极\n提供+75点主属性。全才英雄则是获得+40点全属性。",
		"values": [
			{
				"label": "所选属性",
				"value": "+15"
			},
			{
				"label": "其他两种属性",
				"value": "+10"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 3000,
			"components": [
				[
					"dc_vambrace",
					"reaver"
				],
				[
					"dc_vambrace",
					"mystic_staff"
				],
				[
					"dc_vambrace",
					"eagle"
				]
			]
		},
		"buildsInto": [],
		"heroes": [
			"npc_dota_hero_legion_commander",
			"npc_dota_hero_hoodwink",
			"npc_dota_hero_muerta",
			"npc_dota_hero_techies",
			"npc_dota_hero_kez",
			"npc_dota_hero_venomancer",
			"npc_dota_hero_largo",
			"npc_dota_hero_snapfire",
			"npc_dota_hero_mirana",
			"npc_dota_hero_lina",
			"npc_dota_hero_crystal_maiden",
			"npc_dota_hero_sniper",
			"npc_dota_hero_shredder",
			"npc_dota_hero_gyrocopter",
			"npc_dota_hero_troll_warlord",
			"npc_dota_hero_kunkka",
			"npc_dota_hero_dark_seer",
			"npc_dota_hero_axe",
			"npc_dota_hero_void_spirit",
			"npc_dota_hero_invoker",
			"npc_dota_hero_marci",
			"npc_dota_hero_arc_warden",
			"npc_dota_hero_dazzle",
			"npc_dota_hero_spirit_breaker",
			"npc_dota_hero_ursa",
			"npc_dota_hero_oracle",
			"npc_dota_hero_keeper_of_the_light",
			"npc_dota_hero_windrunner",
			"npc_dota_hero_mars",
			"npc_dota_hero_dawnbreaker",
			"npc_dota_hero_bex"
		],
		"img": "/events/mili/items/dc_apex.webp"
	},
	{
		"key": "dc_trident",
		"name": "三叉戟",
		"nameEn": "Trident",
		"kind": "antique",
		"cost": 7000,
		"totalCost": 7000,
		"slots": 6,
		"dc": true,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "力量",
				"value": "+30"
			},
			{
				"label": "敏捷",
				"value": "+30"
			},
			{
				"label": "智力",
				"value": "+30"
			},
			{
				"label": "攻击力",
				"value": "+30"
			},
			{
				"label": "状态抗性",
				"value": "+30%"
			},
			{
				"label": "减速抗性",
				"value": "+30%"
			},
			{
				"label": "生命回复",
				"value": "+30%"
			},
			{
				"label": "攻击速度",
				"value": "+30"
			},
			{
				"label": "移动速度",
				"value": "+15%"
			},
			{
				"label": "技能增强",
				"value": "+15%"
			},
			{
				"label": "魔法恢复增强",
				"value": "+30%"
			},
			{
				"label": "施法速度加成",
				"value": "+30%"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 1000,
			"components": [
				[
					"kaya",
					"sange",
					"yasha"
				],
				[
					"kaya_and_sange",
					"yasha"
				],
				[
					"sange_and_yasha",
					"kaya"
				],
				[
					"yasha_and_kaya",
					"sange"
				]
			]
		},
		"buildsInto": [],
		"heroes": [
			"npc_dota_hero_techies",
			"npc_dota_hero_kez",
			"npc_dota_hero_venomancer",
			"npc_dota_hero_mirana",
			"npc_dota_hero_void_spirit",
			"npc_dota_hero_invoker",
			"npc_dota_hero_arc_warden",
			"npc_dota_hero_dazzle",
			"npc_dota_hero_spirit_breaker",
			"npc_dota_hero_oracle",
			"npc_dota_hero_keeper_of_the_light",
			"npc_dota_hero_windrunner",
			"npc_dota_hero_bex"
		],
		"img": "/events/mili/items/dc_trident.png"
	},
	{
		"key": "dc_penta_edged_sword",
		"name": "五锋长剑",
		"nameEn": "Penta-Edged Sword",
		"kind": "antique",
		"cost": 6500,
		"totalCost": 6500,
		"slots": 4,
		"dc": true,
		"npcReward": false,
		"effect": "被动：残废打击\n强化下一次攻击，使其成为致命一击，造成185%伤害，并使目标被减缓40%移动速度并降低60攻击速度，持续3秒。",
		"values": [
			{
				"label": "攻击力",
				"value": "+87"
			},
			{
				"label": "护甲",
				"value": "+7"
			},
			{
				"label": "攻击距离（仅近战）",
				"value": "+100"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 1500,
			"components": [
				[
					"broom_handle",
					"broadsword",
					"relic"
				]
			]
		},
		"buildsInto": [],
		"heroes": [
			"npc_dota_hero_legion_commander",
			"npc_dota_hero_kez",
			"npc_dota_hero_troll_warlord",
			"npc_dota_hero_kunkka",
			"npc_dota_hero_axe",
			"npc_dota_hero_marci",
			"npc_dota_hero_ursa",
			"npc_dota_hero_mars",
			"npc_dota_hero_dawnbreaker"
		],
		"img": "/events/mili/items/dc_penta_edged_sword.webp"
	},
	{
		"key": "dc_ballista",
		"name": "弩炮",
		"nameEn": "Ballista",
		"kind": "antique",
		"cost": 6500,
		"totalCost": 6500,
		"slots": 4,
		"dc": true,
		"npcReward": false,
		"effect": "被动：必然打击\n下一次攻击造成250点额外魔法伤害和克敌机先。远程攻击者攻击时+350额外距离。\n\n被动：攻城射击\n攻击会击退目标50距离并造成65点魔法伤害。",
		"values": [
			{
				"label": "攻击力",
				"value": "+15"
			},
			{
				"label": "敏捷",
				"value": "+15"
			},
			{
				"label": "力量",
				"value": "+10"
			},
			{
				"label": "智力",
				"value": "+10"
			},
			{
				"label": "攻击距离（仅远程）",
				"value": "+400"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 1800,
			"components": [
				[
					"dc_enchanted_quiver",
					"dragon_lance"
				]
			]
		},
		"buildsInto": [],
		"heroes": [
			"npc_dota_hero_hoodwink",
			"npc_dota_hero_muerta",
			"npc_dota_hero_venomancer",
			"npc_dota_hero_snapfire",
			"npc_dota_hero_mirana",
			"npc_dota_hero_lina",
			"npc_dota_hero_sniper",
			"npc_dota_hero_gyrocopter",
			"npc_dota_hero_troll_warlord",
			"npc_dota_hero_invoker",
			"npc_dota_hero_arc_warden",
			"npc_dota_hero_windrunner"
		],
		"img": "/events/mili/items/dc_ballista.webp"
	},
	{
		"key": "necronomicon_4",
		"name": "冥灵书",
		"nameEn": "Book of the Dead",
		"kind": "antique",
		"cost": 6450,
		"totalCost": 6450,
		"slots": 2,
		"dc": true,
		"npcReward": false,
		"effect": "主动：召唤大恶魔\n召唤2个死灵战士和2个死灵射手为你作战，持续65秒。\n战士：\n每次攻击燃烧魔法，并且对将其击杀的单位造成魔法伤害。生命值：1600攻击力：134法力损毁伤害：50遗愿伤害：800\n射手：\n拥有一个带减速效果的弱驱散技能，以及提升移动速度的被动光环。生命值：1300攻击力：131光环移动速度：9光环作用范围：1200",
		"values": [
			{
				"label": "力量",
				"value": "+35"
			},
			{
				"label": "智力",
				"value": "+45"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 1250,
			"components": [
				[
					"necronomicon_3"
				]
			]
		},
		"buildsInto": [],
		"heroes": [
			"npc_dota_hero_hoodwink",
			"npc_dota_hero_muerta",
			"npc_dota_hero_techies",
			"npc_dota_hero_venomancer",
			"npc_dota_hero_largo",
			"npc_dota_hero_snapfire",
			"npc_dota_hero_lina",
			"npc_dota_hero_crystal_maiden",
			"npc_dota_hero_shredder",
			"npc_dota_hero_dark_seer",
			"npc_dota_hero_void_spirit",
			"npc_dota_hero_invoker",
			"npc_dota_hero_arc_warden",
			"npc_dota_hero_dazzle",
			"npc_dota_hero_oracle",
			"npc_dota_hero_keeper_of_the_light",
			"npc_dota_hero_bex"
		],
		"img": "/events/mili/antiques/necronomicon_4.webp"
	},
	{
		"key": "dc_vindicators_axe",
		"name": "正义之斧",
		"nameEn": "Vindicator's Axe",
		"kind": "antique",
		"cost": 6250,
		"totalCost": 6250,
		"slots": 5,
		"dc": true,
		"npcReward": false,
		"effect": "主动：狂热\n攻击速度提升100，移动速度提升6%/12%（远程/近战），减速抗性提升15%/30%（远程/近战），但是被沉默。持续6秒。\n\n被动：复仇\n装备者被沉默时提供30点攻击力。装备者被眩晕时提供20点护甲。\n\n被动：吸血\n攻击者每次攻击都将根据造成伤害的一定百分比回复生命值。",
		"values": [
			{
				"label": "攻击力",
				"value": "+60"
			},
			{
				"label": "攻击速度",
				"value": "+30"
			},
			{
				"label": "吸血",
				"value": "+22%"
			},
			{
				"label": "敏捷",
				"value": "+20"
			},
			{
				"label": "移动速度",
				"value": "+9%"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 250,
			"components": [
				[
					"mask_of_madness",
					"demon_edge",
					"yasha"
				]
			]
		},
		"buildsInto": [],
		"heroes": [
			"npc_dota_hero_legion_commander",
			"npc_dota_hero_muerta",
			"npc_dota_hero_kez",
			"npc_dota_hero_venomancer",
			"npc_dota_hero_snapfire",
			"npc_dota_hero_mirana",
			"npc_dota_hero_lina",
			"npc_dota_hero_sniper",
			"npc_dota_hero_gyrocopter",
			"npc_dota_hero_troll_warlord",
			"npc_dota_hero_void_spirit",
			"npc_dota_hero_marci",
			"npc_dota_hero_spirit_breaker",
			"npc_dota_hero_ursa",
			"npc_dota_hero_windrunner",
			"npc_dota_hero_dawnbreaker"
		],
		"img": "/events/mili/items/dc_vindicators_axe.webp"
	},
	{
		"key": "watchers_gaze",
		"name": "守卫之眼",
		"nameEn": "Watcher's Gaze",
		"kind": "antique",
		"cost": 5975,
		"totalCost": 5975,
		"slots": 4,
		"dc": true,
		"npcReward": false,
		"effect": "主动：石化凝视\n你前方锥形范围内的敌人会被石化，并在4秒内额外受到25%物理伤害。\n\n被动：毁蚀\n攻击将降低目标-8点护甲，持续7秒。\n\n被动：灵魂窃取\n每当有敌方英雄在毁蚀效果下死亡，守卫之眼就会+2点攻击力，最高为35点。",
		"values": [
			{
				"label": "攻击力",
				"value": "+80"
			},
			{
				"label": "护甲",
				"value": "+8"
			},
			{
				"label": "生命恢复",
				"value": "+8"
			}
		],
		"notes": [
			"护甲降低效果对建筑有效。",
			"毁蚀不与其他护甲腐蚀效果叠加。"
		],
		"recipe": {
			"cost": 1500,
			"components": [
				[
					"desolator",
					"helm_of_iron_will"
				]
			]
		},
		"buildsInto": [],
		"heroes": [
			"npc_dota_hero_legion_commander",
			"npc_dota_hero_hoodwink",
			"npc_dota_hero_kez",
			"npc_dota_hero_snapfire",
			"npc_dota_hero_sniper",
			"npc_dota_hero_gyrocopter",
			"npc_dota_hero_troll_warlord",
			"npc_dota_hero_kunkka",
			"npc_dota_hero_arc_warden",
			"npc_dota_hero_dazzle",
			"npc_dota_hero_ursa",
			"npc_dota_hero_windrunner",
			"npc_dota_hero_dawnbreaker"
		],
		"img": "/events/mili/items/watchers_gaze.webp"
	},
	{
		"key": "dc_trickster_cloak",
		"name": "欺诈师斗篷",
		"nameEn": "Trickster Cloak",
		"kind": "antique",
		"cost": 5925,
		"totalCost": 5925,
		"slots": 7,
		"dc": true,
		"npcReward": false,
		"effect": "主动：闪耀纹章\n使目标友方单位和自身获得5.5点护甲、60攻击速度、25%移动速度，还有持续7秒的护盾，该护盾最多可吸收550点任意类型的伤害。0.5秒延迟后作用下的单位还会进入隐身状态，并在隐身期间获得20移动速度。可在持续施法期间施放。",
		"values": [
			{
				"label": "护甲",
				"value": "+10"
			},
			{
				"label": "移动速度",
				"value": "+35"
			},
			{
				"label": "魔法抗性",
				"value": "+25%"
			},
			{
				"label": "生命值",
				"value": "+225"
			},
			{
				"label": "魔法值",
				"value": "+225"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 1200,
			"components": [
				[
					"solar_crest",
					"glimmer_cape"
				]
			]
		},
		"buildsInto": [],
		"heroes": [
			"npc_dota_hero_hoodwink",
			"npc_dota_hero_techies",
			"npc_dota_hero_venomancer",
			"npc_dota_hero_largo",
			"npc_dota_hero_snapfire",
			"npc_dota_hero_mirana",
			"npc_dota_hero_crystal_maiden",
			"npc_dota_hero_shredder",
			"npc_dota_hero_dark_seer",
			"npc_dota_hero_dazzle",
			"npc_dota_hero_spirit_breaker",
			"npc_dota_hero_oracle",
			"npc_dota_hero_keeper_of_the_light",
			"npc_dota_hero_windrunner",
			"npc_dota_hero_bex"
		],
		"img": "/events/mili/items/dc_trickster_cloak.png"
	},
	{
		"key": "dc_giants_ring",
		"name": "巨人之戒",
		"nameEn": "Giant's Ring",
		"kind": "antique",
		"cost": 5700,
		"totalCost": 5700,
		"slots": 3,
		"dc": true,
		"npcReward": false,
		"effect": "被动：巨人之足\n体型变大，并可以从单位身上走过。每秒对你脚下的敌人造成相当于自身100%力量值的魔法伤害。",
		"values": [
			{
				"label": "力量",
				"value": "+40"
			},
			{
				"label": "生命恢复",
				"value": "+5"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 1200,
			"components": [
				[
					"ring_of_health",
					"reaver",
					"ogre_axe"
				]
			]
		},
		"buildsInto": [],
		"heroes": [
			"npc_dota_hero_legion_commander",
			"npc_dota_hero_techies",
			"npc_dota_hero_venomancer",
			"npc_dota_hero_largo",
			"npc_dota_hero_snapfire",
			"npc_dota_hero_shredder",
			"npc_dota_hero_troll_warlord",
			"npc_dota_hero_kunkka",
			"npc_dota_hero_dark_seer",
			"npc_dota_hero_axe",
			"npc_dota_hero_marci",
			"npc_dota_hero_spirit_breaker",
			"npc_dota_hero_ursa",
			"npc_dota_hero_mars",
			"npc_dota_hero_dawnbreaker"
		],
		"img": "/events/mili/items/dc_giants_ring.png"
	},
	{
		"key": "slippers_of_the_abyss",
		"name": "深渊便鞋",
		"nameEn": "Slippers of the Abyss",
		"kind": "antique",
		"cost": 5800,
		"totalCost": 5700,
		"slots": 6,
		"dc": true,
		"npcReward": false,
		"effect": "主动：水行冲锋\n相位状态穿过单位，获得30%移动速度加成，110攻击速度和30%减速抗性，持续4秒。远程英雄则是获得15%移动速度加成和15%减速抗性。",
		"values": [
			{
				"label": "移动速度",
				"value": "+65"
			},
			{
				"label": "攻击力（近战）",
				"value": "+50"
			},
			{
				"label": "攻击力（远程）",
				"value": "+25"
			},
			{
				"label": "护甲",
				"value": "+6"
			},
			{
				"label": "吸血",
				"value": "+25%"
			},
			{
				"label": "闪避",
				"value": "+20%"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 1150,
			"components": [
				[
					"phase_boots",
					"mask_of_madness",
					"talisman_of_evasion"
				]
			]
		},
		"buildsInto": [],
		"heroes": [
			"npc_dota_hero_legion_commander",
			"npc_dota_hero_muerta",
			"npc_dota_hero_kez",
			"npc_dota_hero_venomancer",
			"npc_dota_hero_snapfire",
			"npc_dota_hero_mirana",
			"npc_dota_hero_lina",
			"npc_dota_hero_sniper",
			"npc_dota_hero_gyrocopter",
			"npc_dota_hero_troll_warlord",
			"npc_dota_hero_kunkka",
			"npc_dota_hero_void_spirit",
			"npc_dota_hero_marci",
			"npc_dota_hero_spirit_breaker",
			"npc_dota_hero_ursa"
		],
		"img": "/events/mili/items/slippers_of_the_abyss.webp"
	},
	{
		"key": "dc_elven_tunic",
		"name": "精灵外衣",
		"nameEn": "Elven Tunic",
		"kind": "antique",
		"cost": 5500,
		"totalCost": 5500,
		"slots": 5,
		"dc": true,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "护甲",
				"value": "+6"
			},
			{
				"label": "移动速度",
				"value": "+30"
			},
			{
				"label": "闪避",
				"value": "+30%"
			},
			{
				"label": "攻击速度",
				"value": "+60"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 500,
			"components": [
				[
					"pelt_of_the_old_wolf",
					"hyperstone",
					"talisman_of_evasion"
				]
			]
		},
		"buildsInto": [],
		"heroes": [
			"npc_dota_hero_legion_commander",
			"npc_dota_hero_kez",
			"npc_dota_hero_mirana",
			"npc_dota_hero_lina",
			"npc_dota_hero_sniper",
			"npc_dota_hero_gyrocopter",
			"npc_dota_hero_troll_warlord",
			"npc_dota_hero_axe",
			"npc_dota_hero_void_spirit",
			"npc_dota_hero_marci",
			"npc_dota_hero_spirit_breaker",
			"npc_dota_hero_ursa",
			"npc_dota_hero_windrunner",
			"npc_dota_hero_mars",
			"npc_dota_hero_dawnbreaker"
		],
		"img": "/events/mili/antiques/dc_elven_tunic.webp"
	},
	{
		"key": "dc_telescope",
		"name": "望远镜",
		"nameEn": "Telescope",
		"kind": "antique",
		"cost": 5675,
		"totalCost": 5415,
		"slots": 5,
		"dc": true,
		"npcReward": false,
		"effect": "被动：预知光环\n提升1200范围内友军的攻击距离（仅远程）和施法距离。",
		"values": [
			{
				"label": "魔法值",
				"value": "+325"
			},
			{
				"label": "魔法恢复",
				"value": "+4"
			},
			{
				"label": "智力",
				"value": "+20"
			},
			{
				"label": "敏捷",
				"value": "+15"
			},
			{
				"label": "力量",
				"value": "+15"
			},
			{
				"label": "施法距离",
				"value": "+150"
			},
			{
				"label": "光环的攻击距离加成（仅远程）",
				"value": "150"
			},
			{
				"label": "光环的施法距离加成",
				"value": "150"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"dc_keen_optic",
					"aether_lens",
					"ultimate_orb"
				]
			]
		},
		"buildsInto": [],
		"heroes": [
			"npc_dota_hero_hoodwink",
			"npc_dota_hero_muerta",
			"npc_dota_hero_techies",
			"npc_dota_hero_venomancer",
			"npc_dota_hero_largo",
			"npc_dota_hero_snapfire",
			"npc_dota_hero_lina",
			"npc_dota_hero_crystal_maiden",
			"npc_dota_hero_sniper",
			"npc_dota_hero_invoker",
			"npc_dota_hero_dazzle",
			"npc_dota_hero_oracle",
			"npc_dota_hero_keeper_of_the_light"
		],
		"img": "/events/mili/items/dc_telescope.png"
	},
	{
		"key": "dc_spell_prism",
		"name": "法术棱镜",
		"nameEn": "Spell Prism",
		"kind": "antique",
		"cost": 5400,
		"totalCost": 5400,
		"slots": 3,
		"dc": true,
		"npcReward": false,
		"effect": "被动：冷却时间减少\n降低所有技能和物品的冷却时间。与玲珑心叠加。",
		"values": [
			{
				"label": "全属性",
				"value": "+15"
			},
			{
				"label": "冷却时间减少",
				"value": "+20%"
			},
			{
				"label": "生命恢复",
				"value": "+8"
			},
			{
				"label": "魔法恢复",
				"value": "+4"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 600,
			"components": [
				[
					"dc_quickening_charm",
					"ultimate_orb"
				]
			]
		},
		"buildsInto": [],
		"heroes": [
			"npc_dota_hero_legion_commander",
			"npc_dota_hero_hoodwink",
			"npc_dota_hero_muerta",
			"npc_dota_hero_techies",
			"npc_dota_hero_kez",
			"npc_dota_hero_venomancer",
			"npc_dota_hero_largo",
			"npc_dota_hero_snapfire",
			"npc_dota_hero_mirana",
			"npc_dota_hero_lina",
			"npc_dota_hero_crystal_maiden",
			"npc_dota_hero_sniper",
			"npc_dota_hero_shredder",
			"npc_dota_hero_gyrocopter",
			"npc_dota_hero_troll_warlord",
			"npc_dota_hero_kunkka",
			"npc_dota_hero_dark_seer",
			"npc_dota_hero_axe",
			"npc_dota_hero_void_spirit",
			"npc_dota_hero_invoker",
			"npc_dota_hero_marci",
			"npc_dota_hero_arc_warden",
			"npc_dota_hero_dazzle",
			"npc_dota_hero_spirit_breaker",
			"npc_dota_hero_ursa",
			"npc_dota_hero_oracle",
			"npc_dota_hero_keeper_of_the_light",
			"npc_dota_hero_windrunner",
			"npc_dota_hero_mars",
			"npc_dota_hero_dawnbreaker",
			"npc_dota_hero_bex"
		],
		"img": "/events/mili/items/dc_spell_prism.png"
	},
	{
		"key": "treads_of_ermacor",
		"name": "艾莫克之鞋",
		"nameEn": "Treads of Ermacor",
		"kind": "antique",
		"cost": 5400,
		"totalCost": 5400,
		"slots": 7,
		"dc": true,
		"npcReward": false,
		"effect": "主动：切换属性\n在+30点力量、+30点敏捷或+30点智力之间切换。获得+12点其他属性。\n多个鞋类物品提供的移动速度加成不叠加。\n\n力量：+275点生命和+5点/秒生命恢复。\n敏捷：+8点护甲和+40攻击速度。\n智力：+12%最大魔法值和+5点/秒魔法恢复。",
		"values": [
			{
				"label": "移动速度",
				"value": "+70"
			},
			{
				"label": "攻击速度",
				"value": "+30"
			},
			{
				"label": "其他两种属性",
				"value": "+12"
			},
			{
				"label": "所选属性",
				"value": "+30"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 2000,
			"components": [
				[
					"power_treads",
					"dc_vambrace"
				]
			]
		},
		"buildsInto": [],
		"heroes": [
			"npc_dota_hero_legion_commander",
			"npc_dota_hero_hoodwink",
			"npc_dota_hero_muerta",
			"npc_dota_hero_kez",
			"npc_dota_hero_snapfire",
			"npc_dota_hero_mirana",
			"npc_dota_hero_lina",
			"npc_dota_hero_sniper",
			"npc_dota_hero_gyrocopter",
			"npc_dota_hero_troll_warlord",
			"npc_dota_hero_kunkka",
			"npc_dota_hero_dark_seer",
			"npc_dota_hero_axe",
			"npc_dota_hero_void_spirit",
			"npc_dota_hero_invoker",
			"npc_dota_hero_marci",
			"npc_dota_hero_arc_warden",
			"npc_dota_hero_dazzle",
			"npc_dota_hero_ursa",
			"npc_dota_hero_windrunner",
			"npc_dota_hero_mars",
			"npc_dota_hero_dawnbreaker",
			"npc_dota_hero_bex"
		],
		"img": "/events/mili/items/treads_of_ermacor.webp"
	},
	{
		"key": "wand_of_the_brine",
		"name": "苍洋魔杖",
		"nameEn": "Wand of the Brine",
		"kind": "antique",
		"cost": 5500,
		"totalCost": 5400,
		"slots": 3,
		"dc": true,
		"npcReward": false,
		"effect": "主动：苍洋泡沫\n使一个友方单位进入具有防护效果的疗伤泡泡，持续3秒，变为无敌，每1秒治疗130点生命。",
		"values": [
			{
				"label": "智力",
				"value": "+50"
			},
			{
				"label": "技能增强",
				"value": "+10%"
			},
			{
				"label": "魔法恢复增强",
				"value": "+20%"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 600,
			"components": [
				[
					"mystic_staff",
					"kaya"
				]
			]
		},
		"buildsInto": [],
		"heroes": [
			"npc_dota_hero_hoodwink",
			"npc_dota_hero_muerta",
			"npc_dota_hero_techies",
			"npc_dota_hero_venomancer",
			"npc_dota_hero_largo",
			"npc_dota_hero_snapfire",
			"npc_dota_hero_lina",
			"npc_dota_hero_crystal_maiden",
			"npc_dota_hero_dark_seer",
			"npc_dota_hero_void_spirit",
			"npc_dota_hero_dazzle",
			"npc_dota_hero_oracle",
			"npc_dota_hero_keeper_of_the_light",
			"npc_dota_hero_bex"
		],
		"img": "/events/mili/items/wand_of_the_brine.png"
	},
	{
		"key": "dc_havoc_hammer",
		"name": "浩劫巨锤",
		"nameEn": "Havoc Hammer",
		"kind": "antique",
		"cost": 5300,
		"totalCost": 5300,
		"slots": 3,
		"dc": true,
		"npcReward": false,
		"effect": "主动：浩劫\n牵引自己身边400范围内的敌人，造成55%减速，持续3秒，并造成195 + 1.65 x 自身力量值的魔法伤害。",
		"values": [
			{
				"label": "攻击力",
				"value": "+35"
			},
			{
				"label": "力量",
				"value": "+35"
			},
			{
				"label": "作用范围",
				"value": "+60"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"reaver",
					"chasm_stone",
					"mithril_hammer"
				]
			]
		},
		"buildsInto": [],
		"heroes": [
			"npc_dota_hero_legion_commander",
			"npc_dota_hero_techies",
			"npc_dota_hero_largo",
			"npc_dota_hero_snapfire",
			"npc_dota_hero_shredder",
			"npc_dota_hero_kunkka",
			"npc_dota_hero_dark_seer",
			"npc_dota_hero_axe",
			"npc_dota_hero_spirit_breaker",
			"npc_dota_hero_mars",
			"npc_dota_hero_dawnbreaker",
			"npc_dota_hero_bex"
		],
		"img": "/events/mili/antiques/dc_havoc_hammer.webp"
	},
	{
		"key": "dc_princes_knife",
		"name": "亲王短刀",
		"nameEn": "Prince's Knife",
		"kind": "antique",
		"cost": 4700,
		"totalCost": 4975,
		"slots": 8,
		"dc": true,
		"npcReward": false,
		"effect": "被动：妖术\n下一次攻击会使目标受到妖术作用，持续1.5秒。如果该攻击同时命中多个敌人（来自技能或多重攻击），每个被击中的敌人都会受到妖术作用。无法被控制的敌人则会受到200点魔法伤害。\n\n被动：法师克星\n攻击会灼烧敌人，每秒造成35点魔法伤害，持续3秒。攻击还会造成每秒35点物理伤害，使敌人造成的技能伤害降低40%，持续3秒。",
		"values": [
			{
				"label": "生命值",
				"value": "+200"
			},
			{
				"label": "魔法抗性",
				"value": "+18%"
			},
			{
				"label": "生命恢复",
				"value": "+5.5"
			},
			{
				"label": "魔法恢复",
				"value": "+4.3"
			},
			{
				"label": "攻击力",
				"value": "+26"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 750,
			"components": [
				[
					"falcon_blade",
					"mage_slayer"
				]
			]
		},
		"buildsInto": [],
		"heroes": [
			"npc_dota_hero_hoodwink",
			"npc_dota_hero_muerta",
			"npc_dota_hero_kez",
			"npc_dota_hero_venomancer",
			"npc_dota_hero_gyrocopter",
			"npc_dota_hero_troll_warlord",
			"npc_dota_hero_void_spirit",
			"npc_dota_hero_marci",
			"npc_dota_hero_arc_warden",
			"npc_dota_hero_spirit_breaker",
			"npc_dota_hero_ursa",
			"npc_dota_hero_windrunner"
		],
		"img": "/events/mili/items/dc_princes_knife.png"
	},
	{
		"key": "dc_paladin_sword",
		"name": "骑士剑",
		"nameEn": "Paladin Sword",
		"kind": "antique",
		"cost": 4950,
		"totalCost": 4850,
		"slots": 4,
		"dc": true,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "攻击力",
				"value": "+45"
			},
			{
				"label": "力量",
				"value": "+20"
			},
			{
				"label": "减速抗性",
				"value": "+30%"
			},
			{
				"label": "生命回复",
				"value": "+15%"
			},
			{
				"label": "吸血",
				"value": "+20%"
			},
			{
				"label": "技能吸血",
				"value": "+10%"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 1000,
			"components": [
				[
					"sange",
					"vampire_fangs"
				]
			]
		},
		"buildsInto": [],
		"heroes": [
			"npc_dota_hero_legion_commander",
			"npc_dota_hero_muerta",
			"npc_dota_hero_kez",
			"npc_dota_hero_venomancer",
			"npc_dota_hero_largo",
			"npc_dota_hero_snapfire",
			"npc_dota_hero_mirana",
			"npc_dota_hero_lina",
			"npc_dota_hero_crystal_maiden",
			"npc_dota_hero_sniper",
			"npc_dota_hero_shredder",
			"npc_dota_hero_gyrocopter",
			"npc_dota_hero_troll_warlord",
			"npc_dota_hero_kunkka",
			"npc_dota_hero_dark_seer",
			"npc_dota_hero_axe",
			"npc_dota_hero_void_spirit",
			"npc_dota_hero_invoker",
			"npc_dota_hero_marci",
			"npc_dota_hero_arc_warden",
			"npc_dota_hero_spirit_breaker",
			"npc_dota_hero_ursa",
			"npc_dota_hero_oracle",
			"npc_dota_hero_keeper_of_the_light",
			"npc_dota_hero_windrunner",
			"npc_dota_hero_mars",
			"npc_dota_hero_dawnbreaker",
			"npc_dota_hero_bex"
		],
		"img": "/events/mili/items/dc_paladin_sword.png"
	},
	{
		"key": "dc_force_boots",
		"name": "原力鞋",
		"nameEn": "Force Boots",
		"kind": "antique",
		"cost": 4800,
		"totalCost": 4800,
		"slots": 5,
		"dc": true,
		"npcReward": false,
		"effect": "主动：原力\n将目标向面朝的方向推行750距离。如果对友军施放还会进行驱散。\n\n被动：以太\n使你的技能和物品的施法距离提升200。",
		"values": [
			{
				"label": "移动速度",
				"value": "+115"
			},
			{
				"label": "生命恢复",
				"value": "+30"
			},
			{
				"label": "生命值",
				"value": "+175"
			},
			{
				"label": "智力",
				"value": "+10"
			},
			{
				"label": "魔法值",
				"value": "+300"
			},
			{
				"label": "魔法恢复",
				"value": "+2.5"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"boots",
					"force_staff",
					"aether_lens"
				]
			]
		},
		"buildsInto": [],
		"heroes": [
			"npc_dota_hero_hoodwink",
			"npc_dota_hero_techies",
			"npc_dota_hero_venomancer",
			"npc_dota_hero_largo",
			"npc_dota_hero_snapfire",
			"npc_dota_hero_mirana",
			"npc_dota_hero_lina",
			"npc_dota_hero_crystal_maiden",
			"npc_dota_hero_shredder",
			"npc_dota_hero_dark_seer",
			"npc_dota_hero_invoker",
			"npc_dota_hero_arc_warden",
			"npc_dota_hero_dazzle",
			"npc_dota_hero_oracle",
			"npc_dota_hero_keeper_of_the_light",
			"npc_dota_hero_bex"
		],
		"img": "/events/mili/items/dc_force_boots.webp"
	},
	{
		"key": "dc_timeless_relic",
		"name": "永恒遗物",
		"nameEn": "Timeless Relic",
		"kind": "antique",
		"cost": 4650,
		"totalCost": 4650,
		"slots": 3,
		"dc": true,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "生命值",
				"value": "+225"
			},
			{
				"label": "智力",
				"value": "+35"
			},
			{
				"label": "技能增强",
				"value": "+15%"
			},
			{
				"label": "负面状态持续时间",
				"value": "+15%"
			},
			{
				"label": "魔法消耗降低",
				"value": "+5%"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 1000,
			"components": [
				[
					"dc_fairy_trinket",
					"mystic_staff"
				]
			]
		},
		"buildsInto": [],
		"heroes": [
			"npc_dota_hero_hoodwink",
			"npc_dota_hero_muerta",
			"npc_dota_hero_techies",
			"npc_dota_hero_venomancer",
			"npc_dota_hero_largo",
			"npc_dota_hero_snapfire",
			"npc_dota_hero_mirana",
			"npc_dota_hero_lina",
			"npc_dota_hero_crystal_maiden",
			"npc_dota_hero_sniper",
			"npc_dota_hero_shredder",
			"npc_dota_hero_gyrocopter",
			"npc_dota_hero_kunkka",
			"npc_dota_hero_dark_seer",
			"npc_dota_hero_axe",
			"npc_dota_hero_void_spirit",
			"npc_dota_hero_invoker",
			"npc_dota_hero_arc_warden",
			"npc_dota_hero_dazzle",
			"npc_dota_hero_spirit_breaker",
			"npc_dota_hero_oracle",
			"npc_dota_hero_keeper_of_the_light",
			"npc_dota_hero_mars",
			"npc_dota_hero_dawnbreaker",
			"npc_dota_hero_bex"
		],
		"img": "/events/mili/items/dc_timeless_relic.png"
	},
	{
		"key": "dc_khanda",
		"name": "绝刃",
		"nameEn": "Khanda",
		"kind": "antique",
		"cost": 4600,
		"totalCost": 4600,
		"slots": 5,
		"dc": true,
		"npcReward": false,
		"effect": "被动：法术强化\n单体目标技能额外造成150 + 60%攻击力的魔法伤害。攻击力部分有30%的几率暴击，造成200%伤害。",
		"values": [
			{
				"label": "全属性",
				"value": "+6"
			},
			{
				"label": "生命恢复",
				"value": "+5.5"
			},
			{
				"label": "魔法恢复",
				"value": "+2.25"
			},
			{
				"label": "攻击力",
				"value": "+32"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"phylactery",
					"lesser_crit"
				]
			]
		},
		"buildsInto": [],
		"heroes": [
			"npc_dota_hero_hoodwink",
			"npc_dota_hero_largo",
			"npc_dota_hero_lina",
			"npc_dota_hero_sniper",
			"npc_dota_hero_arc_warden",
			"npc_dota_hero_oracle"
		],
		"img": "/events/mili/antiques/dc_khanda.webp"
	},
	{
		"key": "dc_minotaur_horn",
		"name": "恶牛角",
		"nameEn": "Minotaur Horn",
		"kind": "antique",
		"cost": 3925,
		"totalCost": 3925,
		"slots": 5,
		"dc": true,
		"npcReward": false,
		"effect": "主动：奔袭冲撞\n以900的移动速度加成向一个敌方单位冲刺，到达时使其眩晕1.5秒。冲刺时经过的敌人会被重击击退，并受到等同于25%移动速度的魔法伤害。冲刺期间和结束后3秒内，自身处于减益效果免疫状态。",
		"values": [
			{
				"label": "力量",
				"value": "+20"
			},
			{
				"label": "减速抗性",
				"value": "+25%"
			},
			{
				"label": "生命值",
				"value": "+350"
			},
			{
				"label": "生命恢复",
				"value": "+6"
			},
			{
				"label": "移动速度",
				"value": "+25"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"sange",
					"vanguard",
					"wind_lace"
				]
			]
		},
		"buildsInto": [],
		"heroes": [
			"npc_dota_hero_legion_commander",
			"npc_dota_hero_shredder",
			"npc_dota_hero_kunkka",
			"npc_dota_hero_dark_seer",
			"npc_dota_hero_axe",
			"npc_dota_hero_marci",
			"npc_dota_hero_spirit_breaker",
			"npc_dota_hero_mars",
			"npc_dota_hero_dawnbreaker"
		],
		"img": "/events/mili/antiques/dc_minotaur_horn.webp"
	},
	{
		"key": "dark_carnival_unwavering_condition",
		"name": "坚毅之件",
		"nameEn": "Unwavering Condition",
		"kind": "antique",
		"cost": 0,
		"totalCost": 0,
		"slots": 4,
		"dc": true,
		"npcReward": true,
		"effect": "被动：坚定不移\n最大生命值不能超过1800。",
		"values": [
			{
				"label": "魔法抗性",
				"value": "+40%"
			},
			{
				"label": "状态抗性",
				"value": "+30%"
			},
			{
				"label": "全属性",
				"value": "+10"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [],
		"heroes": [],
		"img": "/events/mili/items/dark_carnival_unwavering_condition.webp"
	},
	{
		"key": "overwhelming_blink",
		"name": "盛势闪光",
		"nameEn": "Overwhelming Blink",
		"kind": "shop",
		"cost": 6800,
		"totalCost": 6800,
		"slots": 2,
		"dc": false,
		"npcReward": false,
		"effect": "主动：盛势闪光\n传送到最远1200距离的位置。传送后，800范围内所有敌人受到100 + 50%力量值的瞬时伤害，并且额外持续受到总计为100%力量值的伤害，被减缓35%移动速度，降低70攻击速度，持续4.5秒。受到来自敌方英雄或肉山的攻击时，盛势闪光将在3秒内无法使用。",
		"values": [
			{
				"label": "力量",
				"value": "+25"
			}
		],
		"notes": [
			"快速点击两次会将自己往己方泉水方向传送。"
		],
		"recipe": {
			"cost": 1750,
			"components": [
				[
					"blink",
					"reaver"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/overwhelming_blink_png.png"
	},
	{
		"key": "arcane_blink",
		"name": "秘奥闪光",
		"nameEn": "Arcane Blink",
		"kind": "shop",
		"cost": 6800,
		"totalCost": 6800,
		"slots": 2,
		"dc": false,
		"npcReward": false,
		"effect": "主动：秘奥闪光\n传送到最远1400距离的位置。传送后回复250点生命和100点魔法。受到来自敌方英雄或肉山的攻击时，秘奥闪光将在3秒内无法使用。",
		"values": [
			{
				"label": "智力",
				"value": "+25"
			}
		],
		"notes": [
			"快速点击两次会将自己往己方泉水方向传送。"
		],
		"recipe": {
			"cost": 1750,
			"components": [
				[
					"blink",
					"mystic_staff"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/arcane_blink_png.png"
	},
	{
		"key": "swift_blink",
		"name": "迅疾闪光",
		"nameEn": "Swift Blink",
		"kind": "shop",
		"cost": 6800,
		"totalCost": 6800,
		"slots": 2,
		"dc": false,
		"npcReward": false,
		"effect": "主动：迅疾闪光\n传送到最远1200距离的位置。传送后获得40%移动速度加成和相位移动状态，+35点敏捷，持续6秒。受到来自敌方英雄或肉山的攻击时，迅疾闪光将在3秒内无法使用。",
		"values": [
			{
				"label": "敏捷",
				"value": "+25"
			}
		],
		"notes": [
			"快速点击两次会将自己往己方泉水方向传送。"
		],
		"recipe": {
			"cost": 1750,
			"components": [
				[
					"blink",
					"eagle"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/swift_blink_png.png"
	},
	{
		"key": "wind_waker",
		"name": "风之杖",
		"nameEn": "Wind Waker",
		"kind": "shop",
		"cost": 6800,
		"totalCost": 6800,
		"slots": 4,
		"dc": false,
		"npcReward": false,
		"effect": "主动：龙卷风\n使目标单位被卷入龙卷风中，持续2.5秒，并处于无敌状态。可以对自身、敌方单位或友方单位使用龙卷风。对自身使用后，自身能使龙卷风以300的移速进行移动。敌方单位落地后将受到50点魔法伤害。驱散类型：弱驱散",
		"values": [
			{
				"label": "移动速度",
				"value": "+25"
			},
			{
				"label": "魔法恢复",
				"value": "+3"
			},
			{
				"label": "智力",
				"value": "+35"
			}
		],
		"notes": [
			"龙卷风可以驱散部分正面和负面状态。",
			"对自身施放时，龙卷风可以任意移动，移动速度为360。",
			"龙卷风持续时间不受状态抗性影响。"
		],
		"recipe": {
			"cost": 1400,
			"components": [
				[
					"cyclone",
					"mystic_staff"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/wind_waker_png.png"
	},
	{
		"key": "bloodthorn",
		"name": "血棘",
		"nameEn": "Bloodthorn",
		"kind": "shop",
		"cost": 6250,
		"totalCost": 6250,
		"slots": 7,
		"dc": false,
		"npcReward": false,
		"effect": "主动：灵魂撕裂\n使目标沉默5秒，沉默结束后其间所受伤害的60%将以额外魔法伤害的形式结算。英雄/非英雄对目标发动攻击会分别额外造成50 / 20点伤害。另外，自身和控制单位对目标发动的所有攻击都拥有克敌机先效果。",
		"values": [
			{
				"label": "智力",
				"value": "+25"
			},
			{
				"label": "攻击速度",
				"value": "+70"
			},
			{
				"label": "魔法恢复",
				"value": "+4"
			},
			{
				"label": "攻击力",
				"value": "+20"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 1350,
			"components": [
				[
					"orchid",
					"oblivion_staff"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/bloodthorn_png.png"
	},
	{
		"key": "starforge",
		"name": "锻星炉",
		"nameEn": "Starforge",
		"kind": "shop",
		"cost": 6000,
		"totalCost": 6000,
		"slots": 4,
		"dc": true,
		"npcReward": false,
		"effect": "主动：陨星锤\n持续施法 - 经过1秒持续施法，0.5秒后召唤一颗流星，打击400范围内敌人，造成0.75秒眩晕和300点冲击伤害。持续造成60点每秒伤害，持续6秒。非建筑单位被减速15%，持续6秒。对建筑造成75%伤害。\n\n被动：天界光耀\n你的任意控制效果在敌方单位身上结束后，他们会被烧灼，受到60点每秒伤害，移动速度减缓 15%，持续3秒。你的任何技能或物品都能触发天界光耀。天界光耀和陨星锤的烧灼效果叠加。",
		"values": [
			{
				"label": "力量",
				"value": "+24"
			},
			{
				"label": "敏捷",
				"value": "+24"
			},
			{
				"label": "智力",
				"value": "+40"
			},
			{
				"label": "技能增强",
				"value": "+6%"
			},
			{
				"label": "魔法恢复增强",
				"value": "+20%"
			}
		],
		"notes": [
			"天界光耀可由以下控制效果触发：眩晕、妖术、蛊惑、龙卷风、嘲讽、恐惧、睡眠和放逐。"
		],
		"recipe": {
			"cost": 450,
			"components": [
				[
					"meteor_hammer",
					"ultimate_orb"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/starforge_png.png"
	},
	{
		"key": "devastator",
		"name": "圣斧",
		"nameEn": "Parasma",
		"kind": "shop",
		"cost": 5975,
		"totalCost": 5975,
		"slots": 5,
		"dc": false,
		"npcReward": false,
		"effect": "被动：巫师之刃\n使下次攻击施加毒素，减缓25%移动速度，并且每秒造成0.85倍智力值的伤害，持续4秒。攻击具有克敌机先效果，并且可以作用于建筑。对建筑造成40%伤害。\n\n被动：法力腐蚀\n攻击会降低敌人15%魔法抗性，持续4秒。",
		"values": [
			{
				"label": "智力",
				"value": "+40"
			},
			{
				"label": "攻击速度",
				"value": "+40"
			},
			{
				"label": "护甲",
				"value": "+7"
			},
			{
				"label": "魔法恢复",
				"value": "+1.5"
			},
			{
				"label": "弹道速度",
				"value": "+300"
			}
		],
		"notes": [
			"幻象不会施加巫师之刃，但可以施加法力腐蚀"
		],
		"recipe": {
			"cost": 400,
			"components": [
				[
					"witch_blade",
					"mystic_staff"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/devastator_png.png"
	},
	{
		"key": "berserkers_sabatons",
		"name": "莫尔迪基安的护足",
		"nameEn": "Sabatons of Mordiggian",
		"kind": "shop",
		"cost": 5950,
		"totalCost": 5950,
		"slots": 6,
		"dc": false,
		"npcReward": false,
		"effect": "开关：莫尔迪基安之誓\n开启后将提供+40点攻击力、+30点力量和+5点护甲，并且可以穿过单位，转身速度更快，近战英雄提升20%移动速度，远程英雄提升10%移动速度。另外提供最多40%减速抗性，随当前生命值的百分比减少而下降。每秒失去45点生命值。\n\n生命流失并不会导致死亡，关闭后力量降低也不会导致死亡。多个鞋类物品提供的移动速度加成不叠加。",
		"values": [
			{
				"label": "移动速度（远程英雄）",
				"value": "+45"
			},
			{
				"label": "移动速度（近战英雄）",
				"value": "+55"
			},
			{
				"label": "攻击力",
				"value": "+40"
			},
			{
				"label": "攻击速度",
				"value": "+30"
			},
			{
				"label": "护甲",
				"value": "+10"
			},
			{
				"label": "生命恢复",
				"value": "+5"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 2000,
			"components": [
				[
					"phase_boots",
					"armlet"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/berserkers_sabatons_png.png"
	},
	{
		"key": "hydras_breath",
		"name": "怪蛇之息",
		"nameEn": "Hydra's Breath",
		"kind": "shop",
		"cost": 5900,
		"totalCost": 5900,
		"slots": 5,
		"dc": true,
		"npcReward": false,
		"effect": "被动：瘴毒\n攻击会使目标中毒，每秒造成60点魔法伤害，持续3秒。\n\n被动：多头一体\n远程攻击有30%的概率向非原攻击目标的前方120度角内、攻击距离+150距离内的最多3个附近敌人发射额外弹道。额外弹道造成20 + 75%普通攻击伤害，并且不会触发瘴毒除外的击中效果。主攻击造成20 + 100%普通攻击伤害。",
		"values": [
			{
				"label": "力量",
				"value": "+15"
			},
			{
				"label": "敏捷",
				"value": "+30"
			},
			{
				"label": "攻击力",
				"value": "+25"
			},
			{
				"label": "攻击距离（仅远程）",
				"value": "+150"
			}
		],
		"notes": [
			"来自魔龙枪和升级物品的攻击距离加成不会叠加。",
			"幻象的攻击不会触发此效果。"
		],
		"recipe": {
			"cost": 1000,
			"components": [
				[
					"specialists_array",
					"dragon_lance",
					"orb_of_venom"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/hydras_breath_png.png"
	},
	{
		"key": "skadi",
		"name": "斯嘉蒂之眼",
		"nameEn": "Eye of Skadi",
		"kind": "shop",
		"cost": 5900,
		"totalCost": 5900,
		"slots": 3,
		"dc": false,
		"npcReward": false,
		"effect": "被动：霜冻攻击\n攻击对敌方远程目标会减缓-40%移动速度，对敌方近战目标会减缓-20%移动速度。攻击还会降低敌人-25%攻击速度和50%生命回复。持续3秒。",
		"values": [
			{
				"label": "全属性",
				"value": "+32"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"ultimate_orb",
					"ultimate_orb",
					"orb_of_frost"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/skadi_png.png"
	},
	{
		"key": "mjollnir",
		"name": "雷神之锤",
		"nameEn": "Mjollnir",
		"kind": "shop",
		"cost": 5500,
		"totalCost": 5500,
		"slots": 3,
		"dc": false,
		"npcReward": false,
		"effect": "主动：静电冲击\n对目标单位施加一个静电护盾，持续12秒。护盾有20%几率对附近攻击护盾的目标及其周围4个敌方单位释放闪电冲击，造成225点魔法伤害。\n\n被动：连环闪电\n攻击有25%几率释放一道连环闪电，在650范围内12个目标之间跳跃，每次造成180点魔法伤害。触发闪电时无视闪避。",
		"values": [
			{
				"label": "攻击力",
				"value": "+25"
			},
			{
				"label": "攻击速度",
				"value": "+90"
			}
		],
		"notes": [
			"静电冲击的触发间隔大于1秒。",
			"静电冲击的闪电伤害范围以拥有甲盾的英雄为圆心。静电冲击只会对900范围以内的目标发出闪电冲击。",
			"静电冲击不会弹跳至处于隐身状态下或战争迷雾内的英雄。",
			"幻象的攻击不会触发连环闪电。"
		],
		"recipe": {
			"cost": 550,
			"components": [
				[
					"maelstrom",
					"hyperstone"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/mjollnir_png.png"
	},
	{
		"key": "caduceus",
		"name": "双蛇杖",
		"nameEn": "Caduceus",
		"kind": "shop",
		"cost": 5400,
		"totalCost": 5400,
		"slots": 5,
		"dc": false,
		"npcReward": false,
		"effect": "主动：原力\n将任何目标单位向其面对方向推进600距离，并且对其施加一次法术强化。\n\n被动：法术强化\n下个对敌人施放的单体技能会单独对目标造成175点额外伤害，并且减缓40%移动速度，持续2秒。下个对友军施放的单体技能会对其进行200点治疗，并且提升20%移动速度，持续2秒。",
		"values": [
			{
				"label": "力量",
				"value": "+8"
			},
			{
				"label": "敏捷",
				"value": "+8"
			},
			{
				"label": "智力",
				"value": "+20"
			},
			{
				"label": "生命值",
				"value": "+175"
			},
			{
				"label": "生命恢复",
				"value": "+6"
			},
			{
				"label": "魔法恢复",
				"value": "+3"
			}
		],
		"notes": [
			"法术强化的敌军和友军效果是相互独立的冷却时间，分别为8秒和8秒。",
			"原力对其目标施加的法术强化无视对应效果的冷却时间，并且不会使其进入冷却。",
			"原力不会打断目标的动作。",
			"原力对敌人施放时施法距离为850。"
		],
		"recipe": {
			"cost": 600,
			"components": [
				[
					"force_staff",
					"phylactery"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/caduceus_png.png"
	},
	{
		"key": "greater_crit",
		"name": "代达罗斯之殇",
		"nameEn": "Daedalus",
		"kind": "shop",
		"cost": 5200,
		"totalCost": 5200,
		"slots": 3,
		"dc": false,
		"npcReward": false,
		"effect": "被动：致命一击\n普通攻击有30%几率造成225%伤害。",
		"values": [
			{
				"label": "攻击力",
				"value": "+88"
			}
		],
		"notes": [
			"致命一击对建筑无效。"
		],
		"recipe": {
			"cost": 1000,
			"components": [
				[
					"lesser_crit",
					"demon_edge"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/greater_crit_png.png"
	},
	{
		"key": "ethereal_blade",
		"name": "虚灵之刃",
		"nameEn": "Ethereal Blade",
		"kind": "shop",
		"cost": 5200,
		"totalCost": 5200,
		"slots": 2,
		"dc": false,
		"npcReward": false,
		"effect": "主动：虚化冲击\n发射一道能量波，将目标转变为虚无状态，接下来受到的魔法伤害将会提升-30%，并且无法攻击或被攻击。如果目标是敌人还将被减速-80%，并额外受到1x[自身属性总和]+50点魔法伤害。持续时间：4秒",
		"values": [
			{
				"label": "全属性",
				"value": "+25"
			}
		],
		"notes": [
			"和幽魂权杖以及升级物品共享冷却时间。",
			"虚无状态下的单位将额外受到-30%的魔法伤害。"
		],
		"recipe": {
			"cost": 900,
			"components": [
				[
					"ultimate_orb",
					"ghost"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/ethereal_blade_png.png"
	},
	{
		"key": "assault",
		"name": "强袭胸甲",
		"nameEn": "Assault Cuirass",
		"kind": "shop",
		"cost": 5125,
		"totalCost": 5125,
		"slots": 3,
		"dc": false,
		"npcReward": false,
		"effect": "被动：强袭光环\n附近友军单位和建筑提升30攻击速度和5点护甲，削弱附近敌军-5点护甲。作用范围：1200",
		"values": [
			{
				"label": "攻击速度",
				"value": "+30"
			},
			{
				"label": "护甲",
				"value": "+10"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 1300,
			"components": [
				[
					"buckler",
					"hyperstone",
					"platemail"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/assault_png.png"
	},
	{
		"key": "octarine_core",
		"name": "玲珑心",
		"nameEn": "Octarine Core",
		"kind": "shop",
		"cost": 5100,
		"totalCost": 5100,
		"slots": 4,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "生命值",
				"value": "+450"
			},
			{
				"label": "魔法值",
				"value": "+450"
			},
			{
				"label": "冷却时间减少",
				"value": "+20%"
			},
			{
				"label": "魔法恢复",
				"value": "+6"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 400,
			"components": [
				[
					"soul_booster",
					"tiara_of_selemene"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/octarine_core_png.png"
	},
	{
		"key": "satanic",
		"name": "撒旦之邪力",
		"nameEn": "Satanic",
		"kind": "shop",
		"cost": 5050,
		"totalCost": 5050,
		"slots": 3,
		"dc": false,
		"npcReward": false,
		"effect": "主动：不洁狂热\n吸血效果提升至175%，持续6秒。驱散类型：弱驱散\n\n被动：吸血\n攻击者每次攻击都将根据造成伤害的一定百分比回复生命值。",
		"values": [
			{
				"label": "力量",
				"value": "+25"
			},
			{
				"label": "攻击力",
				"value": "+25"
			},
			{
				"label": "吸血",
				"value": "+25%"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"reaver",
					"claymore",
					"lifesteal"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/satanic_png.png"
	},
	{
		"key": "refresher",
		"name": "刷新球",
		"nameEn": "Refresher Orb",
		"kind": "shop",
		"cost": 5000,
		"totalCost": 5000,
		"slots": 2,
		"dc": false,
		"npcReward": false,
		"effect": "主动：完全重置\n重置所有技能的冷却时间。与刷新球碎片共享冷却时间。这件物品只会在英雄的主物品栏中进行冷却。",
		"values": [
			{
				"label": "生命恢复",
				"value": "+14"
			},
			{
				"label": "魔法恢复",
				"value": "+7"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 1600,
			"components": [
				[
					"ring_of_tarrasque",
					"tiara_of_selemene"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/refresher_png.png"
	},
	{
		"key": "butterfly",
		"name": "蝴蝶",
		"nameEn": "Butterfly",
		"kind": "shop",
		"cost": 5000,
		"totalCost": 5000,
		"slots": 3,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "敏捷",
				"value": "+30"
			},
			{
				"label": "闪避",
				"value": "+30%"
			},
			{
				"label": "攻击速度",
				"value": "+30"
			},
			{
				"label": "攻击力",
				"value": "+30"
			}
		],
		"notes": [
			"与其他闪避效果为非线性叠加。"
		],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"eagle",
					"talisman_of_evasion",
					"quarterstaff"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/butterfly_png.png"
	},
	{
		"key": "monkey_king_bar",
		"name": "金箍棒",
		"nameEn": "Monkey King Bar",
		"kind": "shop",
		"cost": 5000,
		"totalCost": 5000,
		"slots": 3,
		"dc": false,
		"npcReward": false,
		"effect": "被动：穿刺\n每次攻击均有80%几率无视闪避，攻击者是英雄则造成额外70点魔法伤害，攻击者是幻象则是30点。",
		"values": [
			{
				"label": "攻击力",
				"value": "+55"
			},
			{
				"label": "攻击速度",
				"value": "+50"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 900,
			"components": [
				[
					"demon_edge",
					"blitz_knuckles",
					"quarterstaff"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/monkey_king_bar_png.png"
	},
	{
		"key": "crellas_crozier",
		"name": "克莱拉牧杖",
		"nameEn": "Crella's Crozier",
		"kind": "shop",
		"cost": 4800,
		"totalCost": 4800,
		"slots": 4,
		"dc": false,
		"npcReward": false,
		"effect": "主动：鲁姆斯克仪式\n进入鬼魂形态，持续4秒，对物理伤害免疫，但是无法攻击，并且承受的魔法伤害增加-30%。每秒从900范围内的敌方英雄窃取6%移动速度。移动速度的窃取效果持续2秒。腐化光环效果提升至90%。每秒所有减少的生命回复都会转移到身上。\n\n被动：腐化光环\n附近敌方英雄的生命回复减少30%。作用范围：900",
		"values": [
			{
				"label": "全属性",
				"value": "+6"
			},
			{
				"label": "生命值",
				"value": "+450"
			},
			{
				"label": "魔法值",
				"value": "+450"
			}
		],
		"notes": [
			"如果在开启期间进入减益免疫状态，幽魂效果将会中止。如果在减益免疫状态下开启权杖将不会拥有幽魂效果。",
			"和幽魂权杖以及升级物品共享冷却时间。",
			"腐化光环不会转移满血敌方英雄的生命回复。"
		],
		"recipe": {
			"cost": 300,
			"components": [
				[
					"ghost",
					"soul_booster"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/crellas_crozier_png.png"
	},
	{
		"key": "bloodstone",
		"name": "血精石",
		"nameEn": "Bloodstone",
		"kind": "shop",
		"cost": 4700,
		"totalCost": 4700,
		"slots": 6,
		"dc": false,
		"npcReward": false,
		"effect": "主动：血之契约\n血精石的技能吸血效果提升至70%。持续5秒。\n\n被动：法术虚弱光环\n敌方单位承受的技能伤害增加8%。作用范围：1200",
		"values": [
			{
				"label": "生命值",
				"value": "+625"
			},
			{
				"label": "魔法值",
				"value": "+450"
			},
			{
				"label": "智力",
				"value": "+15"
			},
			{
				"label": "技能吸血",
				"value": "+20%"
			}
		],
		"notes": [
			"法术虚弱光环不与纷争面纱的法术虚弱叠加。"
		],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"veil_of_discord",
					"soul_booster"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/bloodstone_png.png"
	},
	{
		"key": "harpoon",
		"name": "鱼叉",
		"nameEn": "Harpoon",
		"kind": "shop",
		"cost": 4700,
		"totalCost": 4700,
		"slots": 5,
		"dc": false,
		"npcReward": false,
		"effect": "主动：钩捕\n对敌人使用时向其发射一支鱼叉，将自身和目标牵引到更近的位置，最多牵引自身与目标之间距离的35%。近战英雄总是将目标牵引至他们的攻击距离。以树木为目标总是会把自身牵引至该树木。\n\n被动：回音一击\n近战攻击可以快速攻击两次。两次攻击都将减缓100%移动速度，第一次持续1秒。回音一击冷却时间：5秒",
		"values": [
			{
				"label": "攻击力",
				"value": "+25"
			},
			{
				"label": "力量",
				"value": "+30"
			},
			{
				"label": "敏捷",
				"value": "+15"
			},
			{
				"label": "攻击距离（仅近战）",
				"value": "+25"
			},
			{
				"label": "魔法恢复",
				"value": "+2.5"
			}
		],
		"notes": [
			"来自魔龙枪和升级物品的攻击距离加成不会叠加。"
		],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"echo_sabre",
					"dragon_lance"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/harpoon_png.png"
	},
	{
		"key": "gungir",
		"name": "缚灵索",
		"nameEn": "Gleipnir",
		"kind": "shop",
		"cost": 4650,
		"totalCost": 4650,
		"slots": 4,
		"dc": true,
		"npcReward": false,
		"effect": "主动：永恒锁链\n缠绕目标区域内的所有敌人，持续2秒。作用范围：400\n\n对目标以及锁链经过的所有单位造成200点魔法伤害。",
		"values": [
			{
				"label": "生命值",
				"value": "+450"
			},
			{
				"label": "魔法值",
				"value": "+200"
			},
			{
				"label": "智力",
				"value": "+20"
			},
			{
				"label": "作用范围",
				"value": "+60"
			}
		],
		"notes": [
			"多个裂隙之石或升级物品的作用范围加成不会叠加。"
		],
		"recipe": {
			"cost": 300,
			"components": [
				[
					"rod_of_atos",
					"point_booster",
					"chasm_stone"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/gungir_png.png"
	},
	{
		"key": "manta",
		"name": "幻影斧",
		"nameEn": "Manta Style",
		"kind": "shop",
		"cost": 4550,
		"totalCost": 4550,
		"slots": 3,
		"dc": false,
		"npcReward": false,
		"effect": "主动：镜像\n制造2个你的幻象，持续18秒。近战英雄的幻象继承33%的攻击力，远程英雄的幻象继承25%的攻击力。幻象承受300%的伤害并拥有35%物品威力。驱散类型：弱驱散",
		"values": [
			{
				"label": "力量",
				"value": "+10"
			},
			{
				"label": "敏捷",
				"value": "+26"
			},
			{
				"label": "智力",
				"value": "+10"
			},
			{
				"label": "攻击速度",
				"value": "+15"
			},
			{
				"label": "移动速度",
				"value": "+6%"
			}
		],
		"notes": [
			"有0.1秒的施法时间，其间处于无敌状态。",
			"可以使用幻影斧移除多种负面效果。",
			"不会与其他夜叉、散夜对剑以及幻影斧提供的移动速度加成叠加。"
		],
		"recipe": {
			"cost": 1550,
			"components": [
				[
					"yasha",
					"diadem"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/manta_png.png"
	},
	{
		"key": "hurricane_pike",
		"name": "飓风长戟",
		"nameEn": "Hurricane Pike",
		"kind": "shop",
		"cost": 4550,
		"totalCost": 4550,
		"slots": 4,
		"dc": false,
		"npcReward": false,
		"effect": "主动：飓风之力\n将自己和敌方目标朝相反方向各推开425距离，并且接下来对目标的5次攻击将不受英雄攻击距离的限制，同时获得+100攻击速度，持续5秒。对自身或友军使用，向面对方向推进600距离。对敌军施法距离：425",
		"values": [
			{
				"label": "智力",
				"value": "+15"
			},
			{
				"label": "生命值",
				"value": "+200"
			},
			{
				"label": "敏捷",
				"value": "+20"
			},
			{
				"label": "力量",
				"value": "+15"
			},
			{
				"label": "攻击距离（仅远程）",
				"value": "+130"
			}
		],
		"notes": [
			"对自身施法会对自己使用飓风长戟。",
			"飓风长戟不会打断目标的动作。",
			"对时间结界，决斗或黑洞内的单位无效。",
			"来自魔龙枪和升级物品的攻击距离加成不会叠加。"
		],
		"recipe": {
			"cost": 350,
			"components": [
				[
					"force_staff",
					"dragon_lance"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/hurricane_pike_png.png"
	},
	{
		"key": "shivas_guard",
		"name": "希瓦的守护",
		"nameEn": "Shiva's Guard",
		"kind": "shop",
		"cost": 4500,
		"totalCost": 4500,
		"slots": 3,
		"dc": false,
		"npcReward": false,
		"effect": "主动：极寒冲击\n发出一道寒冷的波动，对敌人造成225点魔法伤害并减速-30%，持续4秒。作用范围：840\n\n被动：霜冷光环\n降低所有敌人-40攻击速度。作用范围：1200",
		"values": [
			{
				"label": "护甲",
				"value": "+17"
			},
			{
				"label": "作用范围",
				"value": "+60"
			}
		],
		"notes": [
			"极寒冲击的扩张速度为400，最大半径为840。",
			"极寒冲击将以施放者为中心。",
			"来自魔龙枪和升级物品的攻击距离加成不会叠加。"
		],
		"recipe": {
			"cost": 1250,
			"components": [
				[
					"platemail",
					"splintmail",
					"chasm_stone"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/shivas_guard_png.png"
	},
	{
		"key": "guardian_greaves",
		"name": "卫士胫甲",
		"nameEn": "Guardian Greaves",
		"kind": "shop",
		"cost": 4350,
		"totalCost": 4350,
		"slots": 5,
		"dc": true,
		"npcReward": false,
		"effect": "主动：修复\n使周围友军回复325点生命和200点魔法，并移除施法者身上大部分的负面效果。作用范围：1200驱散类型：弱驱散\n\n被动：卫士光环\n为周围友军提供2.5点/秒生命恢复和1.5点/秒魔法恢复。作用范围：1200\n多个鞋类物品提供的移动速度加成不叠加。\n\n不同英雄拥有的卫士胫甲施加的修复治疗可以叠加。",
		"values": [
			{
				"label": "移动速度",
				"value": "+55"
			},
			{
				"label": "护甲",
				"value": "+5"
			},
			{
				"label": "魔法值",
				"value": "+150"
			},
			{
				"label": "魔法恢复",
				"value": "+1"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 1075,
			"components": [
				[
					"arcane_boots",
					"mekansm"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/guardian_greaves_png.png"
	},
	{
		"key": "dc_boots_of_bearing",
		"name": "宽容之靴",
		"nameEn": "Boots of Bearing",
		"kind": "shop",
		"cost": 4225,
		"totalCost": 4225,
		"slots": 7,
		"dc": true,
		"npcReward": false,
		"effect": "主动：坚韧\n为周围友军提供+50攻速加成和+15%移动速度加成，持续6秒。而且最初1.5秒友军不受减速效果影响。另外还会在8秒内治疗自身400点生命。作用范围：1200\n\n被动：迅捷光环\n为周围友军提供15移动速度和2.5点/秒生命恢复。作用范围：1200\n多个鞋类物品提供的移动速度加成不叠加。\n\n不同英雄拥有的宽容之靴施加的坚韧可以叠加。",
		"values": [
			{
				"label": "力量",
				"value": "+8"
			},
			{
				"label": "移动速度",
				"value": "+65"
			},
			{
				"label": "生命恢复",
				"value": "+18"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"dc_tranquil_boots",
					"ancient_janggo",
					"ring_of_tarrasque"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "/events/mili/items/dc_boots_of_bearing.png"
	},
	{
		"key": "ultimate_scepter",
		"name": "阿哈利姆神杖",
		"nameEn": "Aghanim's Scepter",
		"kind": "shop",
		"cost": 4200,
		"totalCost": 4200,
		"slots": 4,
		"dc": false,
		"npcReward": false,
		"effect": "被动：技能升级\n提升所有英雄的终极技能或基础技能效果。",
		"values": [
			{
				"label": "全属性",
				"value": "+10"
			},
			{
				"label": "生命值",
				"value": "+175"
			},
			{
				"label": "魔法值",
				"value": "+175"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"point_booster",
					"staff_of_wizardry",
					"ogre_axe",
					"blade_of_alacrity"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/ultimate_scepter_png.png"
	},
	{
		"key": "black_king_bar",
		"name": "黑皇杖",
		"nameEn": "Black King Bar",
		"kind": "shop",
		"cost": 4050,
		"totalCost": 4050,
		"slots": 2,
		"dc": false,
		"npcReward": false,
		"effect": "主动：天神下凡\n施加弱驱散。获得减益免疫状态。提供60%魔法抗性加成，并且免疫反弹和纯粹伤害。持续时间内敌方技能的负面效果不会生效。持续时间：9 / 8 / 7秒驱散类型：弱驱散",
		"values": [
			{
				"label": "力量",
				"value": "+10"
			},
			{
				"label": "攻击力",
				"value": "+24"
			}
		],
		"notes": [
			"再次购买黑皇杖也不会重置天神下凡的持续时间。",
			"天神下凡的持续时间不会受到增益持续时间增加的影响。"
		],
		"recipe": {
			"cost": 1450,
			"components": [
				[
					"mithril_hammer",
					"ogre_axe"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/black_king_bar_png.png"
	},
	{
		"key": "yasha_and_kaya",
		"name": "慧夜对剑",
		"nameEn": "Yasha and Kaya",
		"kind": "shop",
		"cost": 4000,
		"totalCost": 4000,
		"slots": 4,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "敏捷",
				"value": "+16"
			},
			{
				"label": "智力",
				"value": "+16"
			},
			{
				"label": "攻击速度",
				"value": "+20"
			},
			{
				"label": "魔法恢复增强",
				"value": "+25%"
			},
			{
				"label": "移动速度",
				"value": "+10%"
			},
			{
				"label": "技能增强",
				"value": "+10%"
			},
			{
				"label": "施法速度加成",
				"value": "+25%"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"yasha",
					"kaya"
				]
			]
		},
		"buildsInto": [
			"dc_trident"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/yasha_and_kaya_png.png"
	},
	{
		"key": "sange_and_yasha",
		"name": "散夜对剑",
		"nameEn": "Sange and Yasha",
		"kind": "shop",
		"cost": 4000,
		"totalCost": 4000,
		"slots": 4,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "力量",
				"value": "+16"
			},
			{
				"label": "敏捷",
				"value": "+16"
			},
			{
				"label": "状态抗性",
				"value": "+16%"
			},
			{
				"label": "攻击速度",
				"value": "+20"
			},
			{
				"label": "移动速度",
				"value": "+10%"
			},
			{
				"label": "生命回复",
				"value": "+20%"
			},
			{
				"label": "减速抗性",
				"value": "+30%"
			}
		],
		"notes": [
			"不会与其他夜叉、散夜对剑以及幻影斧提供的移动速度加成叠加。"
		],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"sange",
					"yasha"
				]
			]
		},
		"buildsInto": [
			"dc_trident"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/sange_and_yasha_png.png"
	},
	{
		"key": "kaya_and_sange",
		"name": "散慧对剑",
		"nameEn": "Kaya and Sange",
		"kind": "shop",
		"cost": 4000,
		"totalCost": 4000,
		"slots": 4,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "力量",
				"value": "+16"
			},
			{
				"label": "智力",
				"value": "+16"
			},
			{
				"label": "减速抗性",
				"value": "+25%"
			},
			{
				"label": "魔法恢复增强",
				"value": "+25%"
			},
			{
				"label": "技能增强",
				"value": "+10%"
			},
			{
				"label": "生命回复",
				"value": "+20%"
			},
			{
				"label": "魔法消耗/魔法损失降低",
				"value": "+25%"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"kaya",
					"sange"
				]
			]
		},
		"buildsInto": [
			"dc_trident"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/kaya_and_sange_png.png"
	},
	{
		"key": "moon_shard",
		"name": "银月之晶",
		"nameEn": "Moon Shard",
		"kind": "shop",
		"cost": 4000,
		"totalCost": 4000,
		"slots": 2,
		"dc": false,
		"npcReward": false,
		"effect": "使用：吞噬\n吞噬银月之晶，永久获得60攻击速度和200夜间视野加成。最多使用1次。\n\n被动：月夜之视\n提供额外夜间视野。",
		"values": [
			{
				"label": "攻击速度",
				"value": "+140"
			},
			{
				"label": "额外夜间视野",
				"value": "+400"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"hyperstone",
					"hyperstone"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/moon_shard_png.png"
	},
	{
		"key": "bfury",
		"name": "狂战斧",
		"nameEn": "Battle Fury",
		"kind": "shop",
		"cost": 3900,
		"totalCost": 3900,
		"slots": 5,
		"dc": false,
		"npcReward": false,
		"effect": "主动：砍伐\n砍伐一根指定树木。\n\n被动：压制\n对非英雄单位进行物理攻击会造成额外伤害，近战英雄为10点，远程英雄为5点。\n\n被动：分裂\n普通攻击时对目标周围最远650距离的锥形区域内敌人造成60%物理伤害。对非英雄单位造成40%物理伤害。（仅近战有效）",
		"values": [
			{
				"label": "攻击力",
				"value": "+50"
			},
			{
				"label": "生命恢复",
				"value": "+7.5"
			},
			{
				"label": "魔法恢复",
				"value": "+2.75"
			}
		],
		"notes": [
			"分裂伤害无视减益免疫。",
			"如果存在多个分裂效果，每个分裂的伤害都会单独计算。"
		],
		"recipe": {
			"cost": 400,
			"components": [
				[
					"pers",
					"broadsword",
					"broadsword",
					"quelling_blade"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/bfury_png.png"
	},
	{
		"key": "ristuls_devotion",
		"name": "瑞斯图尔的奉献",
		"nameEn": "Ristul's Devotion",
		"kind": "shop",
		"cost": 3800,
		"totalCost": 3800,
		"slots": 6,
		"dc": false,
		"npcReward": false,
		"effect": "被动：瑞斯图尔光环\n向周围队友提供20%吸血，18%技能吸血，18%攻击力加成，1点/秒魔法恢复和2点护甲。作用范围：1200",
		"values": [
			{
				"label": "护甲",
				"value": "+8"
			},
			{
				"label": "魔法恢复",
				"value": "+1"
			}
		],
		"notes": [
			"攻击非英雄单位的吸血效果减少至12%。"
		],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"vladmir",
					"splintmail",
					"voodoo_mask"
				]
			]
		},
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/ristuls_devotion_png.png"
	},
	{
		"key": "aghanims_shard",
		"name": "阿哈利姆魔晶",
		"nameEn": "Aghanim's Shard",
		"kind": "shop",
		"cost": 1400,
		"totalCost": 1400,
		"slots": 1,
		"dc": true,
		"npcReward": false,
		"effect": "被动：技能升级\n使英雄升级一个已有技能，或新增一个技能。",
		"values": [],
		"notes": [],
		"recipe": null,
		"buildsInto": [],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/aghanims_shard_png.png"
	},
	{
		"key": "dagon_5",
		"name": "达贡之神力（5级）",
		"nameEn": "Dagon (Level 5)",
		"kind": "component",
		"cost": 7400,
		"totalCost": 7400,
		"slots": 3,
		"dc": true,
		"npcReward": false,
		"effect": "主动：能量冲击\n释放高伤害的魔法爆发冲击敌方目标单位。伤害：400 / 500 / 600 / 700 / 800魔法消耗：120 / 140 / 160 / 180 / 200",
		"values": [
			{
				"label": "全属性",
				"value": "+6 / 7 / 8 / 9 / 10"
			},
			{
				"label": "生命值",
				"value": "+200 / 210 / 220 / 230 / 240"
			},
			{
				"label": "魔法值",
				"value": "+350 / 375 / 400 / 425 / 450"
			},
			{
				"label": "施法距离",
				"value": "+60 / 90 / 120 / 150 / 180"
			}
		],
		"notes": [
			"立刻消灭幻象。",
			"以太透镜和达贡之神力提供的施法距离加成不会叠加。"
		],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"dagon_4"
				]
			]
		},
		"buildsInto": [
			"dc_devils_will"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/dagon_5_png.png"
	},
	{
		"key": "dagon_4",
		"name": "达贡之神力（4级）",
		"nameEn": "Dagon (Level 4)",
		"kind": "component",
		"cost": 6300,
		"totalCost": 6300,
		"slots": 3,
		"dc": true,
		"npcReward": false,
		"effect": "主动：能量冲击\n释放高伤害的魔法爆发冲击敌方目标单位。可以升级。伤害：400 / 500 / 600 / 700 / 800魔法消耗：120 / 140 / 160 / 180 / 200",
		"values": [
			{
				"label": "全属性",
				"value": "+6 / 7 / 8 / 9 / 10"
			},
			{
				"label": "生命值",
				"value": "+200 / 210 / 220 / 230 / 240"
			},
			{
				"label": "魔法值",
				"value": "+350 / 375 / 400 / 425 / 450"
			},
			{
				"label": "施法距离",
				"value": "+60 / 90 / 120 / 150 / 180"
			}
		],
		"notes": [
			"立刻消灭幻象。",
			"以太透镜和达贡之神力提供的施法距离加成不会叠加。"
		],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"dagon_3"
				]
			]
		},
		"buildsInto": [
			"dagon_5"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/dagon_4_png.png"
	},
	{
		"key": "necronomicon_3",
		"name": "死灵书（3级）",
		"nameEn": "Necronomicon (Level 3)",
		"kind": "component",
		"cost": 5200,
		"totalCost": 5200,
		"slots": 2,
		"dc": true,
		"npcReward": false,
		"effect": "主动：召唤死灵\n召唤一个死灵战士和死灵射手为你作战，持续60秒。\n战士：\n每次攻击燃烧魔法，并且对将其击杀的单位造成魔法伤害。3级时获得真实视域。生命值：800 / 1200 / 1600攻击力：25 / 45 / 65法力损毁伤害：30 / 40 / 50遗愿伤害：600 / 700 / 800\n射手：\n拥有提升移动速度与攻击速度的被动光环。3级时拥有主动施放的净化技能。生命值：800 / 1200 / 1600攻击力：37 / 57 / 75光环移动速度：5 / 7 / 9光环作用范围：1200",
		"values": [
			{
				"label": "力量",
				"value": "+8 / 14 / 20"
			},
			{
				"label": "智力",
				"value": "+16 / 22 / 28"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"necronomicon_2"
				]
			]
		},
		"buildsInto": [
			"necronomicon_4"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/necronomicon_3_png.png"
	},
	{
		"key": "dagon_3",
		"name": "达贡之神力（3级）",
		"nameEn": "Dagon (Level 3)",
		"kind": "component",
		"cost": 5200,
		"totalCost": 5200,
		"slots": 3,
		"dc": true,
		"npcReward": false,
		"effect": "主动：能量冲击\n释放高伤害的魔法爆发冲击敌方目标单位。可以升级。伤害：400 / 500 / 600 / 700 / 800魔法消耗：120 / 140 / 160 / 180 / 200",
		"values": [
			{
				"label": "全属性",
				"value": "+6 / 7 / 8 / 9 / 10"
			},
			{
				"label": "生命值",
				"value": "+200 / 210 / 220 / 230 / 240"
			},
			{
				"label": "魔法值",
				"value": "+350 / 375 / 400 / 425 / 450"
			},
			{
				"label": "施法距离",
				"value": "+60 / 90 / 120 / 150 / 180"
			}
		],
		"notes": [
			"立刻消灭幻象。",
			"以太透镜和达贡之神力提供的施法距离加成不会叠加。"
		],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"dagon_2"
				]
			]
		},
		"buildsInto": [
			"dagon_4"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/dagon_3_png.png"
	},
	{
		"key": "radiance",
		"name": "辉耀",
		"nameEn": "Radiance",
		"kind": "component",
		"cost": 4700,
		"totalCost": 4700,
		"slots": 2,
		"dc": true,
		"npcReward": false,
		"effect": "开关：辉耀灼烧\n开启后，辉耀灼烧每秒对敌军造成60点魔法伤害。幻象每秒造成35点魔法伤害。作用范围：650\n\n不同英雄拥有的辉耀施加的辉耀灼烧可以叠加。",
		"values": [
			{
				"label": "攻击力",
				"value": "+55"
			},
			{
				"label": "闪避",
				"value": "+25%"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"relic",
					"talisman_of_evasion"
				]
			]
		},
		"buildsInto": [
			"dc_vermillion_robe"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/radiance_png.png"
	},
	{
		"key": "dagon_2",
		"name": "达贡之神力（2级）",
		"nameEn": "Dagon (Level 2)",
		"kind": "component",
		"cost": 4100,
		"totalCost": 4100,
		"slots": 3,
		"dc": true,
		"npcReward": false,
		"effect": "主动：能量冲击\n释放高伤害的魔法爆发冲击敌方目标单位。可以升级。伤害：400 / 500 / 600 / 700 / 800魔法消耗：120 / 140 / 160 / 180 / 200",
		"values": [
			{
				"label": "全属性",
				"value": "+6 / 7 / 8 / 9 / 10"
			},
			{
				"label": "生命值",
				"value": "+200 / 210 / 220 / 230 / 240"
			},
			{
				"label": "魔法值",
				"value": "+350 / 375 / 400 / 425 / 450"
			},
			{
				"label": "施法距离",
				"value": "+60 / 90 / 120 / 150 / 180"
			}
		],
		"notes": [
			"立刻消灭幻象。",
			"以太透镜和达贡之神力提供的施法距离加成不会叠加。"
		],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"dagon"
				]
			]
		},
		"buildsInto": [
			"dagon_3"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/dagon_2_png.png"
	},
	{
		"key": "necronomicon_2",
		"name": "死灵书（2级）",
		"nameEn": "Necronomicon (Level 2)",
		"kind": "component",
		"cost": 3950,
		"totalCost": 3950,
		"slots": 2,
		"dc": true,
		"npcReward": false,
		"effect": "主动：召唤死灵\n召唤一个死灵战士和死灵射手为你作战，持续60秒。\n战士：\n每次攻击燃烧魔法，并且对将其击杀的单位造成魔法伤害。3级时获得真实视域。生命值：800 / 1200 / 1600攻击力：25 / 45 / 65法力损毁伤害：30 / 40 / 50遗愿伤害：600 / 700 / 800\n射手：\n拥有提升移动速度与攻击速度的被动光环。3级时拥有主动施放的净化技能。生命值：800 / 1200 / 1600攻击力：37 / 57 / 75光环移动速度：5 / 7 / 9光环作用范围：1200",
		"values": [
			{
				"label": "力量",
				"value": "+8 / 14 / 20"
			},
			{
				"label": "智力",
				"value": "+16 / 22 / 28"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"necronomicon"
				]
			]
		},
		"buildsInto": [
			"necronomicon_3"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/necronomicon_2_png.png"
	},
	{
		"key": "pipe",
		"name": "洞察烟斗",
		"nameEn": "Pipe of Insight",
		"kind": "component",
		"cost": 3725,
		"totalCost": 3725,
		"slots": 3,
		"dc": false,
		"npcReward": false,
		"effect": "主动：魔法护盾\n为周围友方单位套上能抵挡425点魔法伤害的护盾。持续8秒。作用范围：1200\n\n被动：洞察光环\n提升友方单位8%魔法抗性。作用范围：1200",
		"values": [
			{
				"label": "生命恢复",
				"value": "+14"
			},
			{
				"label": "魔法抗性",
				"value": "+20%"
			}
		],
		"notes": [
			"护盾不会作用于洞察烟斗的冷却时间内已受过护盾作用的单位。",
			"能与其他提高魔法抗性的技能叠加。"
		],
		"recipe": {
			"cost": 675,
			"components": [
				[
					"ring_of_tarrasque",
					"cloak",
					"shawl"
				]
			]
		},
		"buildsInto": [
			"dc_arcanists_armor"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/pipe_png.png"
	},
	{
		"key": "crimson_guard",
		"name": "赤红甲",
		"nameEn": "Crimson Guard",
		"kind": "component",
		"cost": 3725,
		"totalCost": 3725,
		"slots": 4,
		"dc": true,
		"npcReward": false,
		"effect": "主动：坚盾\n使周围所有友方英雄和建筑每次受到物理攻击都有100%几率格挡伤害，数值为70 + 2%施法者最大生命值。持续7秒。作用范围：1200\n\n被动：伤害格挡\n近战英雄每次受到攻击都有60%几率格挡75点伤害，远程英雄则是格挡50点。\n\n被动：玄冥光环\n向友方玩家单位提供2点护甲。作用范围：1200",
		"values": [
			{
				"label": "生命值",
				"value": "+250"
			},
			{
				"label": "生命恢复",
				"value": "+9"
			},
			{
				"label": "护甲",
				"value": "+5"
			}
		],
		"notes": [
			"多种伤害格挡效果不会叠加。",
			"坚盾的加成效果施加给远程英雄时，格挡的伤害减少25点。"
		],
		"recipe": {
			"cost": 625,
			"components": [
				[
					"vanguard",
					"buckler",
					"helm_of_iron_will"
				]
			]
		},
		"buildsInto": [
			"dc_vermillion_robe"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/crimson_guard_png.png"
	},
	{
		"key": "desolator",
		"name": "黯灭",
		"nameEn": "Desolator",
		"kind": "component",
		"cost": 3500,
		"totalCost": 3500,
		"slots": 3,
		"dc": true,
		"npcReward": false,
		"effect": "被动：毁蚀\n物理攻击将降低目标-6点护甲，持续7秒。\n\n被动：灵魂窃取\n黯灭在装备后每次有英雄死于毁蚀效果下就会+2点攻击力，最高为30点。",
		"values": [
			{
				"label": "攻击力",
				"value": "+55"
			}
		],
		"notes": [
			"护甲降低效果对建筑有效。"
		],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"mithril_hammer",
					"mithril_hammer",
					"blight_stone"
				]
			]
		},
		"buildsInto": [
			"watchers_gaze"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/desolator_png.png"
	},
	{
		"key": "relic",
		"name": "圣者遗物",
		"nameEn": "Sacred Relic",
		"kind": "component",
		"cost": 3400,
		"totalCost": 3400,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "攻击力",
				"value": "+55"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"dc_penta_edged_sword",
			"radiance"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/relic_png.png"
	},
	{
		"key": "orchid",
		"name": "紫怨",
		"nameEn": "Orchid Malevolence",
		"kind": "component",
		"cost": 3275,
		"totalCost": 3275,
		"slots": 4,
		"dc": false,
		"npcReward": false,
		"effect": "主动：灵魂燃烧\n沉默目标单位5秒，沉默结束后所受伤害的30%将以额外魔法伤害的形式结算。",
		"values": [
			{
				"label": "攻击速度",
				"value": "+35"
			},
			{
				"label": "攻击力",
				"value": "+20"
			},
			{
				"label": "魔法恢复",
				"value": "+2.5"
			},
			{
				"label": "智力",
				"value": "+12"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 300,
			"components": [
				[
					"oblivion_staff",
					"claymore"
				]
			]
		},
		"buildsInto": [
			"bloodthorn"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/orchid_png.png"
	},
	{
		"key": "mage_slayer",
		"name": "法师克星",
		"nameEn": "Mage Slayer",
		"kind": "component",
		"cost": 3100,
		"totalCost": 3100,
		"slots": 5,
		"dc": false,
		"npcReward": false,
		"effect": "被动：法师克星\n攻击敌人时施加一个负面效果，造成每秒35点物理伤害，并且使目标造成的技能伤害降低40%，持续3秒。",
		"values": [
			{
				"label": "魔法抗性",
				"value": "+18%"
			},
			{
				"label": "生命恢复",
				"value": "+5.5"
			},
			{
				"label": "魔法恢复",
				"value": "+2.5"
			},
			{
				"label": "攻击力",
				"value": "+12"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"pers",
					"cloak",
					"blades_of_attack",
					"orb_of_venom"
				]
			]
		},
		"buildsInto": [
			"dc_princes_knife"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/mage_slayer_png.png"
	},
	{
		"key": "soul_booster",
		"name": "振魂石",
		"nameEn": "Soul Booster",
		"kind": "component",
		"cost": 3000,
		"totalCost": 3000,
		"slots": 3,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "生命值",
				"value": "+425"
			},
			{
				"label": "魔法值",
				"value": "+425"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"point_booster",
					"vitality_booster",
					"energy_booster"
				]
			]
		},
		"buildsInto": [
			"bloodstone",
			"crellas_crozier",
			"octarine_core"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/soul_booster_png.png"
	},
	{
		"key": "dagon",
		"name": "达贡之神力（1级）",
		"nameEn": "Dagon (Level 1)",
		"kind": "component",
		"cost": 3000,
		"totalCost": 3000,
		"slots": 3,
		"dc": true,
		"npcReward": false,
		"effect": "主动：能量冲击\n释放高伤害的魔法爆发冲击敌方目标单位。可以升级。伤害：400 / 500 / 600 / 700 / 800魔法消耗：120 / 140 / 160 / 180 / 200",
		"values": [
			{
				"label": "全属性",
				"value": "+6 / 7 / 8 / 9 / 10"
			},
			{
				"label": "生命值",
				"value": "+200 / 210 / 220 / 230 / 240"
			},
			{
				"label": "魔法值",
				"value": "+350 / 375 / 400 / 425 / 450"
			},
			{
				"label": "施法距离",
				"value": "+60 / 90 / 120 / 150 / 180"
			}
		],
		"notes": [
			"立刻消灭幻象。",
			"以太透镜和达贡之神力提供的施法距离加成不会叠加。"
		],
		"recipe": {
			"cost": 1100,
			"components": [
				[
					"point_booster",
					"crown",
					"wizard_hat"
				]
			]
		},
		"buildsInto": [
			"dagon_2"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/dagon_png.png"
	},
	{
		"key": "maelstrom",
		"name": "漩涡",
		"nameEn": "Maelstrom",
		"kind": "component",
		"cost": 2950,
		"totalCost": 2950,
		"slots": 2,
		"dc": false,
		"npcReward": false,
		"effect": "被动：连环闪电\n攻击有25%几率释放一道连环闪电，在650范围内4个目标之间跳跃，闪电将造成110点魔法伤害。触发闪电时无视闪避。",
		"values": [
			{
				"label": "攻击力",
				"value": "+25"
			},
			{
				"label": "攻击速度",
				"value": "+25"
			}
		],
		"notes": [
			"幻象的攻击不会触发连环闪电。"
		],
		"recipe": {
			"cost": 900,
			"components": [
				[
					"mithril_hammer",
					"gloves"
				]
			]
		},
		"buildsInto": [
			"mjollnir"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/maelstrom_png.png"
	},
	{
		"key": "reaver",
		"name": "掠夺者之斧",
		"nameEn": "Reaver",
		"kind": "component",
		"cost": 2800,
		"totalCost": 2800,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "力量",
				"value": "+25"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"dc_apex",
			"dc_giants_ring",
			"dc_havoc_hammer",
			"overwhelming_blink",
			"satanic"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/reaver_png.png"
	},
	{
		"key": "ultimate_orb",
		"name": "极限法球",
		"nameEn": "Ultimate Orb",
		"kind": "component",
		"cost": 2800,
		"totalCost": 2800,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "全属性",
				"value": "+15"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"dc_spell_prism",
			"dc_telescope",
			"ethereal_blade",
			"skadi",
			"starforge"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/ultimate_orb_png.png"
	},
	{
		"key": "mystic_staff",
		"name": "神秘法杖",
		"nameEn": "Mystic Staff",
		"kind": "component",
		"cost": 2800,
		"totalCost": 2800,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "智力",
				"value": "+25"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"arcane_blink",
			"dc_apex",
			"dc_timeless_relic",
			"devastator",
			"wand_of_the_brine",
			"wind_waker"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/mystic_staff_png.png"
	},
	{
		"key": "eagle",
		"name": "鹰歌弓",
		"nameEn": "Eaglesong",
		"kind": "component",
		"cost": 2800,
		"totalCost": 2800,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "敏捷",
				"value": "+25"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"butterfly",
			"dc_apex",
			"swift_blink"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/eagle_png.png"
	},
	{
		"key": "witch_blade",
		"name": "巫师之刃",
		"nameEn": "Witch Blade",
		"kind": "component",
		"cost": 2775,
		"totalCost": 2775,
		"slots": 4,
		"dc": false,
		"npcReward": false,
		"effect": "被动：巫师之刃\n使下次攻击施加毒素，持续4秒，减缓25%移动速度，并且每秒造成0.75倍智力值的伤害。本次攻击具有克敌机先效果。",
		"values": [
			{
				"label": "攻击速度",
				"value": "+40"
			},
			{
				"label": "智力",
				"value": "+12"
			},
			{
				"label": "魔法恢复",
				"value": "+1.5"
			},
			{
				"label": "护甲",
				"value": "+5"
			},
			{
				"label": "弹道速度",
				"value": "+300"
			}
		],
		"notes": [
			"幻象不会施加巫师之刃效果"
		],
		"recipe": {
			"cost": 650,
			"components": [
				[
					"oblivion_staff",
					"chainmail"
				]
			]
		},
		"buildsInto": [
			"devastator"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/witch_blade_png.png"
	},
	{
		"key": "meteor_hammer",
		"name": "陨星锤",
		"nameEn": "Meteor Hammer",
		"kind": "component",
		"cost": 2750,
		"totalCost": 2750,
		"slots": 3,
		"dc": true,
		"npcReward": false,
		"effect": "主动：陨星锤\n持续施法 - 经过1秒持续施法，0.5秒后召唤一颗流星，打击400范围内敌人，造成0.75秒眩晕和150点冲击伤害。持续造成60点每秒伤害，持续6秒。非建筑单位还会被减速15%，持续6秒。对建筑造成75%伤害。",
		"values": [
			{
				"label": "力量",
				"value": "+6"
			},
			{
				"label": "敏捷",
				"value": "+6"
			},
			{
				"label": "智力",
				"value": "+22"
			},
			{
				"label": "技能增强",
				"value": "+6%"
			},
			{
				"label": "魔法恢复增强",
				"value": "+20%"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 300,
			"components": [
				[
					"kaya",
					"crown"
				]
			]
		},
		"buildsInto": [
			"starforge"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/meteor_hammer_png.png"
	},
	{
		"key": "echo_sabre",
		"name": "回音战刃",
		"nameEn": "Echo Sabre",
		"kind": "component",
		"cost": 2700,
		"totalCost": 2700,
		"slots": 3,
		"dc": false,
		"npcReward": false,
		"effect": "被动：回音一击\n近战攻击可以快速攻击两次。两次攻击都将减缓100%移动速度，第一次持续0.8秒。",
		"values": [
			{
				"label": "攻击力",
				"value": "+20"
			},
			{
				"label": "力量",
				"value": "+15"
			},
			{
				"label": "魔法恢复",
				"value": "+1.75"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"ogre_axe",
					"broadsword",
					"void_stone"
				]
			]
		},
		"buildsInto": [
			"harpoon"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/echo_sabre_png.png"
	},
	{
		"key": "necronomicon",
		"name": "死灵书（1级）",
		"nameEn": "Necronomicon (Level 1)",
		"kind": "component",
		"cost": 2700,
		"totalCost": 2700,
		"slots": 2,
		"dc": true,
		"npcReward": false,
		"effect": "主动：召唤死灵\n召唤一个死灵战士和死灵射手为你作战，持续60秒。\n战士：\n每次攻击燃烧魔法，并且对将其击杀的单位造成魔法伤害。3级时获得真实视域。生命值：800 / 1200 / 1600攻击力：25 / 45 / 65法力损毁伤害：30 / 40 / 50遗愿伤害：600 / 700 / 800\n射手：\n拥有提升移动速度与攻击速度的被动光环。3级时拥有主动施放的净化技能。生命值：800 / 1200 / 1600攻击力：37 / 57 / 75光环移动速度：5 / 7 / 9光环作用范围：1200",
		"values": [
			{
				"label": "力量",
				"value": "+8 / 14 / 20"
			},
			{
				"label": "智力",
				"value": "+16 / 22 / 28"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 1250,
			"components": [
				[
					"staff_of_wizardry",
					"belt_of_strength"
				]
			]
		},
		"buildsInto": [
			"necronomicon_2"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/necronomicon_png.png"
	},
	{
		"key": "dc_enchanted_quiver",
		"name": "魔力箭袋",
		"nameEn": "Enchanted Quiver",
		"kind": "component",
		"cost": 2700,
		"totalCost": 2700,
		"slots": 2,
		"dc": true,
		"npcReward": false,
		"effect": "被动：必然打击\n下次攻击造成275点额外魔法伤害并且拥有克敌机先。远程攻击者攻击时还将获得+385 攻击距离。",
		"values": [
			{
				"label": "攻击力",
				"value": "+16"
			},
			{
				"label": "智力",
				"value": "+12"
			},
			{
				"label": "攻击距离（仅远程）",
				"value": "+85"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 700,
			"components": [
				[
					"broadsword",
					"staff_of_wizardry"
				]
			]
		},
		"buildsInto": [
			"dc_ballista"
		],
		"heroes": [],
		"img": "/events/mili/items/dc_enchanted_quiver.png"
	},
	{
		"key": "cyclone",
		"name": "Eul的神圣法杖",
		"nameEn": "Eul's Scepter of Divinity",
		"kind": "component",
		"cost": 2600,
		"totalCost": 2600,
		"slots": 3,
		"dc": false,
		"npcReward": false,
		"effect": "主动：龙卷风\n使目标单位被卷入龙卷风中，持续2.5秒，并处于无敌状态。只能对敌方单位或自身使用龙卷风。敌方单位落地后将受到50点魔法伤害。驱散类型：弱驱散",
		"values": [
			{
				"label": "智力",
				"value": "+10"
			},
			{
				"label": "魔法恢复",
				"value": "+2.5"
			},
			{
				"label": "移动速度",
				"value": "+20"
			}
		],
		"notes": [
			"不能对队友使用龙卷风。",
			"对自己施放龙卷风时无视减益免疫。",
			"龙卷风可以驱散部分正面和负面状态。",
			"龙卷风持续时间不受状态抗性影响。"
		],
		"recipe": {
			"cost": 675,
			"components": [
				[
					"staff_of_wizardry",
					"void_stone",
					"wind_lace"
				]
			]
		},
		"buildsInto": [
			"wind_waker"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/cyclone_png.png"
	},
	{
		"key": "consecrated_wraps",
		"name": "圣化护服",
		"nameEn": "Consecrated Wraps",
		"kind": "component",
		"cost": 2600,
		"totalCost": 2600,
		"slots": 3,
		"dc": true,
		"npcReward": false,
		"effect": "被动：神圣化\n每4秒获得一点能量，最多为3点。获得一点能量时，移动速度提升15%，持续5秒。只要受到伤害，所有能量都会被消耗，并获得全伤害护盾，持续5秒，每点能量可以吸收120点伤害（最高为360点）。",
		"values": [
			{
				"label": "魔法抗性",
				"value": "+12%"
			},
			{
				"label": "全属性",
				"value": "+5"
			},
			{
				"label": "生命值",
				"value": "+250"
			}
		],
		"notes": [
			"受到伤害后4秒内无法获得能量。",
			"对自身的伤害和生命流失伤害无法移除能量。",
			"移动速度加成效果不会叠加。"
		],
		"recipe": {
			"cost": 700,
			"components": [
				[
					"vitality_booster",
					"shawl",
					"crown"
				]
			]
		},
		"buildsInto": [
			"dc_arcanists_armor"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/consecrated_wraps_png.png"
	},
	{
		"key": "phylactery",
		"name": "灵匣",
		"nameEn": "Phylactery",
		"kind": "component",
		"cost": 2600,
		"totalCost": 2600,
		"slots": 3,
		"dc": false,
		"npcReward": false,
		"effect": "被动：法术强化\n下个对敌人施放的单体技能会单独对目标造成130点额外伤害，并且减缓40%移动速度，持续2秒。",
		"values": [
			{
				"label": "全属性",
				"value": "+6"
			},
			{
				"label": "生命恢复",
				"value": "+5.5"
			},
			{
				"label": "魔法恢复",
				"value": "+2.25"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 200,
			"components": [
				[
					"pers",
					"diadem"
				]
			]
		},
		"buildsInto": [
			"caduceus",
			"dc_khanda"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/phylactery_png.png"
	},
	{
		"key": "solar_crest",
		"name": "炎阳纹章",
		"nameEn": "Solar Crest",
		"kind": "component",
		"cost": 2575,
		"totalCost": 2575,
		"slots": 5,
		"dc": true,
		"npcReward": false,
		"effect": "主动：日耀\n对友军施放可以提供5点护甲，60攻击速度，15%移动速度和350点生命的物理伤害护盾。对自身施放时护甲、移动速度和攻击速度加成为50%效果。持续时间：7\n\n不同英雄拥有的炎阳纹章施加的日耀效果可以叠加，与长盾施加的护盾也能叠加。",
		"values": [
			{
				"label": "护甲",
				"value": "+7"
			},
			{
				"label": "移动速度",
				"value": "+25"
			},
			{
				"label": "魔法值",
				"value": "+200"
			},
			{
				"label": "生命值",
				"value": "+200"
			}
		],
		"notes": [
			"与长盾共享冷却时间。"
		],
		"recipe": {
			"cost": 600,
			"components": [
				[
					"pavise",
					"chainmail",
					"wind_lace"
				]
			]
		},
		"buildsInto": [
			"dc_trickster_cloak"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/solar_crest_png.png"
	},
	{
		"key": "specialists_array",
		"name": "行家阵列",
		"nameEn": "Specialist's Array",
		"kind": "component",
		"cost": 2550,
		"totalCost": 2550,
		"slots": 2,
		"dc": false,
		"npcReward": false,
		"effect": "被动：分裂射击\n远程攻击有30%的概率向非原攻击目标的前方120度角内、攻击距离+150距离内的最多2个附近敌人发射额外弹道。额外弹道造成20 + 75%普通攻击伤害，并且不会触发击中效果。主攻击造成20 + 100%普通攻击伤害。",
		"values": [
			{
				"label": "敏捷",
				"value": "+15"
			},
			{
				"label": "攻击力",
				"value": "+20"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 550,
			"components": [
				[
					"blade_of_alacrity",
					"broadsword"
				]
			]
		},
		"buildsInto": [
			"hydras_breath"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/specialists_array_png.png"
	},
	{
		"key": "armlet",
		"name": "莫尔迪基安的臂章",
		"nameEn": "Armlet of Mordiggian",
		"kind": "component",
		"cost": 2500,
		"totalCost": 2500,
		"slots": 3,
		"dc": false,
		"npcReward": false,
		"effect": "开关：邪恶之力\n开启后邪恶之力将提供+35点攻击力、+25点力量和+4点护甲，但每秒失去45点生命值。开启邪恶之力后生命流失并不会导致死亡，关闭邪恶之力后力量降低也不会导致死亡。",
		"values": [
			{
				"label": "攻击力",
				"value": "+15"
			},
			{
				"label": "攻击速度",
				"value": "+25"
			},
			{
				"label": "护甲",
				"value": "+6"
			},
			{
				"label": "生命恢复",
				"value": "+5"
			}
		],
		"notes": [
			"力量值的变化会影响血量上限和当前生命值，但是不会致死。",
			"力量的增加将在0.6秒内完成。",
			"开启或关闭邪恶之力并不会打断持续施法。"
		],
		"recipe": {
			"cost": 625,
			"components": [
				[
					"helm_of_iron_will",
					"gloves",
					"blades_of_attack"
				]
			]
		},
		"buildsInto": [
			"berserkers_sabatons"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/armlet_png.png"
	},
	{
		"key": "blink",
		"name": "闪烁匕首",
		"nameEn": "Blink Dagger",
		"kind": "component",
		"cost": 2250,
		"totalCost": 2250,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "主动：闪烁\n传送到最远1200距离的位置。受到来自敌方英雄或肉山的攻击时，闪烁匕首将在3秒内无法使用。",
		"values": [],
		"notes": [
			"快速点击两次会将自己往己方泉水方向传送。"
		],
		"recipe": null,
		"buildsInto": [
			"arcane_blink",
			"overwhelming_blink",
			"swift_blink"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/blink_png.png"
	},
	{
		"key": "rod_of_atos",
		"name": "阿托斯之棍",
		"nameEn": "Rod of Atos",
		"kind": "component",
		"cost": 2250,
		"totalCost": 2250,
		"slots": 2,
		"dc": true,
		"npcReward": false,
		"effect": "主动：致残\n缠绕目标2秒。\n\n对目标和弹道穿过的所有单位造成100点魔法伤害。",
		"values": [
			{
				"label": "智力",
				"value": "+15"
			},
			{
				"label": "生命值",
				"value": "+275"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 250,
			"components": [
				[
					"staff_of_wizardry",
					"vitality_booster"
				]
			]
		},
		"buildsInto": [
			"gungir"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/rod_of_atos_png.png"
	},
	{
		"key": "force_staff",
		"name": "原力法杖",
		"nameEn": "Force Staff",
		"kind": "component",
		"cost": 2200,
		"totalCost": 2200,
		"slots": 2,
		"dc": false,
		"npcReward": false,
		"effect": "主动：原力\n将任何目标单位向其面对方向推进600距离。",
		"values": [
			{
				"label": "智力",
				"value": "+10"
			},
			{
				"label": "生命值",
				"value": "+175"
			}
		],
		"notes": [
			"原力法杖不会打断目标的动作。",
			"对时间结界，决斗或黑洞内的单位无效。",
			"原力法杖对敌人施放时施法距离为850。"
		],
		"recipe": {
			"cost": 950,
			"components": [
				[
					"staff_of_wizardry",
					"fluffy_hat"
				]
			]
		},
		"buildsInto": [
			"caduceus",
			"dc_force_boots",
			"hurricane_pike"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/force_staff_png.png"
	},
	{
		"key": "vladmir",
		"name": "弗拉迪米尔的祭品",
		"nameEn": "Vladmir's Offering",
		"kind": "component",
		"cost": 2200,
		"totalCost": 2200,
		"slots": 4,
		"dc": false,
		"npcReward": false,
		"effect": "被动：弗拉迪米尔光环\n向周围队友提供20%吸血，18%攻击力加成，1点/秒魔法恢复和1点护甲。作用范围：1200",
		"values": [
			{
				"label": "护甲",
				"value": "+2"
			},
			{
				"label": "魔法恢复",
				"value": "+0.75"
			}
		],
		"notes": [
			"攻击非英雄单位的吸血效果减少至12%。"
		],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"buckler",
					"ring_of_basilius",
					"lifesteal",
					"blades_of_attack"
				]
			]
		},
		"buildsInto": [
			"ristuls_devotion"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/vladmir_png.png"
	},
	{
		"key": "demon_edge",
		"name": "恶魔刀锋",
		"nameEn": "Demon Edge",
		"kind": "component",
		"cost": 2200,
		"totalCost": 2200,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "攻击力",
				"value": "+40"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"dc_vindicators_axe",
			"greater_crit",
			"monkey_king_bar"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/demon_edge_png.png"
	},
	{
		"key": "glimmer_cape",
		"name": "微光披风",
		"nameEn": "Glimmer Cape",
		"kind": "component",
		"cost": 2150,
		"totalCost": 2150,
		"slots": 2,
		"dc": false,
		"npcReward": false,
		"effect": "主动： 微光\n经过0.5秒延迟后，自身或者友方目标单位进入隐身状态， 获得20移动速度加成和可以吸收最多375点伤害的魔法护盾。持续5秒。可以在持续施法时施放。",
		"values": [
			{
				"label": "魔法抗性",
				"value": "+20%"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 800,
			"components": [
				[
					"shadow_amulet",
					"shawl"
				]
			]
		},
		"buildsInto": [
			"dc_trickster_cloak"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/glimmer_cape_png.png"
	},
	{
		"key": "aether_lens",
		"name": "以太透镜",
		"nameEn": "Aether Lens",
		"kind": "component",
		"cost": 2100,
		"totalCost": 2100,
		"slots": 2,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "魔法值",
				"value": "+300"
			},
			{
				"label": "魔法恢复",
				"value": "+2.5"
			},
			{
				"label": "施法距离",
				"value": "+200"
			}
		],
		"notes": [
			"以太透镜和达贡之神力提供的施法距离加成不会叠加。"
		],
		"recipe": {
			"cost": 600,
			"components": [
				[
					"energy_booster",
					"void_stone"
				]
			]
		},
		"buildsInto": [
			"dc_force_boots",
			"dc_telescope"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/aether_lens_png.png"
	},
	{
		"key": "dc_quickening_charm",
		"name": "加速护符",
		"nameEn": "Quickening Charm",
		"kind": "component",
		"cost": 2000,
		"totalCost": 2000,
		"slots": 2,
		"dc": true,
		"npcReward": false,
		"effect": "被动：冷却时间减少\n降低所有技能和物品的冷却时间。",
		"values": [
			{
				"label": "冷却时间减少",
				"value": "+12%"
			},
			{
				"label": "生命恢复",
				"value": "+7.5"
			},
			{
				"label": "魔法恢复",
				"value": "+2.75"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 600,
			"components": [
				[
					"pers"
				]
			]
		},
		"buildsInto": [
			"dc_spell_prism"
		],
		"heroes": [],
		"img": "/events/mili/items/dc_quickening_charm.png"
	},
	{
		"key": "yasha",
		"name": "夜叉",
		"nameEn": "Yasha",
		"kind": "component",
		"cost": 2000,
		"totalCost": 2000,
		"slots": 2,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "敏捷",
				"value": "+16"
			},
			{
				"label": "攻击速度",
				"value": "+15"
			},
			{
				"label": "移动速度",
				"value": "+6%"
			}
		],
		"notes": [
			"不会与其他夜叉、散夜对剑以及幻影斧提供的移动速度加成叠加。"
		],
		"recipe": {
			"cost": 550,
			"components": [
				[
					"blade_of_alacrity",
					"boots_of_elves"
				]
			]
		},
		"buildsInto": [
			"dc_trident",
			"dc_vindicators_axe",
			"manta",
			"sange_and_yasha",
			"yasha_and_kaya"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/yasha_png.png"
	},
	{
		"key": "kaya",
		"name": "慧光",
		"nameEn": "Kaya",
		"kind": "component",
		"cost": 2000,
		"totalCost": 2000,
		"slots": 2,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "智力",
				"value": "+16"
			},
			{
				"label": "技能增强",
				"value": "+6%"
			},
			{
				"label": "魔法恢复增强",
				"value": "+20%"
			}
		],
		"notes": [
			"多个相同物品不会叠加。"
		],
		"recipe": {
			"cost": 550,
			"components": [
				[
					"staff_of_wizardry",
					"robe"
				]
			]
		},
		"buildsInto": [
			"dc_trident",
			"kaya_and_sange",
			"meteor_hammer",
			"wand_of_the_brine",
			"yasha_and_kaya"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/kaya_png.png"
	},
	{
		"key": "hyperstone",
		"name": "振奋宝石",
		"nameEn": "Hyperstone",
		"kind": "component",
		"cost": 2000,
		"totalCost": 2000,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "攻击速度",
				"value": "+60"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"assault",
			"dc_elven_tunic",
			"mjollnir",
			"moon_shard"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/hyperstone_png.png"
	},
	{
		"key": "sange",
		"name": "散华",
		"nameEn": "Sange",
		"kind": "component",
		"cost": 2000,
		"totalCost": 2000,
		"slots": 2,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "力量",
				"value": "+16"
			},
			{
				"label": "减速抗性",
				"value": "+25%"
			},
			{
				"label": "生命回复",
				"value": "+16%"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 550,
			"components": [
				[
					"ogre_axe",
					"belt_of_strength"
				]
			]
		},
		"buildsInto": [
			"dc_minotaur_horn",
			"dc_paladin_sword",
			"dc_trident",
			"kaya_and_sange",
			"sange_and_yasha"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/sange_png.png"
	},
	{
		"key": "lesser_crit",
		"name": "水晶剑",
		"nameEn": "Crystalys",
		"kind": "component",
		"cost": 2000,
		"totalCost": 2000,
		"slots": 2,
		"dc": false,
		"npcReward": false,
		"effect": "被动：致命一击\n每次攻击时有30%概率造成160%伤害。",
		"values": [
			{
				"label": "攻击力",
				"value": "+32"
			}
		],
		"notes": [
			"在攻击建筑物时不会触发致命一击。"
		],
		"recipe": {
			"cost": 200,
			"components": [
				[
					"claymore",
					"blades_of_attack"
				]
			]
		},
		"buildsInto": [
			"dc_khanda",
			"greater_crit"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/lesser_crit_png.png"
	},
	{
		"key": "dc_vambrace",
		"name": "臂甲",
		"nameEn": "Vambrace",
		"kind": "component",
		"cost": 2000,
		"totalCost": 2000,
		"slots": 4,
		"dc": true,
		"npcReward": false,
		"effect": "主动：切换属性\n激活后可在力量、敏捷和智力之间切换当前生效的属性。臂甲提供+15点选定属性，并提供+10点其他两种属性。\n\n力量：+175点生命，+3点/秒生命恢复。\n敏捷：+6点护甲，+20攻击速度。\n智力：+10%最大魔法值，+3点/秒魔法恢复。",
		"values": [
			{
				"label": "所选属性",
				"value": "+15"
			},
			{
				"label": "其他两种属性",
				"value": "+10"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 990,
			"components": [
				[
					"bracer",
					"bracer"
				],
				[
					"null_talisman",
					"null_talisman"
				],
				[
					"wraith_band",
					"wraith_band"
				]
			]
		},
		"buildsInto": [
			"dc_apex",
			"treads_of_ermacor"
		],
		"heroes": [],
		"img": "/events/mili/items/dc_vambrace.png"
	},
	{
		"key": "dragon_lance",
		"name": "魔龙枪",
		"nameEn": "Dragon Lance",
		"kind": "component",
		"cost": 2000,
		"totalCost": 2000,
		"slots": 2,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "敏捷",
				"value": "+15"
			},
			{
				"label": "力量",
				"value": "+10"
			},
			{
				"label": "攻击距离（仅远程）",
				"value": "+130"
			},
			{
				"label": "攻击距离（仅近战）",
				"value": "+25"
			}
		],
		"notes": [
			"来自魔龙枪和升级物品的攻击距离加成不会叠加。"
		],
		"recipe": {
			"cost": 550,
			"components": [
				[
					"blade_of_alacrity",
					"belt_of_strength"
				]
			]
		},
		"buildsInto": [
			"dc_ballista",
			"harpoon",
			"hurricane_pike",
			"hydras_breath"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/dragon_lance_png.png"
	},
	{
		"key": "vampire_fangs",
		"name": "吸血鬼獠牙",
		"nameEn": "Vampire Fangs",
		"kind": "component",
		"cost": 1850,
		"totalCost": 1850,
		"slots": 2,
		"dc": true,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "吸血",
				"value": "+16%"
			},
			{
				"label": "技能吸血",
				"value": "+12%"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 300,
			"components": [
				[
					"lifesteal",
					"voodoo_mask"
				]
			]
		},
		"buildsInto": [
			"dc_paladin_sword"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/vampire_fangs_png.png"
	},
	{
		"key": "mask_of_madness",
		"name": "疯狂面具",
		"nameEn": "Mask of Madness",
		"kind": "component",
		"cost": 1800,
		"totalCost": 1800,
		"slots": 2,
		"dc": false,
		"npcReward": false,
		"effect": "主动：狂热\n攻击速度提升100，移动速度提升6%/12%（远程/近战），减速抗性提升15%/30%（远程/近战），但是护甲降低7点，并且被沉默。持续6秒。\n\n被动：吸血\n攻击者每次攻击都将根据造成伤害的一定百分比回复生命值。",
		"values": [
			{
				"label": "攻击力",
				"value": "+15"
			},
			{
				"label": "攻击速度",
				"value": "+10"
			},
			{
				"label": "吸血",
				"value": "+22%"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"lifesteal",
					"quarterstaff"
				]
			]
		},
		"buildsInto": [
			"dc_vindicators_axe",
			"slippers_of_the_abyss"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/mask_of_madness_png.png"
	},
	{
		"key": "mekansm",
		"name": "梅肯斯姆",
		"nameEn": "Mekansm",
		"kind": "component",
		"cost": 1775,
		"totalCost": 1775,
		"slots": 2,
		"dc": true,
		"npcReward": false,
		"effect": "主动：回复\n为1200范围内友方单位回复250点生命值。\n\n被动：梅肯斯姆光环\n提升1200范围内友方单位2.5点/秒生命恢复。\n\n不同英雄拥有的梅肯斯姆施加的回复治疗可以叠加。",
		"values": [
			{
				"label": "护甲",
				"value": "+5"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 850,
			"components": [
				[
					"headdress",
					"chainmail"
				]
			]
		},
		"buildsInto": [
			"guardian_greaves"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/mekansm_png.png"
	},
	{
		"key": "vanguard",
		"name": "先锋盾",
		"nameEn": "Vanguard",
		"kind": "component",
		"cost": 1700,
		"totalCost": 1700,
		"slots": 2,
		"dc": false,
		"npcReward": false,
		"effect": "被动：伤害格挡\n拥有60%几率格挡伤害，近战英雄可格挡50点伤害，远程英雄可格挡25点。",
		"values": [
			{
				"label": "生命值",
				"value": "+250"
			},
			{
				"label": "生命恢复",
				"value": "+4.5"
			}
		],
		"notes": [
			"多种伤害格挡物品的效果互不叠加。"
		],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"vitality_booster",
					"ring_of_health"
				]
			]
		},
		"buildsInto": [
			"crimson_guard",
			"dc_minotaur_horn"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/vanguard_png.png"
	},
	{
		"key": "ring_of_tarrasque",
		"name": "恐鳌之戒",
		"nameEn": "Ring of Tarrasque",
		"kind": "component",
		"cost": 1700,
		"totalCost": 1700,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "生命恢复",
				"value": "+12"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"dc_boots_of_bearing",
			"pipe",
			"refresher"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/ring_of_tarrasque_png.png"
	},
	{
		"key": "pelt_of_the_old_wolf",
		"name": "暮狼毛皮",
		"nameEn": "Pelt of the Old Wolf",
		"kind": "component",
		"cost": 1700,
		"totalCost": 1700,
		"slots": 3,
		"dc": true,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "护甲",
				"value": "+4"
			},
			{
				"label": "移动速度",
				"value": "+25"
			},
			{
				"label": "闪避",
				"value": "+16%"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"wind_lace",
					"ring_of_protection",
					"talisman_of_evasion"
				]
			]
		},
		"buildsInto": [
			"dc_elven_tunic"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/pelt_of_the_old_wolf_png.png"
	},
	{
		"key": "veil_of_discord",
		"name": "纷争面纱",
		"nameEn": "Veil of Discord",
		"kind": "component",
		"cost": 1700,
		"totalCost": 1700,
		"slots": 3,
		"dc": false,
		"npcReward": false,
		"effect": "主动：法术虚弱\n发出一波弱化冲击，使900范围内敌方英雄受到的技能伤害增加8%。可以在持续施法期间施放。持续时间：16秒。",
		"values": [
			{
				"label": "生命值",
				"value": "+175"
			},
			{
				"label": "智力",
				"value": "+10"
			},
			{
				"label": "技能吸血",
				"value": "+18%"
			}
		],
		"notes": [
			"法术虚弱不与血精石的法术虚弱光环叠加。"
		],
		"recipe": {
			"cost": 350,
			"components": [
				[
					"voodoo_mask",
					"robe",
					"fluffy_hat"
				]
			]
		},
		"buildsInto": [
			"bloodstone"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/veil_of_discord_png.png"
	},
	{
		"key": "tiara_of_selemene",
		"name": "赛莉蒙妮之冠",
		"nameEn": "Tiara of Selemene",
		"kind": "component",
		"cost": 1700,
		"totalCost": 1700,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "魔法恢复",
				"value": "+5"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"octarine_core",
			"refresher"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/tiara_of_selemene_png.png"
	},
	{
		"key": "oblivion_staff",
		"name": "空明杖",
		"nameEn": "Oblivion Staff",
		"kind": "component",
		"cost": 1625,
		"totalCost": 1625,
		"slots": 3,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "智力",
				"value": "+10"
			},
			{
				"label": "攻击速度",
				"value": "+35"
			},
			{
				"label": "魔法恢复",
				"value": "+1.25"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"blitz_knuckles",
					"robe",
					"sobi_mask"
				]
			]
		},
		"buildsInto": [
			"bloodthorn",
			"orchid",
			"witch_blade"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/oblivion_staff_png.png"
	},
	{
		"key": "ancient_janggo",
		"name": "韧鼓",
		"nameEn": "Drum of Endurance",
		"kind": "component",
		"cost": 1625,
		"totalCost": 1625,
		"slots": 3,
		"dc": false,
		"npcReward": false,
		"effect": "主动：坚韧\n为周围友军提供+35攻速加成和+13%移动速度加成，持续6秒。作用范围：1200\n\n被动：迅捷光环\n为周围友军提供15移动速度和2.5点/秒生命恢复。作用范围：1200",
		"values": [
			{
				"label": "力量",
				"value": "+8"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 525,
			"components": [
				[
					"headdress",
					"belt_of_strength",
					"wind_lace"
				]
			]
		},
		"buildsInto": [
			"dc_boots_of_bearing"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/ancient_janggo_png.png"
	},
	{
		"key": "mithril_hammer",
		"name": "秘银锤",
		"nameEn": "Mithril Hammer",
		"kind": "component",
		"cost": 1600,
		"totalCost": 1600,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "攻击力",
				"value": "+24"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"black_king_bar",
			"dc_havoc_hammer",
			"desolator",
			"maelstrom"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/mithril_hammer_png.png"
	},
	{
		"key": "arcane_boots",
		"name": "奥术鞋",
		"nameEn": "Arcane Boots",
		"kind": "component",
		"cost": 1500,
		"totalCost": 1500,
		"slots": 3,
		"dc": false,
		"npcReward": false,
		"effect": "主动：补充\n回复英雄周围友方单位150点魔法。作用范围：1200\n\n被动：王者光环\n提升友方单位1点/秒魔法恢复。作用范围：1200\n多个鞋类物品提供的移动速度加成不叠加。",
		"values": [
			{
				"label": "移动速度",
				"value": "+50"
			},
			{
				"label": "魔法恢复",
				"value": "+0.25"
			},
			{
				"label": "魔法值",
				"value": "+150"
			}
		],
		"notes": [
			"米波的克隆体不能使用。"
		],
		"recipe": {
			"cost": 325,
			"components": [
				[
					"boots",
					"ring_of_basilius",
					"wizard_hat"
				]
			]
		},
		"buildsInto": [
			"guardian_greaves"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/arcane_boots_png.png"
	},
	{
		"key": "ghost",
		"name": "幽魂权杖",
		"nameEn": "Ghost Scepter",
		"kind": "component",
		"cost": 1500,
		"totalCost": 1500,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "主动：幽灵形态\n进入虚无状态，持续4秒，期间对物理伤害免疫，但是无法发动攻击，而且受到的魔法伤害额外增加-30%。",
		"values": [
			{
				"label": "全属性",
				"value": "+5"
			}
		],
		"notes": [
			"如果在开启期间进入减益免疫状态，幽魂效果将会中止。如果在减益免疫状态下开启权杖将不会拥有幽魂效果。",
			"和所有幽魂权杖升级物品共享冷却时间。"
		],
		"recipe": null,
		"buildsInto": [
			"crellas_crozier",
			"ethereal_blade"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/ghost_png.png"
	},
	{
		"key": "phase_boots",
		"name": "相位鞋",
		"nameEn": "Phase Boots",
		"kind": "component",
		"cost": 1450,
		"totalCost": 1450,
		"slots": 3,
		"dc": false,
		"npcReward": false,
		"effect": "主动：相位移动\n提升移动速度并使你可以穿越单位，转身也更快，持续3秒。近战英雄提升20%移动速度，远程英雄提升10%移动速度。\n多个鞋类物品提供的移动速度加成不叠加。",
		"values": [
			{
				"label": "移动速度（远程英雄）",
				"value": "+45"
			},
			{
				"label": "移动速度（近战英雄）",
				"value": "+55"
			},
			{
				"label": "攻击力",
				"value": "+15"
			},
			{
				"label": "护甲",
				"value": "+4"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"boots",
					"chainmail",
					"blades_of_attack"
				]
			]
		},
		"buildsInto": [
			"berserkers_sabatons",
			"slippers_of_the_abyss"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/phase_boots_png.png"
	},
	{
		"key": "power_treads",
		"name": "动力鞋",
		"nameEn": "Power Treads",
		"kind": "component",
		"cost": 1400,
		"totalCost": 1400,
		"slots": 3,
		"dc": false,
		"npcReward": false,
		"effect": "主动：属性切换\n将附加属性在力量，敏捷以及智力三者间切换，选择+10点力量，+10点敏捷或+10点智力。\n多个鞋类物品提供的移动速度加成不叠加。",
		"values": [
			{
				"label": "移动速度（远程英雄）",
				"value": "+45"
			},
			{
				"label": "移动速度（近战英雄）",
				"value": "+55"
			},
			{
				"label": "所选属性",
				"value": "+10"
			},
			{
				"label": "攻击速度",
				"value": "+25"
			}
		],
		"notes": [
			"动力鞋可以使用力量腰带、精灵布带或法师长袍合成。"
		],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"boots",
					"gloves",
					"belt_of_strength"
				],
				[
					"boots",
					"gloves",
					"robe"
				],
				[
					"boots",
					"gloves",
					"boots_of_elves"
				]
			]
		},
		"buildsInto": [
			"treads_of_ermacor"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/power_treads_png.png"
	},
	{
		"key": "pers",
		"name": "坚韧球",
		"nameEn": "Perseverance",
		"kind": "component",
		"cost": 1400,
		"totalCost": 1400,
		"slots": 2,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "生命恢复",
				"value": "+5.5"
			},
			{
				"label": "魔法恢复",
				"value": "+2.25"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"ring_of_health",
					"void_stone"
				]
			]
		},
		"buildsInto": [
			"bfury",
			"dc_quickening_charm",
			"mage_slayer",
			"phylactery"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/pers_png.png"
	},
	{
		"key": "platemail",
		"name": "板甲",
		"nameEn": "Platemail",
		"kind": "component",
		"cost": 1400,
		"totalCost": 1400,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "护甲",
				"value": "+10"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"assault",
			"shivas_guard"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/platemail_png.png"
	},
	{
		"key": "claymore",
		"name": "大剑",
		"nameEn": "Claymore",
		"kind": "component",
		"cost": 1350,
		"totalCost": 1350,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "攻击力",
				"value": "+20"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"lesser_crit",
			"orchid",
			"satanic"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/claymore_png.png"
	},
	{
		"key": "talisman_of_evasion",
		"name": "闪避护符",
		"nameEn": "Talisman of Evasion",
		"kind": "component",
		"cost": 1300,
		"totalCost": 1300,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "闪避",
				"value": "+15%"
			}
		],
		"notes": [
			"与其他闪避效果为非线性叠加。"
		],
		"recipe": null,
		"buildsInto": [
			"butterfly",
			"dc_elven_tunic",
			"pelt_of_the_old_wolf",
			"radiance",
			"slippers_of_the_abyss"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/talisman_of_evasion_png.png"
	},
	{
		"key": "pavise",
		"name": "长盾",
		"nameEn": "Pavise",
		"kind": "component",
		"cost": 1250,
		"totalCost": 1250,
		"slots": 3,
		"dc": true,
		"npcReward": false,
		"effect": "主动：保护\n对友军施放后施加可以吸收250点物理伤害的护盾。持续时间：7秒。\n\n不同英雄拥有的长盾和炎阳纹章施加的护盾可以叠加。",
		"values": [
			{
				"label": "护甲",
				"value": "+3"
			},
			{
				"label": "魔法值",
				"value": "+175"
			},
			{
				"label": "生命值",
				"value": "+175"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 575,
			"components": [
				[
					"wizard_hat",
					"fluffy_hat",
					"ring_of_protection"
				]
			]
		},
		"buildsInto": [
			"solar_crest"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/pavise_png.png"
	},
	{
		"key": "point_booster",
		"name": "精气之球",
		"nameEn": "Point Booster",
		"kind": "component",
		"cost": 1200,
		"totalCost": 1200,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "魔法值",
				"value": "+175"
			},
			{
				"label": "生命值",
				"value": "+175"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"dagon",
			"gungir",
			"soul_booster",
			"ultimate_scepter"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/point_booster_png.png"
	},
	{
		"key": "falcon_blade",
		"name": "猎鹰战刃",
		"nameEn": "Falcon Blade",
		"kind": "component",
		"cost": 1125,
		"totalCost": 1125,
		"slots": 3,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "生命值",
				"value": "+200"
			},
			{
				"label": "魔法恢复",
				"value": "+1.8"
			},
			{
				"label": "攻击力",
				"value": "+14"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 250,
			"components": [
				[
					"blades_of_attack",
					"fluffy_hat",
					"sobi_mask"
				]
			]
		},
		"buildsInto": [
			"dc_princes_knife"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/falcon_blade_png.png"
	},
	{
		"key": "diadem",
		"name": "宝冕",
		"nameEn": "Diadem",
		"kind": "component",
		"cost": 1000,
		"totalCost": 1000,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "全属性",
				"value": "+6"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"manta",
			"phylactery"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/diadem_png.png"
	},
	{
		"key": "blade_of_alacrity",
		"name": "欢欣之刃",
		"nameEn": "Blade of Alacrity",
		"kind": "component",
		"cost": 1000,
		"totalCost": 1000,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "敏捷",
				"value": "+10"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"dragon_lance",
			"specialists_array",
			"ultimate_scepter",
			"yasha"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/blade_of_alacrity_png.png"
	},
	{
		"key": "vitality_booster",
		"name": "活力之球",
		"nameEn": "Vitality Booster",
		"kind": "component",
		"cost": 1000,
		"totalCost": 1000,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "生命值",
				"value": "+250"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"consecrated_wraps",
			"rod_of_atos",
			"soul_booster",
			"vanguard"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/vitality_booster_png.png"
	},
	{
		"key": "blitz_knuckles",
		"name": "闪电指套",
		"nameEn": "Blitz Knuckles",
		"kind": "component",
		"cost": 1000,
		"totalCost": 1000,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "攻击速度",
				"value": "+35"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"monkey_king_bar",
			"oblivion_staff"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/blitz_knuckles_png.png"
	},
	{
		"key": "broadsword",
		"name": "阔剑",
		"nameEn": "Broadsword",
		"kind": "component",
		"cost": 1000,
		"totalCost": 1000,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "攻击力",
				"value": "+15"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"bfury",
			"dc_enchanted_quiver",
			"dc_penta_edged_sword",
			"echo_sabre",
			"specialists_array"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/broadsword_png.png"
	},
	{
		"key": "ogre_axe",
		"name": "食人魔之斧",
		"nameEn": "Ogre Axe",
		"kind": "component",
		"cost": 1000,
		"totalCost": 1000,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "力量",
				"value": "+10"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"black_king_bar",
			"dc_giants_ring",
			"echo_sabre",
			"sange",
			"ultimate_scepter"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/ogre_axe_png.png"
	},
	{
		"key": "staff_of_wizardry",
		"name": "魔力法杖",
		"nameEn": "Staff of Wizardry",
		"kind": "component",
		"cost": 1000,
		"totalCost": 1000,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "智力",
				"value": "+10"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"cyclone",
			"dc_enchanted_quiver",
			"force_staff",
			"kaya",
			"necronomicon",
			"rod_of_atos",
			"ultimate_scepter"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/staff_of_wizardry_png.png"
	},
	{
		"key": "helm_of_iron_will",
		"name": "铁意头盔",
		"nameEn": "Helm of Iron Will",
		"kind": "component",
		"cost": 975,
		"totalCost": 975,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "护甲",
				"value": "+4"
			},
			{
				"label": "生命恢复",
				"value": "+4"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"armlet",
			"crimson_guard",
			"watchers_gaze"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/helm_of_iron_will_png.png"
	},
	{
		"key": "splintmail",
		"name": "片甲",
		"nameEn": "Splintmail",
		"kind": "component",
		"cost": 950,
		"totalCost": 950,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "护甲",
				"value": "+7"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"ristuls_devotion",
			"shivas_guard"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/splintmail_png.png"
	},
	{
		"key": "lifesteal",
		"name": "吸血面具",
		"nameEn": "Morbid Mask",
		"kind": "component",
		"cost": 900,
		"totalCost": 900,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "被动：吸血\n攻击者每次攻击都将根据造成伤害的一定百分比回复生命值。",
		"values": [
			{
				"label": "吸血",
				"value": "+18%"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"mask_of_madness",
			"satanic",
			"vampire_fangs",
			"vladmir"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/lifesteal_png.png"
	},
	{
		"key": "cloak",
		"name": "抗魔斗篷",
		"nameEn": "Cloak",
		"kind": "component",
		"cost": 900,
		"totalCost": 900,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "魔法抗性",
				"value": "+18%"
			}
		],
		"notes": [
			"能与其他提高魔法抗性的技能叠加。"
		],
		"recipe": null,
		"buildsInto": [
			"mage_slayer",
			"pipe"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/cloak_png.png"
	},
	{
		"key": "shadow_amulet",
		"name": "暗影护符",
		"nameEn": "Shadow Amulet",
		"kind": "component",
		"cost": 900,
		"totalCost": 900,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "主动：渐隐\n使自身或友方英雄目标获得隐身效果，持续3.5秒。隐身期间的移动速度减缓35%。",
		"values": [
			{
				"label": "渐隐时间",
				"value": "1.25"
			}
		],
		"notes": [
			"需要3.5秒中的1.25秒才能使英雄完全进入隐身状态。"
		],
		"recipe": null,
		"buildsInto": [
			"glimmer_cape"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/shadow_amulet_png.png"
	},
	{
		"key": "quarterstaff",
		"name": "短棍",
		"nameEn": "Quarterstaff",
		"kind": "component",
		"cost": 900,
		"totalCost": 900,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "攻击速度",
				"value": "+10"
			},
			{
				"label": "攻击力",
				"value": "+10"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"butterfly",
			"mask_of_madness",
			"monkey_king_bar"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/quarterstaff_png.png"
	},
	{
		"key": "chasm_stone",
		"name": "裂隙之石",
		"nameEn": "Chasm Stone",
		"kind": "component",
		"cost": 900,
		"totalCost": 900,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "作用范围",
				"value": "+40"
			}
		],
		"notes": [
			"来自魔龙枪和升级物品的攻击距离加成不会叠加。"
		],
		"recipe": null,
		"buildsInto": [
			"dc_havoc_hammer",
			"gungir",
			"shivas_guard"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/chasm_stone_png.png"
	},
	{
		"key": "dc_tranquil_boots",
		"name": "静谧之鞋",
		"nameEn": "Tranquil Boots",
		"kind": "component",
		"cost": 900,
		"totalCost": 900,
		"slots": 3,
		"dc": true,
		"npcReward": false,
		"effect": "主动：回春\n在8秒内治疗目标400点生命。\n\n被动：宁静\n提供6点/秒生命恢复和65移动速度。",
		"values": [
			{
				"label": "移动速度",
				"value": "+65"
			},
			{
				"label": "生命恢复",
				"value": "+6"
			}
		],
		"notes": [
			"按住Ctrl键点击友方英雄可以对其使用。"
		],
		"recipe": {
			"cost": 0,
			"components": [
				[
					"boots",
					"wind_lace",
					"ring_of_regen"
				]
			]
		},
		"buildsInto": [
			"dc_boots_of_bearing"
		],
		"heroes": [],
		"img": "/events/mili/items/dc_tranquil_boots.png"
	},
	{
		"key": "dc_fairy_trinket",
		"name": "仙灵饰品",
		"nameEn": "Fairy's Trinket",
		"kind": "component",
		"cost": 850,
		"totalCost": 850,
		"slots": 2,
		"dc": true,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "生命值",
				"value": "+175"
			},
			{
				"label": "智力",
				"value": "+5"
			},
			{
				"label": "技能增强",
				"value": "+5%"
			},
			{
				"label": "魔法消耗降低",
				"value": "+5%"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 460,
			"components": [
				[
					"fluffy_hat",
					"mantle"
				]
			]
		},
		"buildsInto": [
			"dc_timeless_relic"
		],
		"heroes": [],
		"img": "/events/mili/items/dc_fairy_trinket.png"
	},
	{
		"key": "energy_booster",
		"name": "能量之球",
		"nameEn": "Energy Booster",
		"kind": "component",
		"cost": 800,
		"totalCost": 800,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "魔法值",
				"value": "+250"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"aether_lens",
			"soul_booster"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/energy_booster_png.png"
	},
	{
		"key": "ring_of_health",
		"name": "治疗指环",
		"nameEn": "Ring of Health",
		"kind": "component",
		"cost": 700,
		"totalCost": 700,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "生命恢复",
				"value": "+4.5"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"dc_giants_ring",
			"pers",
			"vanguard"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/ring_of_health_png.png"
	},
	{
		"key": "void_stone",
		"name": "虚无宝石",
		"nameEn": "Void Stone",
		"kind": "component",
		"cost": 700,
		"totalCost": 700,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "魔法恢复",
				"value": "+1.75"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"aether_lens",
			"cyclone",
			"echo_sabre",
			"pers"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/void_stone_png.png"
	},
	{
		"key": "voodoo_mask",
		"name": "巫毒面具",
		"nameEn": "Voodoo Mask",
		"kind": "component",
		"cost": 650,
		"totalCost": 650,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "被动：技能吸血\n佩戴者每次对敌人造成技能伤害都将根据造成伤害的一定百分比回复生命值。",
		"values": [
			{
				"label": "技能吸血",
				"value": "+15%"
			}
		],
		"notes": [
			"纯粹伤害或反弹伤害不会进行治疗。"
		],
		"recipe": null,
		"buildsInto": [
			"ristuls_devotion",
			"vampire_fangs",
			"veil_of_discord"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/voodoo_mask_png.png"
	},
	{
		"key": "broom_handle",
		"name": "扫帚柄",
		"nameEn": "Broom Handle",
		"kind": "component",
		"cost": 600,
		"totalCost": 600,
		"slots": 2,
		"dc": true,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "攻击距离（仅近战）",
				"value": "+50"
			},
			{
				"label": "攻击力",
				"value": "+10"
			},
			{
				"label": "护甲",
				"value": "+4"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 325,
			"components": [
				[
					"ring_of_protection",
					"quelling_blade"
				]
			]
		},
		"buildsInto": [
			"dc_penta_edged_sword"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/broom_handle_png.png"
	},
	{
		"key": "dc_keen_optic",
		"name": "基恩镜片",
		"nameEn": "Keen Optic",
		"kind": "component",
		"cost": 600,
		"totalCost": 515,
		"slots": 2,
		"dc": true,
		"npcReward": false,
		"effect": "提升指向性技能的施法距离。",
		"values": [
			{
				"label": "魔法恢复",
				"value": "+1.4"
			},
			{
				"label": "智力",
				"value": "+5"
			},
			{
				"label": "施法距离",
				"value": "+85"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 200,
			"components": [
				[
					"sobi_mask",
					"mantle"
				]
			]
		},
		"buildsInto": [
			"dc_telescope"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/keen_optic_png.png"
	},
	{
		"key": "wraith_band",
		"name": "怨灵系带",
		"nameEn": "Wraith Band",
		"kind": "component",
		"cost": 505,
		"totalCost": 505,
		"slots": 2,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "敏捷",
				"value": "+5"
			},
			{
				"label": "力量",
				"value": "+2"
			},
			{
				"label": "智力",
				"value": "+2"
			},
			{
				"label": "攻击速度",
				"value": "+10"
			},
			{
				"label": "护甲",
				"value": "+1.75"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 210,
			"components": [
				[
					"circlet",
					"slippers"
				]
			]
		},
		"buildsInto": [
			"dc_vambrace"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/wraith_band_png.png"
	},
	{
		"key": "bracer",
		"name": "护腕",
		"nameEn": "Bracer",
		"kind": "component",
		"cost": 505,
		"totalCost": 505,
		"slots": 2,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "力量",
				"value": "+5"
			},
			{
				"label": "敏捷",
				"value": "+2"
			},
			{
				"label": "智力",
				"value": "+2"
			},
			{
				"label": "生命恢复",
				"value": "+0.75"
			},
			{
				"label": "生命值",
				"value": "+50"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 210,
			"components": [
				[
					"circlet",
					"gauntlets"
				]
			]
		},
		"buildsInto": [
			"dc_vambrace"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/bracer_png.png"
	},
	{
		"key": "null_talisman",
		"name": "空灵挂件",
		"nameEn": "Null Talisman",
		"kind": "component",
		"cost": 505,
		"totalCost": 505,
		"slots": 2,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "智力",
				"value": "+5"
			},
			{
				"label": "力量",
				"value": "+2"
			},
			{
				"label": "敏捷",
				"value": "+2"
			},
			{
				"label": "魔法值",
				"value": "+60"
			},
			{
				"label": "魔法恢复",
				"value": "+1"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 210,
			"components": [
				[
					"circlet",
					"mantle"
				]
			]
		},
		"buildsInto": [
			"dc_vambrace"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/null_talisman_png.png"
	},
	{
		"key": "boots",
		"name": "速度之靴",
		"nameEn": "Boots of Speed",
		"kind": "component",
		"cost": 500,
		"totalCost": 500,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "多个鞋类物品提供的移动速度加成不叠加。",
		"values": [
			{
				"label": "移动速度",
				"value": "+45"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"arcane_boots",
			"dc_force_boots",
			"dc_tranquil_boots",
			"phase_boots",
			"power_treads"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/boots_png.png"
	},
	{
		"key": "chainmail",
		"name": "锁子甲",
		"nameEn": "Chainmail",
		"kind": "component",
		"cost": 500,
		"totalCost": 500,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "护甲",
				"value": "+4"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"mekansm",
			"phase_boots",
			"solar_crest",
			"witch_blade"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/chainmail_png.png"
	},
	{
		"key": "belt_of_strength",
		"name": "力量腰带",
		"nameEn": "Belt of Strength",
		"kind": "component",
		"cost": 450,
		"totalCost": 450,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "力量",
				"value": "+6"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"ancient_janggo",
			"dragon_lance",
			"necronomicon",
			"power_treads",
			"sange"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/belt_of_strength_png.png"
	},
	{
		"key": "gloves",
		"name": "加速手套",
		"nameEn": "Gloves of Haste",
		"kind": "component",
		"cost": 450,
		"totalCost": 450,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "攻击速度",
				"value": "+20"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"armlet",
			"maelstrom",
			"power_treads"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/gloves_png.png"
	},
	{
		"key": "shawl",
		"name": "披巾",
		"nameEn": "Shawl",
		"kind": "component",
		"cost": 450,
		"totalCost": 450,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "魔法抗性",
				"value": "+10%"
			}
		],
		"notes": [
			"能与其他提高魔法抗性的技能叠加。"
		],
		"recipe": null,
		"buildsInto": [
			"consecrated_wraps",
			"glimmer_cape",
			"pipe"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/shawl_png.png"
	},
	{
		"key": "blades_of_attack",
		"name": "攻击之爪",
		"nameEn": "Blades of Attack",
		"kind": "component",
		"cost": 450,
		"totalCost": 450,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "攻击力",
				"value": "+9"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"armlet",
			"falcon_blade",
			"lesser_crit",
			"mage_slayer",
			"phase_boots",
			"vladmir"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/blades_of_attack_png.png"
	},
	{
		"key": "robe",
		"name": "法师长袍",
		"nameEn": "Robe of the Magi",
		"kind": "component",
		"cost": 450,
		"totalCost": 450,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "智力",
				"value": "+6"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"kaya",
			"oblivion_staff",
			"power_treads",
			"veil_of_discord"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/robe_png.png"
	},
	{
		"key": "crown",
		"name": "王冠",
		"nameEn": "Crown",
		"kind": "component",
		"cost": 450,
		"totalCost": 450,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "全属性",
				"value": "+4"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"consecrated_wraps",
			"dagon",
			"meteor_hammer"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/crown_png.png"
	},
	{
		"key": "boots_of_elves",
		"name": "精灵布带",
		"nameEn": "Band of Elvenskin",
		"kind": "component",
		"cost": 450,
		"totalCost": 450,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "敏捷",
				"value": "+6"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"power_treads",
			"yasha"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/boots_of_elves_png.png"
	},
	{
		"key": "headdress",
		"name": "恢复头巾",
		"nameEn": "Headdress",
		"kind": "component",
		"cost": 425,
		"totalCost": 425,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "被动：恢复光环\n提升友方玩家单位2点/秒生命恢复。作用范围：1200",
		"values": [
			{
				"label": "生命恢复",
				"value": "+0.5"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 250,
			"components": [
				[
					"ring_of_regen"
				]
			]
		},
		"buildsInto": [
			"ancient_janggo",
			"mekansm"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/headdress_png.png"
	},
	{
		"key": "buckler",
		"name": "玄冥盾牌",
		"nameEn": "Buckler",
		"kind": "component",
		"cost": 425,
		"totalCost": 425,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "被动：玄冥光环\n向友方玩家单位提供1点护甲。作用范围：1200",
		"values": [
			{
				"label": "护甲",
				"value": "+2"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 250,
			"components": [
				[
					"ring_of_protection"
				]
			]
		},
		"buildsInto": [
			"assault",
			"crimson_guard",
			"dc_arcanists_armor",
			"vladmir"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/buckler_png.png"
	},
	{
		"key": "ring_of_basilius",
		"name": "王者之戒",
		"nameEn": "Ring of Basilius",
		"kind": "component",
		"cost": 425,
		"totalCost": 425,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "被动：王者光环\n提升友方单位1点/秒魔法恢复。作用范围：1200",
		"values": [
			{
				"label": "魔法恢复",
				"value": "+0.25"
			}
		],
		"notes": [],
		"recipe": {
			"cost": 250,
			"components": [
				[
					"sobi_mask"
				]
			]
		},
		"buildsInto": [
			"arcane_boots",
			"vladmir"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/ring_of_basilius_png.png"
	},
	{
		"key": "orb_of_venom",
		"name": "淬毒之珠",
		"nameEn": "Orb of Venom",
		"kind": "component",
		"cost": 350,
		"totalCost": 350,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "被动：毒性攻击\n使目标英雄中毒，造成每秒12点魔法伤害。持续3秒。",
		"values": [],
		"notes": [
			"不与后续升级物品叠加。",
			"幻象的攻击不会触发此效果。"
		],
		"recipe": null,
		"buildsInto": [
			"hydras_breath",
			"mage_slayer"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/orb_of_venom_png.png"
	},
	{
		"key": "orb_of_frost",
		"name": "冰霜之珠",
		"nameEn": "Orb of Frost",
		"kind": "component",
		"cost": 300,
		"totalCost": 300,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "被动：冰霜\n攻击使远程目标被减速-13%，近战目标被减速-6%。生命回复减少15%。持续3秒。",
		"values": [],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"skadi"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/orb_of_frost_png.png"
	},
	{
		"key": "blight_stone",
		"name": "枯萎之珠",
		"nameEn": "Orb of Blight",
		"kind": "component",
		"cost": 300,
		"totalCost": 300,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "被动：次级腐蚀\n攻击将降低目标-2点护甲，持续3秒。",
		"values": [],
		"notes": [
			"不会与升级版物品，黯灭或寂灭叠加。"
		],
		"recipe": null,
		"buildsInto": [
			"desolator"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/blight_stone_png.png"
	},
	{
		"key": "wizard_hat",
		"name": "巫师帽",
		"nameEn": "Wizard Hat",
		"kind": "component",
		"cost": 250,
		"totalCost": 250,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "魔法值",
				"value": "+125"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"arcane_boots",
			"dagon",
			"pavise"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/wizard_hat_png.png"
	},
	{
		"key": "fluffy_hat",
		"name": "毛毛帽",
		"nameEn": "Fluffy Hat",
		"kind": "component",
		"cost": 250,
		"totalCost": 250,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "生命值",
				"value": "+125"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"dc_fairy_trinket",
			"falcon_blade",
			"force_staff",
			"pavise",
			"veil_of_discord"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/fluffy_hat_png.png"
	},
	{
		"key": "wind_lace",
		"name": "风灵之纹",
		"nameEn": "Wind Lace",
		"kind": "component",
		"cost": 225,
		"totalCost": 225,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "多个风灵之纹的加成效果不会叠加。",
		"values": [
			{
				"label": "移动速度",
				"value": "+15"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"ancient_janggo",
			"cyclone",
			"dc_minotaur_horn",
			"dc_tranquil_boots",
			"pelt_of_the_old_wolf",
			"solar_crest"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/wind_lace_png.png"
	},
	{
		"key": "ring_of_regen",
		"name": "回复戒指",
		"nameEn": "Ring of Regen",
		"kind": "component",
		"cost": 175,
		"totalCost": 175,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "生命恢复",
				"value": "+1.25"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"dc_tranquil_boots",
			"headdress"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/ring_of_regen_png.png"
	},
	{
		"key": "ring_of_protection",
		"name": "守护指环",
		"nameEn": "Ring of Protection",
		"kind": "component",
		"cost": 175,
		"totalCost": 175,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "护甲",
				"value": "+2"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"broom_handle",
			"buckler",
			"pavise",
			"pelt_of_the_old_wolf"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/ring_of_protection_png.png"
	},
	{
		"key": "sobi_mask",
		"name": "贤者面罩",
		"nameEn": "Sage's Mask",
		"kind": "component",
		"cost": 175,
		"totalCost": 175,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "魔法恢复",
				"value": "+0.7"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"dc_keen_optic",
			"falcon_blade",
			"oblivion_staff",
			"ring_of_basilius"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/sobi_mask_png.png"
	},
	{
		"key": "circlet",
		"name": "圆环",
		"nameEn": "Circlet",
		"kind": "component",
		"cost": 155,
		"totalCost": 155,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "全属性",
				"value": "+2"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"bracer",
			"null_talisman",
			"wraith_band"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/circlet_png.png"
	},
	{
		"key": "gauntlets",
		"name": "力量手套",
		"nameEn": "Gauntlets of Strength",
		"kind": "component",
		"cost": 140,
		"totalCost": 140,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "力量",
				"value": "+3"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"bracer"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/gauntlets_png.png"
	},
	{
		"key": "slippers",
		"name": "敏捷便鞋",
		"nameEn": "Slippers of Agility",
		"kind": "component",
		"cost": 140,
		"totalCost": 140,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "敏捷",
				"value": "+3"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"wraith_band"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/slippers_png.png"
	},
	{
		"key": "mantle",
		"name": "智力斗篷",
		"nameEn": "Mantle of Intelligence",
		"kind": "component",
		"cost": 140,
		"totalCost": 140,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "",
		"values": [
			{
				"label": "智力",
				"value": "+3"
			}
		],
		"notes": [],
		"recipe": null,
		"buildsInto": [
			"dc_fairy_trinket",
			"dc_keen_optic",
			"null_talisman"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/mantle_png.png"
	},
	{
		"key": "quelling_blade",
		"name": "压制之刃",
		"nameEn": "Quelling Blade",
		"kind": "component",
		"cost": 100,
		"totalCost": 100,
		"slots": 1,
		"dc": false,
		"npcReward": false,
		"effect": "主动：砍伐\n砍伐一根指定树木。\n\n被动：压制\n对非英雄单位进行物理攻击会造成额外伤害，近战英雄为8点，远程英雄为4点。",
		"values": [],
		"notes": [
			"多个压制之刃效果不会叠加。"
		],
		"recipe": null,
		"buildsInto": [
			"bfury",
			"broom_handle"
		],
		"heroes": [],
		"img": "https://www.dota2.com.cn/items/png/quelling_blade_png.png"
	}
];

export const MILI_HERO_HANDBOOK: readonly MiliHeroHandbook[] = [
	{
		"npc": "npc_dota_hero_legion_commander",
		"name": "军团指挥官",
		"attrName": "力量",
		"unlock": null,
		"unlockGroup": "initial",
		"abilities": [
			{
				"id": "legion_commander_overwhelming_odds_dc",
				"name": "压倒性优势",
				"desc": "用敌人的数量反制他们，对附近的所有敌人造成伤害，击中时施加100%减速，持续0.3秒。范围内每个敌方单位和英雄都会使伤害提升。另外还会向军团指挥官提供攻击速度加成。",
				"cooldown": "16 / 15 / 14 / 13",
				"manacost": "90 / 105 / 120 / 135",
				"values": [
					{
						"label": "范围",
						"value": "600"
					},
					{
						"label": "基础伤害",
						"value": "40 / 70 / 100 / 130"
					},
					{
						"label": "每个英雄提供伤害",
						"value": "40 / 70 / 100 / 130"
					},
					{
						"label": "每个小兵提供伤害",
						"value": "14 / 16 / 18 / 20"
					},
					{
						"label": "攻击速度加成",
						"value": "50 / 75 / 100 / 125"
					},
					{
						"label": "持续时间",
						"value": "6"
					}
				]
			},
			{
				"id": "legion_commander_moment_of_courage_dc",
				"name": "勇气之霎",
				"desc": "受到一定次数的攻击后，军团指挥官会对攻击者发动反击，并获得额外的吸血效果。军团指挥官自身的攻击也会计入触发次数。",
				"cooldown": "0.3",
				"manacost": null,
				"values": [
					{
						"label": "触发所需攻击次数",
						"value": "7 / 6 / 5 / 4"
					},
					{
						"label": "攻击伤害",
						"value": "100%"
					},
					{
						"label": "吸血",
						"value": "55% / 65% / 75% / 85%"
					}
				]
			},
			{
				"id": "legion_commander_gladiators_unite",
				"name": "格斗士集结！",
				"desc": "军团指挥官召集她的友方英雄在竞技场内并肩作战。只要竞技场内有友方单位完成击杀，场内所有友方单位会被治疗，并获得额外攻击力。友军获得的攻击力加成为军团指挥官所获加成的50%。每次施法，军团指挥官获得的前6 / 9 / 12点额外攻击力为永久，每名友军获得的是50%。在此之外的所有攻击力加成都是临时的，直到关卡结束。",
				"cooldown": "70 / 65 / 60",
				"manacost": "100 / 125 / 150",
				"values": [
					{
						"label": "范围",
						"value": "625"
					},
					{
						"label": "每个单位阵亡额外攻击力",
						"value": "1"
					},
					{
						"label": "每个队长阵亡额外攻击力",
						"value": "4 / 8 / 12"
					},
					{
						"label": "每次施法最高永久攻击力",
						"value": "6 / 9 / 12"
					},
					{
						"label": "友军额外攻击力",
						"value": "50%"
					},
					{
						"label": "每个单位阵亡治疗",
						"value": "20 / 40 / 60"
					},
					{
						"label": "每个队长阵亡治疗",
						"value": "50 / 100 / 150"
					},
					{
						"label": "持续时间",
						"value": "12"
					}
				]
			}
		]
	},
	{
		"npc": "npc_dota_hero_hoodwink",
		"name": "森海飞霞",
		"attrName": "敏捷",
		"unlock": null,
		"unlockGroup": "initial",
		"abilities": [
			{
				"id": "hoodwink_acorn_shot",
				"name": "爆栗出击",
				"desc": "森海飞霞向目标单位发射一颗橡栗，可以弹射至附近敌人，减缓他们的移动速度，并造成攻击伤害的一定百分比和额外伤害。\n可以对地面施放，在目标地点种出一棵树，而橡栗会弹射至附近目标。设为多样施法（右键点击技能栏图标）后会强制沿用该行为。",
				"cooldown": "16 / 14 / 12 / 10",
				"manacost": "70 / 80 / 90 / 100",
				"values": [
					{
						"label": "额外伤害",
						"value": "45 / 90 / 135 / 180"
					},
					{
						"label": "基础攻击力",
						"value": "80%"
					},
					{
						"label": "弹射次数",
						"value": "5 / 6 / 7 / 8"
					},
					{
						"label": "减速持续时间",
						"value": "0.3"
					},
					{
						"label": "移动速度减缓",
						"value": "100%"
					}
				]
			},
			{
				"id": "hoodwink_decoy",
				"name": "诱敌奇术",
				"desc": "森海飞霞变为隐身，提升移动速度，并且产生一个引诱敌人的幻象，幻象会瞄准最近的敌方英雄开始蓄力准备发射伤害较低的一箭穿心。如果幻象被攻击或被指向性技能击中，幻象将被摧毁并且攻击者将受到较弱的野地奇袭效果。",
				"cooldown": "30",
				"manacost": "60",
				"values": [
					{
						"label": "幻象持续时间",
						"value": "6"
					},
					{
						"label": "野地奇袭作用范围",
						"value": "250"
					},
					{
						"label": "野地奇袭持续时间",
						"value": "1.6"
					},
					{
						"label": "移动速度",
						"value": "15%"
					},
					{
						"label": "一箭穿心伤害",
						"value": "60%"
					}
				]
			},
			{
				"id": "hoodwink_hunters_boomerang",
				"name": "猎手旋镖",
				"desc": "掷出一把沿弧线飞行的回旋镖。击中后会飞回至森海飞霞。回旋镖对沿途击中的敌人都会造成伤害，并且施加一个负面效果，使受到作用的敌人被减速，承受的技能伤害增加。",
				"cooldown": "20",
				"manacost": "125",
				"values": [
					{
						"label": "作用范围",
						"value": "150"
					},
					{
						"label": "伤害",
						"value": "200"
					},
					{
						"label": "负面状态持续时间",
						"value": "6"
					},
					{
						"label": "移动速度减缓",
						"value": "25%"
					},
					{
						"label": "技能伤害提升",
						"value": "15%"
					}
				]
			},
			{
				"id": "hoodwink_sharpshooter",
				"name": "一箭穿心",
				"desc": "森海飞霞装载她的弩机，射出致命的一箭，对穿过的所有单位造成高额伤害。伤害和负面状态持续时间随着装载时间增加，3秒后达到最大效果，弩箭在5秒后自动发射。\n由于弩箭的威力，森海飞霞后退350距离。弩箭击中的小兵会受到半额伤害。弩箭每次穿过一个队长，伤害会减少15%。",
				"cooldown": "35",
				"manacost": "150 / 200 / 250",
				"values": [
					{
						"label": "弩箭速度",
						"value": "2200"
					},
					{
						"label": "弩箭宽度",
						"value": "125"
					},
					{
						"label": "最大蓄力时间",
						"value": "3"
					},
					{
						"label": "最高伤害",
						"value": "550 / 875 / 1200"
					},
					{
						"label": "最长负面状态持续时间",
						"value": "5"
					},
					{
						"label": "移动速度减缓",
						"value": "30% / 40% / 50%"
					}
				]
			}
		]
	},
	{
		"npc": "npc_dota_hero_muerta",
		"name": "琼英碧灵",
		"attrName": "智力",
		"unlock": {
			"cost": 100,
			"requires": []
		},
		"unlockGroup": "cogs",
		"abilities": [
			{
				"id": "muerta_supernatural_dc",
				"name": "超自然",
				"desc": "琼英碧灵在每个关卡结束时若她没有阵亡，则获得额外的技能增强。",
				"cooldown": null,
				"manacost": null,
				"values": [
					{
						"label": "每关技能增强",
						"value": "2%"
					}
				]
			},
			{
				"id": "muerta_dead_shot",
				"name": "弹无虚发",
				"desc": "琼英碧灵向一个敌方单位或一棵树发射一颗幽灵子弹。子弹击中时会对敌人造成伤害和短暂减速，然后沿矢量目标的方向弹去。跳弹将会对穿过的所有单位造成伤害，击中英雄后停下。被跳弹击中的英雄会被恐惧。",
				"cooldown": "13 / 12 / 11 / 10",
				"manacost": "100 / 120 / 140 / 160",
				"values": [
					{
						"label": "伤害",
						"value": "100 / 175 / 250 / 325"
					},
					{
						"label": "范围",
						"value": "115"
					},
					{
						"label": "跳弹恐惧持续时间",
						"value": "0.8 / 0.95 / 1.1 / 1.25"
					},
					{
						"label": "击中时减速",
						"value": "-100%"
					},
					{
						"label": "击中减速时间",
						"value": "1"
					}
				]
			},
			{
				"id": "muerta_the_calling",
				"name": "唤魂",
				"desc": "召唤4个亡魂，缓慢地环绕目标地点。在区域内的敌人会被减速。亡魂会在敌人穿过时造成伤害和沉默。",
				"cooldown": "20 / 18 / 16 / 14",
				"manacost": "135 / 150 / 165 / 180",
				"values": [
					{
						"label": "伤害",
						"value": "45 / 90 / 135 / 180"
					},
					{
						"label": "持续时间",
						"value": "5 / 6 / 7 / 8"
					},
					{
						"label": "范围",
						"value": "340"
					},
					{
						"label": "亡魂数量",
						"value": "4"
					},
					{
						"label": "最大速度",
						"value": "1"
					},
					{
						"label": "移动速度减缓",
						"value": "-20%"
					},
					{
						"label": "沉默持续时间",
						"value": "1.5 / 2 / 2.5 / 3"
					}
				]
			},
			{
				"id": "muerta_spectral_blast",
				"name": "幽魂爆弹",
				"desc": "琼英碧灵向前方锥形区域射出幽灵子弹。被击中的敌人会受到伤害、被击退并变为虚无状态，持续3秒，使其对物理伤害免疫，并且无法攻击。目标被减速，并且承受的魔法伤害增加-20%。",
				"cooldown": "12",
				"manacost": "75",
				"values": [
					{
						"label": "伤害",
						"value": "150"
					},
					{
						"label": "最远击退距离",
						"value": "250"
					},
					{
						"label": "持续时间",
						"value": "3"
					},
					{
						"label": "移动速度降低",
						"value": "-30%"
					},
					{
						"label": "魔法伤害加深",
						"value": "-20%"
					}
				]
			},
			{
				"id": "muerta_pierce_the_veil",
				"name": "越界",
				"desc": "琼英碧灵变身，成为虚无状态，获得基础攻击力加成和相位移动状态。被动使总是可以攻击虚无状态下的目标，并且她在虚无状态下也能攻击。在她或目标处于虚无时，她的所有攻击伤害均为魔法伤害，她的物理吸血被视为技能吸血。驱散类型：弱驱散",
				"cooldown": "60 / 50 / 40",
				"manacost": "150 / 250 / 350",
				"values": [
					{
						"label": "持续时间",
						"value": "8"
					},
					{
						"label": "变身所需时间",
						"value": "0.35"
					},
					{
						"label": "基础攻击力加成",
						"value": "30% / 45% / 60%"
					}
				]
			}
		]
	},
	{
		"npc": "npc_dota_hero_techies",
		"name": "工程师",
		"attrName": "全才",
		"unlock": {
			"cost": 100,
			"requires": []
		},
		"unlockGroup": "cogs",
		"abilities": [
			{
				"id": "techies_sticky_bomb",
				"name": "粘性炸弹",
				"desc": "向目标区域抛出一个粘性炸弹。如果炸弹落在一个敌方英雄身旁，炸弹会粘上去，减缓其移动速度。数秒后炸弹会爆炸，对爆炸区域内造成伤害，并再次施加减速，持续3秒。",
				"cooldown": "12 / 10 / 8 / 6",
				"manacost": "100 / 115 / 130 / 145",
				"values": [
					{
						"label": "爆炸延迟",
						"value": "1.5"
					},
					{
						"label": "粘附作用范围",
						"value": "300"
					},
					{
						"label": "伤害",
						"value": "95 / 170 / 245 / 320"
					},
					{
						"label": "移动速度减缓",
						"value": "25% / 35% / 45% / 55%"
					},
					{
						"label": "二次减速",
						"value": "15% / 25% / 35% / 45%"
					},
					{
						"label": "爆炸范围",
						"value": "350"
					}
				]
			},
			{
				"id": "techies_reactive_tazer_dc",
				"name": "活性电击",
				"desc": "工程师对友军目标放出电荷，使他们短时间内获得移动速度加成。攻击目标的敌人会受到伤害被暂时缴械，并且受到弱驱散效果。效果结束时，或者用子技能提前引爆后电荷将会爆炸，使范围内所有敌人缴械并受到伤害。",
				"cooldown": "16 / 15 / 14 / 13",
				"manacost": "60",
				"values": [
					{
						"label": "效果持续时间",
						"value": "6"
					},
					{
						"label": "缴械持续时间",
						"value": "2.25 / 2.5 / 2.75 / 3"
					},
					{
						"label": "移动速度加成",
						"value": "18% / 22% / 26% / 30%"
					},
					{
						"label": "爆炸范围",
						"value": "400"
					},
					{
						"label": "伤害",
						"value": "60 / 110 / 160 / 210"
					}
				]
			},
			{
				"id": "techies_suicide",
				"name": "爆破起飞！",
				"desc": "工程师冲到敌人中间，在相遇时引爆炸药，造成大量范围伤害，并眩晕敌人。引爆时会对工程师造成当前生命值一定百分比的非致死伤害。",
				"cooldown": "20 / 18 / 16 / 14",
				"manacost": "100 / 125 / 150 / 175",
				"values": [
					{
						"label": "爆炸范围",
						"value": "400"
					},
					{
						"label": "全额伤害",
						"value": "200 / 300 / 400 / 500"
					},
					{
						"label": "眩晕时间",
						"value": "0.8 / 1 / 1.2 / 1.4"
					},
					{
						"label": "对自身的当前生命值伤害",
						"value": "20%"
					}
				]
			},
			{
				"id": "techies_minefield_sign_dc",
				"name": "雷区标识",
				"desc": "在目标地点放置警示牌。1秒后附近整个650范围变成一片雷区，持续10秒。敌方单位在区域内每移动200距离都会受到伤害。",
				"cooldown": "45",
				"manacost": null,
				"values": [
					{
						"label": "范围",
						"value": "650"
					},
					{
						"label": "启动延迟",
						"value": "1"
					},
					{
						"label": "雷区持续时间",
						"value": "10"
					},
					{
						"label": "伤害",
						"value": "300"
					},
					{
						"label": "移动距离触发",
						"value": "200"
					}
				]
			},
			{
				"id": "techies_reactive_tazer_stop_dc",
				"name": "引爆电击",
				"desc": "立刻引爆活性电击。",
				"cooldown": "0.5",
				"manacost": null,
				"values": []
			},
			{
				"id": "techies_suicide_launch_dc",
				"name": "发射",
				"desc": "提前结束爆破起飞！的蓄力，立即发射，并带上所有已装载的盟友。",
				"cooldown": null,
				"manacost": null,
				"values": []
			}
		]
	},
	{
		"npc": "npc_dota_hero_kez",
		"name": "凯",
		"attrName": "敏捷",
		"unlock": {
			"cost": 100,
			"requires": []
		},
		"unlockGroup": "cogs",
		"abilities": [
			{
				"id": "kez_echo_slash",
				"name": "回音重斩",
				"desc": "凯挥舞他的长刀向前沿一条直线斩击800距离，攻击区域内的敌人并施加短暂的100%减速。经过短暂延迟后，这个区域会被再次攻击。",
				"cooldown": "18 / 16 / 14 / 12",
				"manacost": "75 / 90 / 105 / 120",
				"values": [
					{
						"label": "攻击伤害",
						"value": "30% / 45% / 60% / 75%"
					},
					{
						"label": "基础伤害",
						"value": "40 / 70 / 100 / 130"
					},
					{
						"label": "攻击次数",
						"value": "2"
					},
					{
						"label": "回音延迟",
						"value": "1.2"
					},
					{
						"label": "斩击范围",
						"value": "200"
					}
				]
			},
			{
				"id": "kez_kazurai_katana",
				"name": "影武长刀",
				"desc": "长刀的攻击和技能会对敌人施加一个可叠加的持续伤害效果，持续时间内造成原攻击伤害一定百分比的额外伤害。凯可以主动使用技能，刺中目标，阻止他们移动或转身。目标身上的影武长刀效果爆发，使部分叠加数值立刻造成伤害。",
				"cooldown": "12 / 10 / 8 / 6",
				"manacost": "40",
				"values": [
					{
						"label": "持续时间",
						"value": "7"
					},
					{
						"label": "每秒伤害",
						"value": "3% / 6% / 9% / 12%"
					},
					{
						"label": "刺中眩晕时间",
						"value": "0.5"
					},
					{
						"label": "叠加数值爆发伤害",
						"value": "50%"
					},
					{
						"label": "最高爆发叠加数值",
						"value": "500"
					}
				]
			},
			{
				"id": "kez_raptor_dance",
				"name": "猛禽之舞",
				"desc": "凯进入不可控制的状态，持续1秒，0.2秒为无敌状态并获得一次弱驱散效果。如果施法成功完成，凯会对周围发动致命的辐射状斩击，造成固定伤害，并且具有增强的吸血效果。",
				"cooldown": "40 / 35 / 30",
				"manacost": "100 / 125 / 150",
				"values": [
					{
						"label": "斩击次数",
						"value": "4"
					},
					{
						"label": "作用范围",
						"value": "425"
					},
					{
						"label": "基础伤害",
						"value": "60 / 120 / 180"
					},
					{
						"label": "斩击吸血",
						"value": "100%"
					}
				]
			},
			{
				"id": "kez_falcon_rush",
				"name": "天隼冲击",
				"desc": "开启后凯可以向敌方目标冲去，发动的攻击会重复一次，重复的攻击具有较低的伤害和物品威力。在这个状态下，凯拥有相位移动状态和减速抗性。",
				"cooldown": "18 / 16 / 14 / 12",
				"manacost": "85 / 90 / 95 / 100",
				"values": [
					{
						"label": "冲刺距离",
						"value": "525"
					},
					{
						"label": "冲刺速度",
						"value": "850"
					},
					{
						"label": "回声攻击伤害",
						"value": "30% / 35% / 40% / 45%"
					},
					{
						"label": "减速抗性",
						"value": "15% / 30% / 45% / 60%"
					},
					{
						"label": "持续时间",
						"value": "3.75 / 4.5 / 5.25 / 6"
					}
				]
			},
			{
				"id": "kez_talon_toss",
				"name": "利爪飞掷",
				"desc": "凯向目标单位掷出一把钗。钗会弹跳至附近的目标，对每个目标施加一次固定伤害的攻击，并造成沉默。",
				"cooldown": "13 / 11 / 9 / 7",
				"manacost": "60 / 65 / 70 / 75",
				"values": [
					{
						"label": "伤害",
						"value": "80 / 140 / 200 / 260"
					},
					{
						"label": "沉默持续时间",
						"value": "2 / 2.25 / 2.5 / 2.75"
					},
					{
						"label": "弹射次数",
						"value": "1 / 2 / 3 / 4"
					},
					{
						"label": "弹跳范围",
						"value": "500"
					}
				]
			},
			{
				"id": "kez_shodo_sai",
				"name": "翔影之钗",
				"desc": "装备双钗时凯的攻击有几率对敌人造成致命一击。凯可以主动开启技能，使自身被缴械，面朝方向被锁定，招架来自目标方向的攻击和攻击效果，持续1.5秒。如果有敌方单位的攻击被招架，该单位会被眩晕0.4秒并获得印记，拥有印记的目标被凯攻击时必定会造成致命一击，并且被眩晕。子技能可以用于提前取消招架状态。",
				"cooldown": "12 / 10 / 8 / 6",
				"manacost": "30 / 20 / 10 / 0",
				"values": [
					{
						"label": "致命一击概率",
						"value": "22% / 23% / 24% / 25%"
					},
					{
						"label": "致命一击伤害",
						"value": "125% / 150% / 175% / 200%"
					},
					{
						"label": "印记眩晕时间",
						"value": "0.5 / 0.6 / 0.7 / 0.8"
					},
					{
						"label": "印记持续时间",
						"value": "8"
					},
					{
						"label": "招架后额外致命一击",
						"value": "0%"
					},
					{
						"label": "招架额外印记眩晕",
						"value": "0"
					}
				]
			},
			{
				"id": "kez_ravens_veil",
				"name": "渡鸦之纱",
				"desc": "凯释放出一阵迷烟，对附近敌人施加标记，暂时削弱他们的视野。凯获得弱驱散效果、移动速度加成和隐身状态，直到他攻击或施法。",
				"cooldown": "40 / 35 / 30",
				"manacost": "100 / 125 / 150",
				"values": [
					{
						"label": "迷烟作用范围",
						"value": "1500"
					},
					{
						"label": "迷烟速度",
						"value": "1500"
					},
					{
						"label": "加成持续时间",
						"value": "8 / 10 / 12"
					},
					{
						"label": "视野负面状态持续时间",
						"value": "4"
					},
					{
						"label": "移动速度加成",
						"value": "15% / 25% / 35%"
					}
				]
			}
		]
	},
	{
		"npc": "npc_dota_hero_venomancer",
		"name": "剧毒术士",
		"attrName": "全才",
		"unlock": {
			"cost": 100,
			"requires": []
		},
		"unlockGroup": "cogs",
		"abilities": [
			{
				"id": "venomancer_venomous_gale",
				"name": "瘴气",
				"desc": "沿直线射出一个毒液球，碰到的敌人受到初始伤害和持续伤害，并受到减速效果影响。瘴气在持续时间内每3秒造成一次持续伤害。",
				"cooldown": "17 / 15 / 13 / 11",
				"manacost": "95 / 105 / 115 / 125",
				"values": [
					{
						"label": "持续时间",
						"value": "15"
					},
					{
						"label": "初始伤害",
						"value": "25 / 50 / 75 / 100"
					},
					{
						"label": "每次伤害",
						"value": "10 / 40 / 70 / 100"
					},
					{
						"label": "移动速度减缓",
						"value": "-35% / -40% / -45% / -50%"
					},
					{
						"label": "弹道速度",
						"value": "1200"
					}
				]
			},
			{
				"id": "venomancer_snakekiss",
				"name": "蛇吻",
				"desc": "剧毒术士把阿克特克的友好幼体附着在他的一个友军身上，施加即时治疗，并每秒治疗生命，使其获得移动速度和攻击速度加成。附着时，每次目标或目标控制的任意单位发动攻击都会再次施加初始治疗。",
				"cooldown": "20 / 18 / 16 / 14",
				"manacost": "70 / 80 / 90 / 100",
				"values": [
					{
						"label": "初始治疗",
						"value": "40 / 70 / 100 / 130"
					},
					{
						"label": "额外移动速度",
						"value": "15% / 20% / 25% / 30%"
					},
					{
						"label": "攻击速度加成",
						"value": "35 / 50 / 65 / 80"
					},
					{
						"label": "每秒治疗量",
						"value": "10 / 20 / 30 / 40"
					},
					{
						"label": "持续时间",
						"value": "7"
					}
				]
			},
			{
				"id": "venomancer_plague_ward",
				"name": "瘟疫守卫",
				"desc": "召唤一个瘟疫守卫来攻击敌方单位和建筑。守卫的攻击施加剧毒术士的毒刺，造成50%伤害/减速。",
				"cooldown": "5",
				"manacost": "24 / 26 / 28 / 30",
				"values": [
					{
						"label": "持续时间",
						"value": "40"
					},
					{
						"label": "守卫攻击力",
						"value": "20 / 40 / 60 / 80"
					},
					{
						"label": "守卫生命值",
						"value": "150 / 250 / 350 / 450"
					}
				]
			},
			{
				"id": "venomancer_noxious_plague",
				"name": "恶性瘟疫",
				"desc": "使一名敌人感染致命的瘟疫，施加时造成伤害，然后减速目标，并且造成持续伤害。不论负面状态以何种方式消失，瘟疫都会带着剧毒术士施加给初始目标的所有负面状态一起扩散到附近目标。第一次以外的额外扩散不会造成初始伤害。每次扩散最多感染20个单位。",
				"cooldown": "60 / 50 / 40",
				"manacost": "200 / 250 / 300",
				"values": [
					{
						"label": "持续时间",
						"value": "4"
					},
					{
						"label": "初始伤害",
						"value": "150 / 200 / 250"
					},
					{
						"label": "减速",
						"value": "50%"
					},
					{
						"label": "扩散范围",
						"value": "700"
					},
					{
						"label": "扩散次数",
						"value": "2"
					},
					{
						"label": "弹道速度",
						"value": "1200"
					},
					{
						"label": "每秒伤害",
						"value": "80 / 120 / 160"
					}
				]
			}
		]
	},
	{
		"npc": "npc_dota_hero_largo",
		"name": "朗戈",
		"attrName": "力量",
		"unlock": {
			"cost": 100,
			"requires": []
		},
		"unlockGroup": "cogs",
		"abilities": [
			{
				"id": "largo_dc_catchy_lick",
				"name": "动人之舐",
				"desc": "朗戈用他的舌头舔舐目标单位，把它拉回一小段距离，施加弱驱散，如果是敌人还会造成伤害。拉回时经过的敌人会受到该伤害的一部分，也会被拉回。\n\n击杀目标或驱散目标的效果后都会使朗戈暂时获得生命恢复。\n\n驱散类型：弱驱散",
				"cooldown": "13 / 11 / 9 / 7",
				"manacost": "80 / 85 / 90 / 95",
				"values": [
					{
						"label": "伤害",
						"value": "85 / 170 / 255 / 340"
					},
					{
						"label": "敌人拉回距离",
						"value": "375"
					},
					{
						"label": "友军拉回距离",
						"value": "375"
					},
					{
						"label": "额外生命恢复",
						"value": "4 / 7 / 10 / 13"
					},
					{
						"label": "生命恢复持续时间",
						"value": "8"
					},
					{
						"label": "附带伤害",
						"value": "80%"
					},
					{
						"label": "附带伤害范围",
						"value": "125"
					}
				]
			},
			{
				"id": "largo_frogstomp",
				"name": "蛙力千钧",
				"desc": "朗戈把小青蛙扔到一片区域。他们每1秒都会践踏地面，造成伤害和短暂眩晕并且区域内敌人的移动速度会被减缓。",
				"cooldown": "15 / 14 / 13 / 12",
				"manacost": "85 / 95 / 105 / 115",
				"values": [
					{
						"label": "每次践踏伤害",
						"value": "36 / 48 / 60 / 72"
					},
					{
						"label": "践踏次数",
						"value": "4 / 5 / 6 / 7"
					},
					{
						"label": "减速",
						"value": "12% / 18% / 24% / 30%"
					},
					{
						"label": "作用范围",
						"value": "350"
					}
				]
			},
			{
				"id": "largo_croak_of_genius",
				"name": "灵呱一闪",
				"desc": "朗戈对一名友方英雄弹奏一首小调。英雄的技能和物品拥有的魔法消耗降低，并且造成伤害后会回响，接下来5秒内再次造成原本伤害的一定百分比。\n\n只要作用下的英雄消耗了魔法，本增益的剩余持续时间都会减少0.5秒。朗戈身上的持续时间不会减少。",
				"cooldown": "25",
				"manacost": "40",
				"values": [
					{
						"label": "伤害回响",
						"value": "30% / 35% / 40% / 45%"
					},
					{
						"label": "魔法消耗降低",
						"value": "15%"
					},
					{
						"label": "加成持续时间",
						"value": "15 / 17 / 19 / 21"
					}
				]
			}
		]
	},
	{
		"npc": "npc_dota_hero_snapfire",
		"name": "电炎绝手",
		"attrName": "全才",
		"unlock": {
			"cost": 100,
			"requires": []
		},
		"unlockGroup": "cogs",
		"abilities": [
			{
				"id": "snapfire_scatterblast",
				"name": "电光石火",
				"desc": "电炎绝手开枪产生大范围的爆炸，对锥形区域内的敌人造成伤害和减速。平射距离内的伤害提升25%，移动速度减缓、攻击速度降低和减速持续时间额外提升50%。",
				"cooldown": "17 / 14 / 11 / 8",
				"manacost": "85 / 90 / 95 / 100",
				"values": [
					{
						"label": "伤害",
						"value": "100 / 160 / 220 / 280"
					},
					{
						"label": "减速持续时间",
						"value": "1"
					},
					{
						"label": "移动速度减缓",
						"value": "100%"
					},
					{
						"label": "攻击速度降低",
						"value": "100"
					},
					{
						"label": "平射距离",
						"value": "450"
					}
				]
			},
			{
				"id": "snapfire_lil_shredder",
				"name": "霹雳铁手",
				"desc": "电炎绝手开动蜥蜴坐骑上的加农炮，快速发动4 / 5 / 6 / 7次固定伤害加上自身攻击伤害一定百分比的攻击。每次攻击都将削弱敌人的护甲。在持续时间内提供攻击距离加成。",
				"cooldown": "17 / 15 / 13 / 11",
				"manacost": "60 / 65 / 70 / 75",
				"values": [
					{
						"label": "每次射击基础伤害",
						"value": "20 / 35 / 50 / 65"
					},
					{
						"label": "攻击次数",
						"value": "4 / 5 / 6 / 7"
					},
					{
						"label": "攻击伤害",
						"value": "45% / 55% / 65% / 75%"
					},
					{
						"label": "攻击距离加成",
						"value": "160 / 240 / 320 / 400"
					},
					{
						"label": "每次护甲降低",
						"value": "0.5"
					},
					{
						"label": "护甲降低持续时间",
						"value": "5"
					}
				]
			},
			{
				"id": "snapfire_mortimer_kisses",
				"name": "蜥蜴绝吻",
				"desc": "电炎绝手的伙伴在5.5秒内喷吐出密集的火团。火团造成冲击伤害，在地面上产生炽烈的炎洼，可以使敌人减速并造成持续伤害。电炎绝手在持续时间内转身速率降低。点击右键可以选择火团的目标区域。",
				"cooldown": "70 / 60 / 50",
				"manacost": "125 / 150 / 175",
				"values": [
					{
						"label": "火团数量",
						"value": "8"
					},
					{
						"label": "冲击范围",
						"value": "275"
					},
					{
						"label": "火团伤害",
						"value": "180 / 250 / 320"
					},
					{
						"label": "每秒烧灼",
						"value": "60 / 80 / 100"
					},
					{
						"label": "敌方移动速度减缓",
						"value": "15% / 20% / 25%"
					},
					{
						"label": "炎洼持续时间",
						"value": "3.5"
					}
				]
			}
		]
	},
	{
		"npc": "npc_dota_hero_mirana",
		"name": "米拉娜",
		"attrName": "敏捷",
		"unlock": {
			"cost": 100,
			"requires": []
		},
		"unlockGroup": "cogs",
		"abilities": [
			{
				"id": "mirana_celestial_quiver_dc",
				"name": "天界箭袋",
				"desc": "米拉娜的下一次攻击将附带额外的魔法伤害和物品威力。",
				"cooldown": "4",
				"manacost": null,
				"values": [
					{
						"label": "额外伤害",
						"value": "20"
					},
					{
						"label": "额外物品威力",
						"value": "20%"
					}
				]
			},
			{
				"id": "mirana_starfall_dc",
				"name": "群星风暴",
				"desc": "召唤一波流星砸向附近的敌方单位。675范围内最近的敌方单位将会再受到一次冲击。",
				"cooldown": "12",
				"manacost": "80 / 90 / 100 / 110",
				"values": [
					{
						"label": "伤害",
						"value": "75 / 150 / 225 / 300"
					},
					{
						"label": "第二颗流星伤害",
						"value": "80%"
					},
					{
						"label": "范围",
						"value": "675"
					}
				]
			},
			{
				"id": "mirana_arrow",
				"name": "月神之箭",
				"desc": "射出一支绝对精准的箭矢，对穿过的所有单位（击中第一个队长后停下）造成伤害并眩晕目标。目标距离越远，眩晕时间越长，最短0.01秒，最长可达2.3 / 3.2 / 4.1 / 5秒。根据箭矢飞行的距离还将对目标额外造成最多180点伤害。若击中的是非远古的普通单位，将直接秒杀。对队长和首领造成100%额外伤害。",
				"cooldown": "19 / 18 / 17 / 16",
				"manacost": "90",
				"values": [
					{
						"label": "距离",
						"value": "3000"
					},
					{
						"label": "最短眩晕时间",
						"value": "0.01"
					},
					{
						"label": "最长眩晕时间",
						"value": "2.3 / 3.2 / 4.1 / 5"
					},
					{
						"label": "最大额外伤害",
						"value": "180"
					},
					{
						"label": "队长/首领额外伤害",
						"value": "100%"
					}
				]
			},
			{
				"id": "mirana_solar_flare",
				"name": "太阳金辉",
				"desc": "逐渐提升米拉娜和所有友方英雄的攻击速度和攻击力，3秒后达到最大威力。",
				"cooldown": "80 / 70 / 60",
				"manacost": "125",
				"values": [
					{
						"label": "最大攻击速度",
						"value": "70 / 110 / 150"
					},
					{
						"label": "最大伤害",
						"value": "70 / 110 / 150"
					},
					{
						"label": "总持续时间",
						"value": "12"
					}
				]
			}
		]
	},
	{
		"npc": "npc_dota_hero_lina",
		"name": "莉娜",
		"attrName": "智力",
		"unlock": null,
		"unlockGroup": "initial",
		"abilities": [
			{
				"id": "lina_dragon_slave_dc",
				"name": "龙破斩",
				"desc": "莉娜引导龙的吐息，放出一波火焰，烧焦所有波及的敌人。",
				"cooldown": "11 / 10 / 9 / 8",
				"manacost": "90 / 100 / 110 / 120",
				"values": [
					{
						"label": "伤害",
						"value": "65 / 125 / 185 / 245"
					},
					{
						"label": "宽度",
						"value": "275"
					}
				]
			},
			{
				"id": "lina_laguna_blade",
				"name": "神灭斩",
				"desc": "对单个敌方单位射出闪电，造成大量伤害。",
				"cooldown": "60 / 50 / 40",
				"manacost": "150 / 300 / 450",
				"values": [
					{
						"label": "伤害",
						"value": "450 / 600 / 750"
					},
					{
						"label": "顶峰持续时间",
						"value": "0"
					},
					{
						"label": "顶峰叠加层数",
						"value": "0"
					}
				]
			}
		]
	},
	{
		"npc": "npc_dota_hero_crystal_maiden",
		"name": "水晶室女",
		"attrName": "智力",
		"unlock": null,
		"unlockGroup": "initial",
		"abilities": [
			{
				"id": "crystal_maiden_frostbite_dc",
				"name": "冰封禁制",
				"desc": "向一个敌方单位投掷一块冰晶，将其冻结在冰中，使其无法移动和攻击，同时造成持续伤害。冰晶穿过的敌人同样会被冻结。对非远古单位造成4倍伤害。",
				"cooldown": "9 / 8 / 7 / 6",
				"manacost": "125 / 135 / 145 / 155",
				"values": [
					{
						"label": "每秒伤害",
						"value": "100 / 120 / 140 / 160"
					},
					{
						"label": "持续时间",
						"value": "1.5 / 2 / 2.5 / 3"
					},
					{
						"label": "沿途作用范围",
						"value": "130"
					}
				]
			},
			{
				"id": "crystal_maiden_brilliance_aura_dc",
				"name": "奥术光环",
				"desc": "为地图上所有友方单位提供魔法恢复。水晶室女被动获得魔法恢复增强。可以对自身或友军施法来恢复魔法。",
				"cooldown": "13 / 12 / 11 / 10",
				"manacost": null,
				"values": [
					{
						"label": "魔法回复",
						"value": "150 / 225 / 300 / 375"
					},
					{
						"label": "魔法恢复",
						"value": "1 / 1.5 / 2 / 2.5"
					}
				]
			},
			{
				"id": "crystal_maiden_freezing_field_dc",
				"name": "极寒领域",
				"desc": "持续施法 - 以水晶室女为中心召唤100次随机冰爆轰炸敌人，将其减速并造成大量伤害。持续10秒。",
				"cooldown": "80 / 70 / 60",
				"manacost": "200 / 400 / 600",
				"values": [
					{
						"label": "范围",
						"value": "810"
					},
					{
						"label": "爆炸次数",
						"value": "100"
					},
					{
						"label": "移动速度减缓",
						"value": "-40%"
					},
					{
						"label": "攻击速度降低",
						"value": "-80 / -120 / -160"
					},
					{
						"label": "冰爆伤害",
						"value": "115 / 170 / 225"
					}
				]
			},
			{
				"id": "crystal_maiden_freezing_field_stop_dc",
				"name": "停止极寒领域",
				"desc": "立刻停止极寒领域",
				"cooldown": "1",
				"manacost": null,
				"values": []
			}
		]
	},
	{
		"npc": "npc_dota_hero_sniper",
		"name": "狙击手",
		"attrName": "敏捷",
		"unlock": {
			"cost": 100,
			"requires": []
		},
		"unlockGroup": "cogs",
		"abilities": [
			{
				"id": "sniper_shrapnel",
				"name": "榴霰弹",
				"desc": "消耗一点能量射出一发带有爆炸弹片的榴霰弹，在目标区域降下弹雨。区域内的敌军受到伤害并被减速。榴霰弹将给予目标区域的视野。榴霰弹的能量每过25 / 23 / 21 / 19秒恢复1点。",
				"cooldown": null,
				"manacost": "75",
				"values": [
					{
						"label": "移动速度减缓",
						"value": "-10% / -15% / -20% / -25%"
					},
					{
						"label": "作用范围",
						"value": "400 / 425 / 450 / 475"
					},
					{
						"label": "伤害",
						"value": "30 / 45 / 60 / 75"
					},
					{
						"label": "持续时间",
						"value": "10"
					}
				]
			},
			{
				"id": "sniper_headshot_dc",
				"name": "爆头",
				"desc": "狙击手提高他的精确度，有一定概率造成20 / 50 / 80 / 110点额外伤害并击退敌人。敌人距离狙击手越近，击退距离越远。爆头会短暂地降低敌人-100%移动和攻击速度。",
				"cooldown": null,
				"manacost": null,
				"values": [
					{
						"label": "额外伤害",
						"value": "20 / 50 / 80 / 110"
					},
					{
						"label": "触发几率",
						"value": "40%"
					},
					{
						"label": "最远击退距离",
						"value": "50"
					},
					{
						"label": "减速持续时间",
						"value": "0.2 / 0.3 / 0.4 / 0.5"
					}
				]
			},
			{
				"id": "sniper_take_aim_dc",
				"name": "瞄准",
				"desc": "被动提升狙击手160 / 240 / 320 / 400攻击距离。施放后，狙击手的视野、爆头几率和攻击距离提升。自身在持续时间内减速65%，并且视野限制在前方的锥形区域内。",
				"cooldown": "20 / 18 / 16 / 14",
				"manacost": "50",
				"values": [
					{
						"label": "持续时间",
						"value": "4"
					},
					{
						"label": "主动效果攻击距离加成",
						"value": "75 / 150 / 225 / 300"
					},
					{
						"label": "被动额外攻击距离",
						"value": "160 / 240 / 320 / 400"
					},
					{
						"label": "视野加成",
						"value": "500 / 750 / 1000 / 1250"
					},
					{
						"label": "爆头几率",
						"value": "100%"
					}
				]
			},
			{
				"id": "sniper_assassinate_dc",
				"name": "暗杀",
				"desc": "狙击手锁定一个目标敌方单位，经过短时间瞄准后射出一发毁灭性的子弹，从远距离对目标造成狙击手的攻击伤害 + 额外伤害，并且短暂眩晕目标。",
				"cooldown": "20 / 15 / 10",
				"manacost": "175",
				"values": [
					{
						"label": "伤害",
						"value": "300 / 400 / 500"
					}
				]
			}
		]
	},
	{
		"npc": "npc_dota_hero_shredder",
		"name": "伐木机",
		"attrName": "力量",
		"unlock": null,
		"unlockGroup": "initial",
		"abilities": [
			{
				"id": "shredder_whirling_death_dc",
				"name": "死亡旋风",
				"desc": "伐木机使极其锋利的刀刃飞旋，对敌人造成伤害并摧毁他周围的树木。根据砍倒的树木数量会造成额外伤害。伐木机每击中一个单位都会获得额外属性。",
				"cooldown": "7 / 6 / 5 / 4",
				"manacost": "100",
				"values": [
					{
						"label": "范围",
						"value": "325"
					},
					{
						"label": "伤害",
						"value": "90 / 150 / 210 / 270"
					},
					{
						"label": "树倒额外伤害",
						"value": "9 / 16 / 23 / 30"
					},
					{
						"label": "持续时间",
						"value": "5 / 6 / 7 / 8"
					},
					{
						"label": "每个击中单位提供属性",
						"value": "0.5 / 1 / 1.5 / 2"
					}
				]
			},
			{
				"id": "shredder_timber_chain_dc",
				"name": "伐木锯链",
				"desc": "伐木机发射一条锯链，锯链会嵌入第一棵碰到的树里，然后将他拉向那棵树。行进过程中任何碰到的敌方单位都会受到伤害。",
				"cooldown": "4",
				"manacost": "60 / 70 / 80 / 90",
				"values": [
					{
						"label": "范围",
						"value": "225"
					},
					{
						"label": "速度",
						"value": "2200 / 2400 / 2600 / 2800"
					},
					{
						"label": "伤害",
						"value": "45 / 105 / 165 / 225"
					}
				]
			},
			{
				"id": "shredder_reactive_armor_dc",
				"name": "活性护甲",
				"desc": "伐木机每次受到攻击或技能伤害，他的生命恢复和护甲值都会提升。来自队长和首领的攻击和技能伤害提供5倍叠加层数。",
				"cooldown": null,
				"manacost": null,
				"values": [
					{
						"label": "额外护甲",
						"value": "0.4 / 0.5 / 0.6 / 0.7"
					},
					{
						"label": "额外生命恢复",
						"value": "0.5 / 0.6 / 0.7 / 0.8"
					},
					{
						"label": "最大叠加层数",
						"value": "10 / 15 / 20 / 25"
					},
					{
						"label": "叠加效果持续时间",
						"value": "6 / 7 / 8 / 9"
					}
				]
			},
			{
				"id": "shredder_chakram",
				"name": "锯齿飞轮",
				"desc": "伐木机将主锯刃射向目标区域，锯刃会高速旋转，对周围的敌方单位造成伤害。在锯刃作用范围内的敌方单位每损失最大生命值的5%，他们的移动速度都会进一步被降低。锯刃在发射和收回的过程中都将造成伤害并砍倒碰到的树木。在发射锯刃后伐木机将无法攻击，同时会持续消耗魔法。",
				"cooldown": "8",
				"manacost": "90 / 120 / 150",
				"values": [
					{
						"label": "作用范围",
						"value": "200"
					},
					{
						"label": "飞行伤害",
						"value": "125 / 200 / 275"
					},
					{
						"label": "每秒造成伤害",
						"value": "100 / 125 / 150"
					},
					{
						"label": "移动速度减缓",
						"value": "5%"
					},
					{
						"label": "每秒消耗魔法",
						"value": "10 / 15 / 20"
					}
				]
			}
		]
	},
	{
		"npc": "npc_dota_hero_gyrocopter",
		"name": "矮人直升机",
		"attrName": "敏捷",
		"unlock": null,
		"unlockGroup": "initial",
		"abilities": [
			{
				"id": "gyrocopter_rocket_barrage_dc",
				"name": "火箭弹幕",
				"desc": "向矮人直升机附近一定范围内的敌方单位齐射导弹。持续3秒。",
				"cooldown": "7 / 6.5 / 6 / 5.5",
				"manacost": "75",
				"values": [
					{
						"label": "范围",
						"value": "400"
					},
					{
						"label": "每秒发射导弹数",
						"value": "10"
					},
					{
						"label": "火箭伤害",
						"value": "8 / 14 / 20 / 26"
					}
				]
			},
			{
				"id": "gyrocopter_homing_missile_dc",
				"name": "追踪导弹",
				"desc": "发射一枚会自动定位敌方单位目标的追踪导弹。导弹发射后持续增加飞行速度，击中目标时造成伤害和眩晕。被击中的敌人在一定持续时间内受到更高的伤害。",
				"cooldown": null,
				"manacost": "60",
				"values": [
					{
						"label": "眩晕时间",
						"value": "1.3 / 1.7 / 2.1 / 2.5"
					},
					{
						"label": "伤害",
						"value": "90 / 180 / 270 / 360"
					},
					{
						"label": "伤害加深",
						"value": "4% / 6% / 8% / 10%"
					},
					{
						"label": "伤害加深持续时间",
						"value": "5"
					}
				]
			},
			{
				"id": "gyrocopter_flak_cannon",
				"name": "高射火炮",
				"desc": "矮人直升机的攻击会击中他附近一定范围内的若干额外敌方单位，持续一定次数的攻击。持续12秒或攻击次数耗尽。",
				"cooldown": "22 / 20 / 18 / 16",
				"manacost": "50 / 60 / 70 / 80",
				"values": [
					{
						"label": "作用范围",
						"value": "1050"
					},
					{
						"label": "最多攻击次数",
						"value": "4 / 5 / 6 / 7"
					},
					{
						"label": "物品威力",
						"value": "50%"
					},
					{
						"label": "额外目标数量",
						"value": "4 / 5 / 6 / 7"
					}
				]
			},
			{
				"id": "gyrocopter_side_gunner_spawn_ability_dc",
				"name": "侧翼机枪",
				"desc": "矮人直升机获得1个侧翼机枪，每隔1.3秒，会随他的攻击一同攻击700范围内的敌方单位。",
				"cooldown": null,
				"manacost": null,
				"values": [
					{
						"label": "侧翼机枪数量",
						"value": "1"
					},
					{
						"label": "攻击间隔",
						"value": "1.3"
					},
					{
						"label": "物品威力",
						"value": "75%"
					}
				]
			},
			{
				"id": "gyrocopter_call_down",
				"name": "召唤飞弹",
				"desc": "召唤3波防空导弹，对目标区域内的敌方单位造成减速和伤害。每次打击与上一次间隔500距离。",
				"cooldown": "60 / 50 / 40",
				"manacost": "150 / 200 / 250",
				"values": [
					{
						"label": "减速持续时间",
						"value": "4"
					},
					{
						"label": "导弹减速",
						"value": "60%"
					},
					{
						"label": "导弹伤害",
						"value": "200 / 350 / 500"
					},
					{
						"label": "作用范围",
						"value": "425"
					},
					{
						"label": "打击间隔",
						"value": "1"
					},
					{
						"label": "打击次数",
						"value": "3"
					}
				]
			}
		]
	},
	{
		"npc": "npc_dota_hero_troll_warlord",
		"name": "巨魔战将",
		"attrName": "敏捷",
		"unlock": {
			"cost": 100,
			"requires": []
		},
		"unlockGroup": "cogs",
		"abilities": [
			{
				"id": "troll_warlord_whirling_axes_ranged",
				"name": "旋风飞斧（远程）",
				"desc": "巨魔战将掷出手中的五把飞斧，减速并伤害前方950范围锥形区域内的敌方单位。",
				"cooldown": "9",
				"manacost": "50",
				"values": [
					{
						"label": "距离",
						"value": "950"
					},
					{
						"label": "飞斧伤害",
						"value": "60 / 80 / 100 / 120"
					},
					{
						"label": "减速持续时间",
						"value": "2.5 / 3 / 3.5 / 4"
					},
					{
						"label": "移动速度减缓",
						"value": "40%"
					}
				]
			},
			{
				"id": "troll_warlord_whirling_axes_melee",
				"name": "旋风飞斧（近战）",
				"desc": "巨魔战将掷出两把飞斧环绕在他周围，使敌方单位受到伤害，并且部分普通攻击将不能命中。",
				"cooldown": "9",
				"manacost": "50",
				"values": [
					{
						"label": "伤害",
						"value": "75 / 120 / 165 / 210"
					},
					{
						"label": "作用范围",
						"value": "450"
					},
					{
						"label": "攻击落空持续时间",
						"value": "5"
					},
					{
						"label": "攻击落空几率",
						"value": "60%"
					},
					{
						"label": "环绕持续时间",
						"value": "3"
					}
				]
			},
			{
				"id": "troll_warlord_berserkers_rage",
				"name": "狂战士之怒",
				"desc": "近战形态下巨魔战将的攻击有几率触发诱捕，阻止目标移动或使用位移类技能。另外近战形态下还拥有额外移动速度。远程形态下巨魔战将的攻击有几率使目标残废，造成额外伤害，并且降低目标的移动和攻击速度。",
				"cooldown": null,
				"manacost": null,
				"values": [
					{
						"label": "移动速度加成",
						"value": "15 / 20 / 25 / 30"
					},
					{
						"label": "诱捕概率",
						"value": "20%"
					},
					{
						"label": "诱捕持续时间",
						"value": "0.8 / 1.2 / 1.6 / 2"
					},
					{
						"label": "残废几率",
						"value": "20%"
					},
					{
						"label": "残废持续时间",
						"value": "0.8 / 1.2 / 1.6 / 2"
					},
					{
						"label": "残废移动速度减缓",
						"value": "8% / 16% / 24% / 32%"
					},
					{
						"label": "残废攻击速度降低",
						"value": "8 / 16 / 24 / 32"
					},
					{
						"label": "残废伤害",
						"value": "10 / 15 / 20 / 25"
					}
				]
			},
			{
				"id": "troll_warlord_battle_trance",
				"name": "战斗专注",
				"desc": "巨魔战将释放出强大的战斗专注，强迫自身持续攻击900距离内最近的敌方单位，以英雄优先。攻击时不会被减速。专注期间不会因伤害而阵亡。提供额外吸血、攻击速度、状态抗性和移动速度。施放时施加弱驱散。\n\n驱散类型：弱驱散",
				"cooldown": "90 / 80 / 70",
				"manacost": "150",
				"values": [
					{
						"label": "专注持续时间",
						"value": "6.5"
					},
					{
						"label": "吸血",
						"value": "40% / 60% / 80%"
					},
					{
						"label": "攻击速度",
						"value": "140 / 170 / 200"
					},
					{
						"label": "移动速度提升",
						"value": "30%"
					},
					{
						"label": "状态抗性",
						"value": "15% / 20% / 25%"
					}
				]
			}
		]
	},
	{
		"npc": "npc_dota_hero_kunkka",
		"name": "昆卡",
		"attrName": "力量",
		"unlock": null,
		"unlockGroup": "initial",
		"abilities": [
			{
				"id": "kunkka_torrent",
				"name": "洪流",
				"desc": "召唤喷涌的洪流，短暂延迟后，将敌人冲上天，造成伤害、眩晕和减速。",
				"cooldown": "16 / 14 / 12 / 10",
				"manacost": "90",
				"values": [
					{
						"label": "作用范围",
						"value": "250"
					},
					{
						"label": "移速减缓",
						"value": "-40%"
					},
					{
						"label": "减速持续时间",
						"value": "1 / 2 / 3 / 4"
					},
					{
						"label": "眩晕时间",
						"value": "1.4"
					},
					{
						"label": "延迟",
						"value": "1.6"
					},
					{
						"label": "伤害",
						"value": "110 / 180 / 250 / 320"
					}
				]
			},
			{
				"id": "kunkka_x_marks_the_spot_dc",
				"name": "X标记",
				"desc": "昆卡用X标记他的位置，数秒后会返回。昆卡在持续时间内可以随时触发返回。标记期间，昆卡获得额外移动速度和护甲。他返回时，沿途至X的敌人都会受到伤害。",
				"cooldown": "24 / 20 / 16 / 12",
				"manacost": "50",
				"values": [
					{
						"label": "延迟",
						"value": "6"
					},
					{
						"label": "移动速度加成",
						"value": "10% / 15% / 20% / 25%"
					},
					{
						"label": "护甲加成",
						"value": "4 / 6 / 8 / 10"
					},
					{
						"label": "返回伤害",
						"value": "150 / 225 / 300 / 375"
					}
				]
			},
			{
				"id": "kunkka_ghostship",
				"name": "幽灵船",
				"desc": "召唤一艘幽灵船驶过战场，直到撞成粉碎，残骸周围的敌人将会因撞击受到伤害并眩晕。被幽灵船碰到的友军会获得2倍效果的统帅朗姆酒。",
				"cooldown": "50 / 40 / 30",
				"manacost": "125 / 175 / 225",
				"values": [
					{
						"label": "撞击延迟",
						"value": "3.1"
					},
					{
						"label": "施法距离",
						"value": "2000"
					},
					{
						"label": "作用宽度",
						"value": "450"
					},
					{
						"label": "眩晕时间",
						"value": "1.2"
					}
				]
			},
			{
				"id": "kunkka_return_dc",
				"name": "返回",
				"desc": "将昆卡送回X标记处，并对沿途的敌人造成伤害。",
				"cooldown": "1",
				"manacost": null,
				"values": []
			}
		]
	},
	{
		"npc": "npc_dota_hero_dark_seer",
		"name": "黑暗贤者",
		"attrName": "智力",
		"unlock": null,
		"unlockGroup": "initial",
		"abilities": [
			{
				"id": "dark_seer_vacuum_dc",
				"name": "真空",
				"desc": "黑暗贤者在目标区域制造一个真空环境，将周围的敌方单位吸入，具有打断效果并造成伤害。",
				"cooldown": "15 / 14 / 13 / 12",
				"manacost": "60 / 90 / 120 / 150",
				"values": [
					{
						"label": "范围",
						"value": "400 / 450 / 500 / 550"
					},
					{
						"label": "伤害",
						"value": "100 / 180 / 260 / 340"
					}
				]
			},
			{
				"id": "dark_seer_ion_shell",
				"name": "离子外壳",
				"desc": "将目标用一个尖刺之盾包裹起来，对周围的敌人造成伤害。",
				"cooldown": "9 / 8.5 / 8 / 7.5",
				"manacost": "100 / 110 / 120 / 130",
				"values": [
					{
						"label": "作用范围",
						"value": "275"
					},
					{
						"label": "每秒伤害",
						"value": "20 / 40 / 60 / 80"
					},
					{
						"label": "持续时间",
						"value": "15"
					}
				]
			},
			{
				"id": "dark_seer_surge_dc",
				"name": "奔腾不息",
				"desc": "为一个友方目标注入能量，使其在短时间内移动速度爆发，并且获得相位移动状态，使其达到最大移动速度，并且无法被减速。",
				"cooldown": "24 / 19 / 14 / 9",
				"manacost": "50",
				"values": [
					{
						"label": "持续时间",
						"value": "3 / 4 / 5 / 6"
					},
					{
						"label": "移动速度加成",
						"value": "550"
					},
					{
						"label": "路径作用范围",
						"value": "0"
					}
				]
			},
			{
				"id": "dark_seer_normal_punch_dc",
				"name": "普通一拳",
				"desc": "被动技能。使黑暗贤者下次对任意敌方单位的攻击具有克敌机先效果，可以打出目标的复制体，并且根据过去3秒内黑暗贤者的移动距离造成伤害和眩晕。目标会对撞到的每个敌人造成伤害和击退。",
				"cooldown": "10",
				"manacost": null,
				"values": [
					{
						"label": "最大眩晕时间",
						"value": "1.25"
					},
					{
						"label": "最远击退距离",
						"value": "350"
					},
					{
						"label": "幻象持续时间",
						"value": "6"
					},
					{
						"label": "伤害上限",
						"value": "400"
					},
					{
						"label": "碰撞范围",
						"value": "150"
					},
					{
						"label": "碰撞伤害",
						"value": "50%"
					}
				]
			},
			{
				"id": "dark_seer_wall_of_replica_dc",
				"name": "复制之墙",
				"desc": "制造一堵扭曲的光墙，对穿过的任意敌方单位造成伤害和减速，并复制一个其自身的幻象，幻象由黑暗贤者控制。每个敌方单位每次光墙只会被复制一次。队长的复制体拥有队长最大生命值的60%。",
				"cooldown": "100",
				"manacost": "125 / 250 / 375",
				"values": [
					{
						"label": "墙体持续时间",
						"value": "15 / 18 / 21"
					},
					{
						"label": "复制体攻击力",
						"value": "100% / 125% / 150%"
					},
					{
						"label": "幻象承受伤害",
						"value": "100% / 75% / 50%"
					},
					{
						"label": "移动速度减缓",
						"value": "75%"
					},
					{
						"label": "减速持续时间",
						"value": "1"
					},
					{
						"label": "幻象持续时间",
						"value": "15"
					},
					{
						"label": "伤害",
						"value": "25 / 40 / 55"
					}
				]
			}
		]
	},
	{
		"npc": "npc_dota_hero_axe",
		"name": "斧王",
		"attrName": "力量",
		"unlock": {
			"cost": 100,
			"requires": []
		},
		"unlockGroup": "cogs",
		"abilities": [
			{
				"id": "axe_one_man_army_dc",
				"name": "一人之军",
				"desc": "斧王会根据其50%的护甲获得力量。",
				"cooldown": null,
				"manacost": null,
				"values": [
					{
						"label": "护甲转为力量",
						"value": "50%"
					}
				]
			},
			{
				"id": "axe_berserkers_call_dc",
				"name": "狂战士之吼",
				"desc": "斧王嘲讽附近的敌方单位，强迫他们攻击自己，同时在持续时间内获得额外护甲和攻击速度。",
				"cooldown": "18 / 16 / 14 / 12",
				"manacost": "90 / 100 / 110 / 120",
				"values": [
					{
						"label": "范围",
						"value": "315"
					},
					{
						"label": "护甲提升",
						"value": "12 / 13 / 14 / 15"
					},
					{
						"label": "持续时间",
						"value": "2.4 / 2.7 / 3 / 3.3"
					},
					{
						"label": "额外攻击速度",
						"value": "30 / 45 / 60 / 75"
					}
				]
			},
			{
				"id": "axe_battle_hunger_dc",
				"name": "战斗饥渴",
				"desc": "激怒一个友方单位，持续为其治疗，并在持续时间内使其所有造成的伤害都获得吸血效果",
				"cooldown": "18 / 14 / 10 / 6",
				"manacost": "50 / 60 / 70 / 80",
				"values": [
					{
						"label": "持续时间",
						"value": "9"
					},
					{
						"label": "每秒治疗",
						"value": "12 / 16 / 20 / 24"
					},
					{
						"label": "吸血",
						"value": "13% / 16% / 19% / 21%"
					}
				]
			},
			{
				"id": "axe_counter_helix_dc",
				"name": "反击螺旋",
				"desc": "受到一定次数攻击或攻击敌方单位后，斧王就会做出螺旋反击，对附近所有敌方单位造成纯粹伤害。",
				"cooldown": "0.3",
				"manacost": null,
				"values": [
					{
						"label": "伤害",
						"value": "100 / 120 / 140 / 160"
					},
					{
						"label": "范围",
						"value": "275"
					},
					{
						"label": "螺旋所需攻击次数",
						"value": "6 / 5 / 4 / 3"
					}
				]
			},
			{
				"id": "axe_culling_blade_dc",
				"name": "淘汰之刃",
				"desc": "斧王向前跳跃，打击小范围内的所有敌人。队长和首领会受到纯粹伤害，如果生命值低于斩杀临界值则会被秒杀。所有其他敌人会被秒杀。秒杀敌人后，斧王和附近的友军获得临时的速度加成。",
				"cooldown": "15 / 12.5 / 10",
				"manacost": "100 / 75 / 50",
				"values": [
					{
						"label": "跳跃距离",
						"value": "700 / 800 / 900"
					},
					{
						"label": "作用范围",
						"value": "250 / 300 / 350"
					},
					{
						"label": "伤害",
						"value": "150 / 250 / 350"
					},
					{
						"label": "队长斩杀临界值",
						"value": "5% / 10% / 15%"
					},
					{
						"label": "速度提升",
						"value": "40%"
					},
					{
						"label": "加速持续时间",
						"value": "6"
					},
					{
						"label": "加速范围",
						"value": "900"
					}
				]
			}
		]
	},
	{
		"npc": "npc_dota_hero_void_spirit",
		"name": "虚无之灵",
		"attrName": "全才",
		"unlock": {
			"cost": 100,
			"requires": []
		},
		"unlockGroup": "cogs",
		"abilities": [
			{
				"id": "void_spirit_intrinsic_edge_dc",
				"name": "内在优势",
				"desc": "虚无之灵从每点属性获得的攻击力提升15%，并且从力量中获得的生命恢复、敏捷中获得的攻击速度和智力中获得的魔法恢复提升30%。",
				"cooldown": null,
				"manacost": null,
				"values": [
					{
						"label": "次级属性加成",
						"value": "30%"
					},
					{
						"label": "属性伤害加成",
						"value": "15%"
					}
				]
			},
			{
				"id": "void_spirit_aether_remnant_dc",
				"name": "残阴",
				"desc": "虚无之灵向目标地点派出一个残像。残像观察着一片区域，面朝矢量的方向。当有目标进入其视线，残像会拉扯该单位附近所有敌人，并造成伤害。残像会在整个牵引时间内持续牵引。",
				"cooldown": "17 / 15 / 13 / 11",
				"manacost": "75 / 80 / 85 / 90",
				"values": [
					{
						"label": "牵引范围",
						"value": "300"
					},
					{
						"label": "观察距离",
						"value": "450"
					},
					{
						"label": "观察范围",
						"value": "130"
					},
					{
						"label": "启动时间",
						"value": "0.4"
					},
					{
						"label": "伤害",
						"value": "90 / 180 / 270 / 360"
					},
					{
						"label": "牵引持续时间",
						"value": "1 / 1.2 / 1.4 / 1.6"
					},
					{
						"label": "残像持续时间",
						"value": "17"
					}
				]
			},
			{
				"id": "void_spirit_dissimilate",
				"name": "异化",
				"desc": "虚无之灵暂时遁入太虚，创造数个灵扉。穿过灵扉他能重组自身。穿出灵扉后，他对区域内所有敌人造成伤害。",
				"cooldown": "20 / 17 / 14 / 11",
				"manacost": "110",
				"values": [
					{
						"label": "相位持续时间",
						"value": "1.1"
					}
				]
			},
			{
				"id": "void_spirit_resonant_pulse_dc",
				"name": "共鸣脉冲",
				"desc": "虚无之灵将自己包裹在保护性护盾之中，可以吸收物理伤害，并围绕自身发出一次伤害性脉冲。脉冲每击中一名敌方英雄或队长，护盾的伤害吸收量都会提升（其他单位的提升量较低）。",
				"cooldown": "18",
				"manacost": "115 / 120 / 125 / 130",
				"values": [
					{
						"label": "每个击中单位提供护盾",
						"value": "10 / 15 / 20 / 25"
					},
					{
						"label": "每个击中队长提供护盾",
						"value": "50 / 70 / 90 / 110"
					},
					{
						"label": "脉冲作用范围",
						"value": "500"
					},
					{
						"label": "伤害",
						"value": "75 / 150 / 225 / 300"
					},
					{
						"label": "护盾持续时间",
						"value": "10"
					},
					{
						"label": "基础伤害护盾",
						"value": "25 / 50 / 75 / 100"
					}
				]
			},
			{
				"id": "void_spirit_astral_step",
				"name": "太虚之径",
				"desc": "虚无之灵撕裂现实进入精神位面，再出现在目标地点，攻击沿途的所有敌人，并带有额外物品威力。此次攻击将施加一个太虚印记，造成1.25秒减速，然后引爆。",
				"cooldown": null,
				"manacost": "90",
				"values": [
					{
						"label": "距离",
						"value": "800 / 900 / 1000"
					},
					{
						"label": "太虚印记伤害",
						"value": "130 / 230 / 330"
					},
					{
						"label": "移动速度减缓",
						"value": "40% / 60% / 80%"
					},
					{
						"label": "额外物品威力",
						"value": "25%"
					}
				]
			}
		]
	},
	{
		"npc": "npc_dota_hero_invoker",
		"name": "祈求者",
		"attrName": "智力",
		"unlock": {
			"cost": 100,
			"requires": [
				"需先完成第二幕第二章（暗黑狂欢剧情）"
			]
		},
		"unlockGroup": "story",
		"abilities": [
			{
				"id": "invoker_cold_snap_dc",
				"name": "急速冷却",
				"desc": "祈求者将敌人的热量抽空，将其降到绝对零度，持续时间取决于冰元素等级。敌人将受到伤害并被短暂冻结，后续攻击会使敌人再次冻结并造成额外伤害。被冻结的频率固定，但是冻结的冷却时间将会随着冰元素等级提高而缩短。每次冻结还会冻结目标300范围内的敌人并造成伤害。",
				"cooldown": "15",
				"manacost": "90",
				"values": [
					{
						"label": "急速冷却持续时间（冰）",
						"value": "3 / 3.4 / 3.8 / 4.2 / 4.6 / 5 / 5.4 / 5.8 / 6.2"
					},
					{
						"label": "冻结持续时间",
						"value": "0.4"
					},
					{
						"label": "冻结冷却时间（冰）",
						"value": "0.8 / 0.77 / 0.74 / 0.71 / 0.68 / 0.65 / 0.62 / 0.59 / 0.56"
					},
					{
						"label": "冷却伤害（冰）",
						"value": "28 / 36 / 44 / 52 / 60 / 68 / 76 / 84 / 92"
					},
					{
						"label": "冻结范围",
						"value": "300"
					}
				]
			},
			{
				"id": "invoker_ghost_walk",
				"name": "幽灵漫步",
				"desc": "祈求者操纵冰电之力围绕自身，使自己隐形并且获得生命和魔法恢复。各种元素的不平衡导致附近敌人的移动速度被减缓，减速效果取决于冰元素的等级，并使祈求者自身移动速度减缓，减速效果与雷元素等级成反比。",
				"cooldown": "25",
				"manacost": "125",
				"values": [
					{
						"label": "持续时间",
						"value": "15"
					},
					{
						"label": "减速作用范围",
						"value": "450"
					},
					{
						"label": "敌方减速（冰）",
						"value": "-20% / -25% / -30% / -35% / -40% / -45% / -50% / -55% / -60%"
					},
					{
						"label": "自身速度变化（雷）",
						"value": "-20% / -15% / -10% / -5% / 0% / 5% / 10% / 15% / 20%"
					},
					{
						"label": "生命恢复（冰）",
						"value": "2 / 4 / 6 / 8 / 10 / 12 / 14 / 16 / 18"
					},
					{
						"label": "魔法恢复（雷）",
						"value": "2 / 4 / 6 / 8 / 10 / 12 / 14 / 16 / 18"
					}
				]
			},
			{
				"id": "invoker_tornado_dc",
				"name": "飓风",
				"desc": "释放出一道快速移动的飓风，将路径上的敌方单位卷起，使其在空中无助地漂浮一段时间，然后落地受死。最大距离取决于雷元素等级。滞空时间取决于冰元素等级。落地伤害取决于雷元素的等级。\n\n驱散类型：弱驱散",
				"cooldown": "17",
				"manacost": "100",
				"values": [
					{
						"label": "行进距离（雷）",
						"value": "1500 / 1800 / 2100 / 2400 / 2700 / 3000 / 3300 / 3600 / 3900"
					},
					{
						"label": "范围",
						"value": "200"
					},
					{
						"label": "滞空时间（冰）",
						"value": "1.2 / 1.4 / 1.6 / 1.8 / 2 / 2.2 / 2.4 / 2.6 / 2.8"
					},
					{
						"label": "基础伤害",
						"value": "50"
					},
					{
						"label": "增加伤害（雷）",
						"value": "45 / 90 / 135 / 180 / 225 / 270 / 315 / 360 / 405"
					}
				]
			},
			{
				"id": "invoker_emp_dc",
				"name": "电磁脉冲",
				"desc": "祈求者在指定位置召唤出一道强力的电磁脉冲，2.9秒后将自动爆炸。爆炸对范围内所有敌人根据雷元素的等级造成伤害，并且祈求者每击中一个单位都会恢复5点魔法，每个队长是50点。",
				"cooldown": "16",
				"manacost": "80",
				"values": [
					{
						"label": "爆炸延迟",
						"value": "2.9"
					},
					{
						"label": "范围",
						"value": "675"
					},
					{
						"label": "伤害（雷）",
						"value": "100 / 140 / 180 / 220 / 260 / 300 / 340 / 380 / 420"
					},
					{
						"label": "每个击中单位恢复魔法",
						"value": "5"
					},
					{
						"label": "每个击中队长恢复魔法",
						"value": "50"
					}
				]
			},
			{
				"id": "invoker_alacrity",
				"name": "灵动迅捷",
				"desc": "祈求者给友方单位灌注强大的能量，提高其攻击速度和攻击力。攻击速度提升程度取决于雷元素等级，攻击力提升取决于火元素等级。",
				"cooldown": "15",
				"manacost": "75",
				"values": [
					{
						"label": "攻击速度提升（雷）",
						"value": "10 / 22 / 34 / 46 / 58 / 70 / 82 / 94 / 106"
					},
					{
						"label": "攻击力提升（火）",
						"value": "10 / 22 / 34 / 46 / 58 / 70 / 82 / 94 / 106"
					},
					{
						"label": "持续时间",
						"value": "9"
					}
				]
			},
			{
				"id": "invoker_chaos_meteor_dc",
				"name": "混沌陨石",
				"desc": "祈求者从太空中召唤一枚燃烧的流星打击指定位置。流星着陆后会向前滚动一段距离，每隔一段时间撞击一次作用范围内的敌人，造成基于火元素等级的撞击伤害，滚动距离取决于雷元素的等级。每被撞击一次都将持续受到烧灼伤害，烧灼伤害取决于火元素的等级。",
				"cooldown": "20",
				"manacost": "200",
				"values": [
					{
						"label": "撞击延迟",
						"value": "1.3"
					},
					{
						"label": "范围",
						"value": "275"
					},
					{
						"label": "滚动距离（雷）",
						"value": "465 / 615 / 780 / 930 / 1095 / 1245 / 1410 / 1575 / 1725"
					},
					{
						"label": "撞击伤害造成间隔",
						"value": "0.5"
					},
					{
						"label": "撞击伤害（火）",
						"value": "55 / 75 / 95 / 115 / 135 / 155 / 175 / 195 / 215"
					},
					{
						"label": "烧灼持续时间",
						"value": "3"
					},
					{
						"label": "每秒烧灼伤害（火）",
						"value": "12 / 16 / 20 / 24 / 28 / 32 / 36 / 40 / 44"
					}
				]
			},
			{
				"id": "invoker_sun_strike_dc",
				"name": "阳炎冲击",
				"desc": "向目标区域释放毁灭性的阳炎之光能量，一旦能量着陆，将对区域内的敌人进行灼烧。伤害取决于火元素等级。每个击中的敌人都会受到全额伤害。",
				"cooldown": "12",
				"manacost": "100",
				"values": [
					{
						"label": "生效延迟",
						"value": "1.7"
					},
					{
						"label": "范围",
						"value": "175"
					},
					{
						"label": "伤害（火）",
						"value": "175 / 225 / 275 / 325 / 375 / 425 / 475 / 525 / 575"
					}
				]
			},
			{
				"id": "invoker_forge_spirit",
				"name": "熔炉精灵",
				"desc": "祈求者融合火之灼热和冰之坚毅，创造出熔炉精灵。熔炉精灵的攻击力和护甲取决于火元素的等级，攻击距离、持续时间和生命值取决于冰元素的等级。元素的灼热攻击能够熔化敌方英雄的护甲。熔炉精灵的产生数量取决于冰元素和火元素中等级较低的元素。",
				"cooldown": "18",
				"manacost": "75",
				"values": [
					{
						"label": "攻击力（火）",
						"value": "20 / 30 / 40 / 50 / 60 / 70 / 80 / 90 / 100"
					},
					{
						"label": "护甲（火）",
						"value": "0 / 1 / 2 / 3 / 4 / 5 / 6 / 7 / 8"
					},
					{
						"label": "攻击距离（冰）",
						"value": "305 / 360 / 415 / 470 / 525 / 580 / 635 / 690 / 745"
					},
					{
						"label": "生命值（冰）",
						"value": "300 / 400 / 500 / 600 / 700 / 800 / 900 / 1000 / 1100"
					},
					{
						"label": "持续时间（冰）",
						"value": "24 / 30 / 36 / 42 / 48 / 54 / 60 / 66 / 72"
					},
					{
						"label": "精灵数量（冰）",
						"value": "1 / 1 / 1 / 2 / 2 / 2 / 2 / 3 / 3"
					},
					{
						"label": "精灵数量（火）",
						"value": "1 / 1 / 1 / 2 / 2 / 2 / 2 / 3 / 3"
					}
				]
			},
			{
				"id": "invoker_ice_wall",
				"name": "寒冰之墙",
				"desc": "在祈求者前方创造一堵寒冰之墙，持续时间取决于冰元素的等级。冰霜之墙放射出的寒冰之气将对敌方单位造成减速和伤害，减速效果取决于冰元素的等级，每秒伤害取决于火元素的等级。",
				"cooldown": "18",
				"manacost": "125",
				"values": [
					{
						"label": "持续时间（冰）",
						"value": "3 / 4 / 5 / 6 / 7 / 8 / 9 / 10 / 11"
					},
					{
						"label": "减速（冰）",
						"value": "-30% / -45% / -60% / -75% / -90% / -105% / -120% / -135% / -150%"
					},
					{
						"label": "减速持续时间",
						"value": "2"
					},
					{
						"label": "每秒伤害（火）",
						"value": "30 / 36 / 42 / 48 / 54 / 60 / 66 / 72 / 78"
					},
					{
						"label": "冰墙长度",
						"value": "1200"
					},
					{
						"label": "冰墙宽度",
						"value": "105"
					}
				]
			},
			{
				"id": "invoker_deafening_blast",
				"name": "超震声波",
				"desc": "祈求者在自己前方释放出超强的声波，对所有敌方单位造成伤害，伤害量取决于火元素的等级。声波的绝对冲击能够将敌方单位击退，击退时间取决于冰元素的等级，同时让他们无法进行攻击，禁止攻击时间取决于雷元素的等级。",
				"cooldown": "25",
				"manacost": "150",
				"values": [
					{
						"label": "冲击距离",
						"value": "1000"
					},
					{
						"label": "伤害（火）",
						"value": "70 / 110 / 150 / 190 / 230 / 270 / 310 / 350 / 390"
					},
					{
						"label": "击退持续时间（冰）",
						"value": "1.1 / 1.2 / 1.3 / 1.4 / 1.5 / 1.6 / 1.7 / 1.8 / 1.9"
					},
					{
						"label": "缴械持续时间（雷）",
						"value": "1.5 / 2 / 2.5 / 3 / 3.5 / 4 / 4.5 / 5 / 5.5"
					}
				]
			}
		]
	},
	{
		"npc": "npc_dota_hero_marci",
		"name": "玛西",
		"attrName": "全才",
		"unlock": {
			"cost": 100,
			"requires": []
		},
		"unlockGroup": "cogs",
		"abilities": [
			{
				"id": "marci_special_delivery_dc",
				"name": "特快专递",
				"desc": "玛西召唤她的信使，信使会飞向目标地点再飞回她身边。沿途它会对200范围内的敌人造成100点伤害，打破箱子，收集道具，返回时会交到玛西手中。",
				"cooldown": "15",
				"manacost": null,
				"values": [
					{
						"label": "范围",
						"value": "200"
					},
					{
						"label": "伤害",
						"value": "100"
					}
				]
			},
			{
				"id": "marci_grapple_dc",
				"name": "过肩摔",
				"desc": "玛西抓起一个友方或敌方目标，将其轻松地向她身后摔去，敌方目标将受到伤害并被减速。落地区域内所有敌方单位也会受到伤害并被减速。",
				"cooldown": "12 / 11 / 10 / 9",
				"manacost": "80",
				"values": [
					{
						"label": "范围",
						"value": "300"
					},
					{
						"label": "摔扔距离",
						"value": "250"
					},
					{
						"label": "减速持续时间",
						"value": "3"
					},
					{
						"label": "冲击伤害",
						"value": "100 / 200 / 300 / 400"
					},
					{
						"label": "移动速度降低",
						"value": "20% / 30% / 40% / 50%"
					}
				]
			},
			{
				"id": "marci_companion_run",
				"name": "回身踢",
				"desc": "玛西跃向友方目标单位，选好她要弹离的方向和距离。到达目标后玛西冲向最终的目的地，对落地点的敌人造成伤害和眩晕。\n\n回身踢设为多样施法（右键点击技能栏图标）后，玛西会把她的友军目标带向最终目的地。\n\n友军将获得25%移动速度加成，持续4秒。",
				"cooldown": "15 / 13 / 11 / 9",
				"manacost": "70 / 80 / 90 / 100",
				"values": [
					{
						"label": "施法 / 跳跃距离",
						"value": "450 / 550 / 650 / 750"
					},
					{
						"label": "撞击伤害",
						"value": "75 / 150 / 225 / 300"
					},
					{
						"label": "眩晕时间",
						"value": "0.8 / 1.1 / 1.4 / 1.7"
					}
				]
			},
			{
				"id": "marci_bodyguard_dc",
				"name": "护卫术",
				"desc": "被动使玛西获得吸血和攻击力加成。\n\n对友军施放时，使其获得她的75%被动吸血和攻击力加成。另外马上还会给她和她的搭档制造共用的全伤害护盾。在玛西攻击英雄时，造成伤害的30%会补充护盾。",
				"cooldown": "21 / 20 / 19 / 18",
				"manacost": "60",
				"values": [
					{
						"label": "持续时间",
						"value": "7"
					},
					{
						"label": "吸血",
						"value": "12% / 18% / 24% / 30%"
					},
					{
						"label": "攻击力加成",
						"value": "12% / 18% / 24% / 30%"
					},
					{
						"label": "共用护盾数值",
						"value": "120 / 180 / 240 / 300"
					}
				]
			},
			{
				"id": "marci_unleash",
				"name": "怒拳破",
				"desc": "玛西释放潜藏的力量，获得狂怒的猛攻效果，使自身可以发动快速的打击，并且降低打击目标的移动和攻击速度，持续2秒。每次狂怒连技的最后一击都会创造一个脉冲效果，对目标周围的敌人造成伤害。在狂怒连技的间隔，玛西无法攻击，持续1.5秒。\n\n玛西施放怒拳破时移动速度提升15%。",
				"cooldown": "60 / 50 / 40",
				"manacost": "100 / 125 / 150",
				"values": [
					{
						"label": "持续时间",
						"value": "12"
					},
					{
						"label": "单次连技出拳次数",
						"value": "5"
					},
					{
						"label": "攻击速度加成",
						"value": "700 / 925 / 1150"
					},
					{
						"label": "脉冲作用范围",
						"value": "800"
					},
					{
						"label": "脉冲伤害",
						"value": "50 / 100 / 150"
					},
					{
						"label": "移动速度减缓",
						"value": "30%"
					},
					{
						"label": "基础攻击速度降低",
						"value": "60 / 80 / 100"
					}
				]
			},
			{
				"id": "marci_grapple_throw_dc",
				"name": "扔出",
				"desc": "玛西将她举起的所有单位投掷到目标位置，对落地区域内的敌人造成过肩摔的撞击伤害并使其减速。",
				"cooldown": null,
				"manacost": null,
				"values": []
			}
		]
	},
	{
		"npc": "npc_dota_hero_arc_warden",
		"name": "天穹守望者",
		"attrName": "全才",
		"unlock": {
			"cost": 100,
			"requires": [
				"需先完成第二幕第二章（暗黑狂欢剧情）"
			]
		},
		"unlockGroup": "story",
		"abilities": [
			{
				"id": "arc_warden_summon_runes_dc",
				"name": "神符灌注",
				"desc": "从恢复、双倍伤害、奥术、极速和护盾中召唤2个神符。这些神符增益的持续时间有所减少。",
				"cooldown": "75",
				"manacost": null,
				"values": [
					{
						"label": "神符数量",
						"value": "2"
					},
					{
						"label": "神符增益持续时间",
						"value": "9"
					}
				]
			},
			{
				"id": "arc_warden_flux_dc",
				"name": "乱流",
				"desc": "将不稳定的涡流能量灌注到落单敌人体内，造成持续伤害并减缓其移动速度。目标附近的小兵会被持续击退。能以友军为目标进行治疗，并提升其移动速度，而不是伤害和减速。友军身上的移速加成为半额数值。",
				"cooldown": "12",
				"manacost": "75",
				"values": [
					{
						"label": "持续时间",
						"value": "6"
					},
					{
						"label": "每秒伤害/治疗",
						"value": "25 / 40 / 55 / 70"
					},
					{
						"label": "移动速度减缓",
						"value": "45% / 50% / 55% / 60%"
					},
					{
						"label": "最高击退距离",
						"value": "225"
					}
				]
			},
			{
				"id": "arc_warden_magnetic_field_dc",
				"name": "磁场",
				"desc": "天穹守望者制造一个充满磁能的圆形扭曲力场。磁场提供攻击速度加成，并且其中的友方单位可以闪避来自磁场外的攻击。",
				"cooldown": "18 / 17 / 16 / 15",
				"manacost": "60 / 70 / 80 / 90",
				"values": [
					{
						"label": "范围",
						"value": "300"
					},
					{
						"label": "持续时间",
						"value": "4 / 5 / 6 / 7"
					},
					{
						"label": "攻击速度加成",
						"value": "30 / 60 / 90 / 120"
					},
					{
						"label": "闪避加成",
						"value": "100%"
					}
				]
			},
			{
				"id": "arc_warden_spark_wraith_dc",
				"name": "闪光幽魂",
				"desc": "召唤一个缓慢实体化的闪光怨灵萦绕在目标区域，直到有敌人进入范围。一旦有敌方单位进入范围，怨灵将贴近敌人自我熔化，造成魔法伤害并使目标及其附近的敌人减速。",
				"cooldown": "3",
				"manacost": "50",
				"values": [
					{
						"label": "搜寻范围",
						"value": "375"
					},
					{
						"label": "持续时间",
						"value": "16"
					},
					{
						"label": "移动速度减缓",
						"value": "100%"
					},
					{
						"label": "启动延迟",
						"value": "1.5"
					},
					{
						"label": "额外伤害",
						"value": "100 / 170 / 240 / 310"
					},
					{
						"label": "幽魂速度",
						"value": "750"
					},
					{
						"label": "减速持续时间",
						"value": "0.7 / 0.8 / 0.9 / 1"
					},
					{
						"label": "幽魂总数",
						"value": "1"
					},
					{
						"label": "幽魂攻击作用范围",
						"value": "225"
					}
				]
			},
			{
				"id": "arc_warden_tempest_double_dc",
				"name": "风暴双雄",
				"desc": "天穹守望者将破碎的自我汇聚到一起，创造出自身的完美电子复制体。复制体可以使用天穹守望者的当前所有物品和基础技能，但是大部分消耗品以及死亡时会掉落的物品除外。复制体的物品和技能冷却时间会独立计算。复制体会逐渐失去自我意识，移动速度变慢，攻击准确度下降。",
				"cooldown": "55 / 50 / 45",
				"manacost": null,
				"values": [
					{
						"label": "持续时间",
						"value": "16 / 18 / 20"
					},
					{
						"label": "最高攻击落空几率",
						"value": "35%"
					},
					{
						"label": "最高自身减速",
						"value": "35%"
					}
				]
			}
		]
	},
	{
		"npc": "npc_dota_hero_dazzle",
		"name": "戴泽",
		"attrName": "全才",
		"unlock": {
			"cost": 100,
			"requires": [
				"需先完成第二幕第二章（暗黑狂欢剧情）"
			]
		},
		"unlockGroup": "story",
		"abilities": [
			{
				"id": "dazzle_innate_weave",
				"name": "编织",
				"desc": "戴泽的技能会对作用下的友军和敌人同时施加编织，提升友军的护甲并降低敌人的护甲。这个效果可以多次叠加。编织对无法控制的敌人拥有50%效果。",
				"cooldown": null,
				"manacost": null,
				"values": [
					{
						"label": "每次叠加改变护甲",
						"value": "1"
					},
					{
						"label": "持续时间",
						"value": "6.9"
					}
				]
			},
			{
				"id": "dazzle_poison_touch",
				"name": "剧毒之触",
				"desc": "施放一股锥形的毒素，可以打击多个敌方单位。造成持续伤害和减速。每当目标受到戴泽的攻击，负面效果的持续时间都会刷新，减速效果也会提升。",
				"cooldown": "16 / 14 / 12 / 10",
				"manacost": "125 / 130 / 135 / 140",
				"values": [
					{
						"label": "目标数",
						"value": "6 / 12 / 18 / 24"
					},
					{
						"label": "每秒伤害",
						"value": "16 / 28 / 40 / 52"
					},
					{
						"label": "减速",
						"value": "-13% / -16% / -19% / -22%"
					},
					{
						"label": "持续时间",
						"value": "3.5 / 5 / 6.5 / 8"
					},
					{
						"label": "每次攻击增加减速",
						"value": "-2.5% / -3% / -3.5% / -4%"
					}
				]
			},
			{
				"id": "dazzle_shallow_grave",
				"name": "薄葬",
				"desc": "友军身受薄葬的福佑，在其保护下不论受到多大的伤害都不会阵亡。对该友军的治疗效果在持续时间内也会根据其生命值得到增强。",
				"cooldown": "30 / 26 / 22 / 18",
				"manacost": "90 / 100 / 110 / 120",
				"values": [
					{
						"label": "持续时间",
						"value": "4 / 4.5 / 5 / 5.5"
					},
					{
						"label": "每缺失10%生命增强治疗",
						"value": "3% / 5% / 7% / 9%"
					}
				]
			},
			{
				"id": "dazzle_shadow_wave_dc",
				"name": "暗影波",
				"desc": "放出一道能量弧，可以瞬间跳跃至目标附近的队友，治疗的同时还将对附近的敌方单位造成伤害。施放暗影波时戴泽必定会享受到治疗效果。",
				"cooldown": "10 / 9 / 8 / 7",
				"manacost": "90",
				"values": [
					{
						"label": "能量弧跳跃范围",
						"value": "475"
					},
					{
						"label": "伤害作用范围",
						"value": "185"
					},
					{
						"label": "最大目标数",
						"value": "3 / 4 / 5 / 6"
					},
					{
						"label": "最大治疗目标数",
						"value": "4 / 5 / 6 / 7"
					},
					{
						"label": "伤害",
						"value": "100 / 125 / 150 / 175"
					}
				]
			},
			{
				"id": "dazzle_through_the_realm",
				"name": "穿越绝境",
				"desc": "仅在虚无投影期间生效。戴泽使他的身体穿过虚无之境，拉向他的灵魂。虚无投影在返回时结束。如果戴泽的身体被缠绕或束缚则无法施放。",
				"cooldown": null,
				"manacost": null,
				"values": []
			},
			{
				"id": "dazzle_nothl_projection_dc",
				"name": "虚无投影",
				"desc": "戴泽的灵魂离开身体，穿过虚无之境变成无敌的幽灵，可以施放技能、攻击和使用物品，他的身体还留在这个世界，和灵魂之间存在着可见的连接。在灵魂形态下，戴泽的基础技能都已强化：剧毒之触带有妖术效果；薄葬结束时会治疗；暗影波的冷却时间变短。效果可以提前结束，效果结束时戴泽的灵魂会返回身体。纪念品和强化会在戴泽的灵魂身上复制，而戴泽的身体为隐形状态，并且在灵魂离开期间受到的伤害减少20 / 40 / 60%。",
				"cooldown": "60 / 50 / 40",
				"manacost": "100 / 150 / 200",
				"values": [
					{
						"label": "最短持续时间",
						"value": "1"
					},
					{
						"label": "最大持续时间",
						"value": "12"
					},
					{
						"label": "妖术持续时间",
						"value": "1.4 / 1.6 / 1.8"
					},
					{
						"label": "薄葬治疗",
						"value": "225 / 300 / 375"
					},
					{
						"label": "暗影波冷却时间减少",
						"value": "30% / 40% / 50%"
					},
					{
						"label": "身体伤害降低",
						"value": "20% / 40% / 60%"
					}
				]
			},
			{
				"id": "dazzle_nothl_projection_end",
				"name": "结束投影",
				"desc": "结束戴泽在虚无之境的逗留，让他的灵魂回到他的身体。",
				"cooldown": null,
				"manacost": null,
				"values": []
			}
		]
	},
	{
		"npc": "npc_dota_hero_spirit_breaker",
		"name": "裂魂人",
		"attrName": "力量",
		"unlock": {
			"cost": 100,
			"requires": [
				"需先完成第二幕第二章（暗黑狂欢剧情）"
			]
		},
		"unlockGroup": "story",
		"abilities": [
			{
				"id": "spirit_breaker_charge_of_darkness_dc",
				"name": "暗影冲刺",
				"desc": "裂魂人盯紧一个敌方单位，开始无视一切物体的冲刺，起始为25%额外移速，1.5秒后达到最大速度，并且在1.5秒后获得减益免疫状态。途中经过的所有敌方单位和目标单位都将受到巨力重击。如果目标单位在到达前阵亡，裂魂人将他的目标改为原路径上最近的一个敌方单位。不无视减益免疫。非持续施法类物品可以在冲刺时使用，不会打断冲刺，除了闪烁匕首和超出距离的物品施法",
				"cooldown": "22 / 19 / 16 / 13",
				"manacost": "80 / 90 / 100 / 110",
				"values": [
					{
						"label": "冲刺移速加成",
						"value": "275 / 325 / 375 / 425"
					},
					{
						"label": "眩晕时间",
						"value": "1.3 / 1.6 / 1.9 / 2.2"
					}
				]
			},
			{
				"id": "spirit_breaker_bulldoze",
				"name": "威吓",
				"desc": "裂魂人获得移动速度和状态抗性加成，在敌人之间横冲直撞。可以在冲刺期间使用。",
				"cooldown": "22 / 20 / 18 / 16",
				"manacost": "30 / 40 / 50 / 60",
				"values": [
					{
						"label": "移动速度提升",
						"value": "8% / 12% / 16% / 20%"
					},
					{
						"label": "状态抗性",
						"value": "40% / 50% / 60% / 70%"
					},
					{
						"label": "持续时间",
						"value": "7"
					},
					{
						"label": "全伤害护盾",
						"value": "0"
					}
				]
			},
			{
				"id": "spirit_breaker_greater_bash_dc",
				"name": "巨力重击",
				"desc": "攻击时有一定概率眩晕并击退敌方单位。造成相当于移速一定百分比的伤害。不会眩晕或击退处于减益免疫状态的敌人，但对其造成的伤害提高50%。",
				"cooldown": "1.2",
				"manacost": null,
				"values": [
					{
						"label": "重击概率",
						"value": "17%"
					},
					{
						"label": "移动速度转为伤害",
						"value": "24% / 28% / 32% / 36%"
					},
					{
						"label": "眩晕时间",
						"value": "0.9 / 1.1 / 1.3 / 1.5"
					},
					{
						"label": "击退持续时间",
						"value": "0.5"
					},
					{
						"label": "击退距离",
						"value": "143 / 152 / 158 / 162"
					},
					{
						"label": "对减益免疫的额外伤害",
						"value": "50%"
					}
				]
			},
			{
				"id": "spirit_breaker_nether_strike_dc",
				"name": "幽冥一击",
				"desc": "裂魂人潜入幽冥领域，并在目标地点重新现身，打击400范围内的所有敌人。每个被打击的敌人都会被当前等级的巨力重击击中，并受到额外伤害。击退距离为正常的两倍。不无视减益免疫。",
				"cooldown": "40 / 30 / 20",
				"manacost": "125 / 150 / 175",
				"values": [
					{
						"label": "额外伤害",
						"value": "150 / 250 / 350"
					},
					{
						"label": "作用范围",
						"value": "400"
					}
				]
			}
		]
	},
	{
		"npc": "npc_dota_hero_ursa",
		"name": "熊战士",
		"attrName": "敏捷",
		"unlock": {
			"cost": 100,
			"requires": [
				"需先完成第二幕第二章（暗黑狂欢剧情）"
			]
		},
		"unlockGroup": "story",
		"abilities": [
			{
				"id": "ursa_earthshock",
				"name": "震撼大地",
				"desc": "熊战士向前跳跃250距离并猛击地面带来强烈的冲击，对附近范围内的所有敌方单位造成伤害并减速3.5秒。",
				"cooldown": "14 / 12 / 10 / 8",
				"manacost": "95",
				"values": [
					{
						"label": "作用范围",
						"value": "385"
					},
					{
						"label": "移动速度减缓",
						"value": "-16% / -24% / -32% / -40%"
					},
					{
						"label": "跳跃距离",
						"value": "250"
					}
				]
			},
			{
				"id": "ursa_overpower",
				"name": "超强力量",
				"desc": "乌尔萨在战斗中运用他的技艺，提升了接下来几次攻击的攻击速度，同时还获得了减速抗性。",
				"cooldown": "12 / 11 / 10 / 9",
				"manacost": "45 / 50 / 55 / 60",
				"values": [
					{
						"label": "攻击次数",
						"value": "3 / 4 / 5 / 6"
					},
					{
						"label": "攻击速度提升",
						"value": "400"
					},
					{
						"label": "减速抗性",
						"value": "25%"
					},
					{
						"label": "持续时间",
						"value": "20"
					}
				]
			},
			{
				"id": "ursa_fury_swipes_dc",
				"name": "怒意狂击",
				"desc": "熊战士的利爪深深地撕裂敌人的伤口，对同一敌人连续攻击将造成更多伤害。最多可叠加6 / 7 / 8 / 9次。如果同一个目标在8秒内不受攻击，将失去额外伤害效果。对首领的叠加层数持续14秒。",
				"cooldown": null,
				"manacost": null,
				"values": [
					{
						"label": "重置时间",
						"value": "8"
					},
					{
						"label": "重置时间（首领）",
						"value": "14"
					},
					{
						"label": "每次攻击伤害",
						"value": "12 / 20 / 28 / 36"
					},
					{
						"label": "最大叠加层数",
						"value": "6 / 7 / 8 / 9"
					}
				]
			},
			{
				"id": "ursa_enrage",
				"name": "激怒",
				"desc": "乌尔萨进入狂怒状态，承受的伤害降低并获得状态抗性。施放时将移除所受的负面效果。\n\n驱散类型：强驱散",
				"cooldown": "45 / 40 / 35",
				"manacost": "0",
				"values": [
					{
						"label": "承受伤害降低",
						"value": "30% / 40% / 50%"
					},
					{
						"label": "状态抗性",
						"value": "50%"
					},
					{
						"label": "持续时间",
						"value": "4 / 4.5 / 5"
					}
				]
			}
		]
	},
	{
		"npc": "npc_dota_hero_oracle",
		"name": "神谕者",
		"attrName": "智力",
		"unlock": {
			"cost": 100,
			"requires": [
				"需先完成第二幕第二章（暗黑狂欢剧情）"
			]
		},
		"unlockGroup": "story",
		"abilities": [
			{
				"id": "oracle_diviners_deck_dc",
				"name": "占卜师牌组",
				"desc": "神谕者每关随机抽取一张塔罗牌，获得相应的增益效果。神谕者知道接下来是哪张塔罗牌。死亡：10%技能增强愚者：10%金钱获取提升世界：25%智力值提升恋人：10%治疗增强高塔：200点全伤害护盾（5秒未受到伤害后会恢复）",
				"cooldown": null,
				"manacost": null,
				"values": [
					{
						"label": "已抽取卡牌",
						"value": "1"
					}
				]
			},
			{
				"id": "oracle_fortunes_end_dc",
				"name": "气运之末",
				"desc": "持续施法 - 将神谕者的力量汇聚为一股蕴含荡涤之力的能量，对敌方目标释放这股能量可以对其造成伤害，使其被缠绕，并且驱散其附近区域的魔法效果。如果目标是友军，将只造成驱散效果。缠绕时间随着持续施法时间逐渐提升。\n\n驱散类型：弱驱散",
				"cooldown": "9 / 8 / 7 / 6",
				"manacost": "80",
				"values": [
					{
						"label": "最大持续施法时间",
						"value": "2.5"
					},
					{
						"label": "伤害",
						"value": "100 / 160 / 220 / 280"
					},
					{
						"label": "最短缠绕时间",
						"value": "0.75"
					},
					{
						"label": "最长缠绕时间",
						"value": "2.75"
					},
					{
						"label": "范围",
						"value": "400"
					}
				]
			},
			{
				"id": "oracle_fates_edict_dc",
				"name": "命运敕令",
				"desc": "神谕者使一名友军沉醉，使其获得14 / 16 / 18 / 20%伤害减免。拥有2点能量点数。对涤罪之焰为100%伤害减免。",
				"cooldown": "0.1",
				"manacost": "70",
				"values": [
					{
						"label": "持续时间",
						"value": "3 / 3.5 / 4 / 4.5"
					},
					{
						"label": "攻击力/技能伤害降低",
						"value": "14% / 16% / 18% / 20%"
					}
				]
			},
			{
				"id": "oracle_purifying_flames_dc",
				"name": "涤罪之焰",
				"desc": "将目标身上一切不洁之物净化，对其造成大量魔法伤害，并使其在接下来的一段时间内逐渐恢复生命值。恢复的生命值总量将超过受到的伤害。可对友方和敌方单位施放。",
				"cooldown": "2.5",
				"manacost": "60 / 65 / 70 / 75",
				"values": [
					{
						"label": "伤害",
						"value": "90 / 180 / 270 / 360"
					},
					{
						"label": "每秒治疗量",
						"value": "15 / 25 / 35 / 45"
					},
					{
						"label": "治疗生命值总量",
						"value": "150 / 250 / 350 / 450"
					},
					{
						"label": "持续时间",
						"value": "10"
					}
				]
			},
			{
				"id": "oracle_rain_of_destiny_dc",
				"name": "天命之雨",
				"desc": "在目标范围内降下大雨。站在该区域的敌人受到每秒伤害，并且治疗增强被削弱。区域内友军被治疗，并且具有治疗增强效果。",
				"cooldown": "30",
				"manacost": "150",
				"values": [
					{
						"label": "范围",
						"value": "650"
					},
					{
						"label": "持续时间",
						"value": "7"
					},
					{
						"label": "每秒伤害/治疗",
						"value": "30"
					},
					{
						"label": "治疗增强",
						"value": "15%"
					}
				]
			},
			{
				"id": "oracle_false_promise_dc",
				"name": "虚妄之诺",
				"desc": "暂时篡改队友的命运，技能期间受到的任何治疗和伤害效果将在虚妄之诺结束后结算，其中治疗效果结算时效果更强。施放时将移除目标身上大部分的负面状态效果。\n\n驱散类型：强驱散",
				"cooldown": "80 / 70 / 60",
				"manacost": "125 / 175 / 225",
				"values": [
					{
						"label": "持续时间",
						"value": "7 / 8 / 9"
					},
					{
						"label": "结算治疗增强",
						"value": "100%"
					}
				]
			}
		]
	},
	{
		"npc": "npc_dota_hero_keeper_of_the_light",
		"name": "光之守卫",
		"attrName": "智力",
		"unlock": {
			"cost": 100,
			"requires": [
				"需先完成第二幕第二章（暗黑狂欢剧情）"
			]
		},
		"unlockGroup": "story",
		"abilities": [
			{
				"id": "keeper_of_the_light_bright_speed_dc",
				"name": "光明速度",
				"desc": "光之守卫每3点智力都会获得1移动速度。只要光之守卫移动300距离，他就会留下一道光，可以看到400范围，持续3秒。",
				"cooldown": null,
				"manacost": null,
				"values": [
					{
						"label": "移动速度加成",
						"value": "1"
					}
				]
			},
			{
				"id": "keeper_of_the_light_illuminate",
				"name": "冲击波",
				"desc": "持续施法 - 引导光的能量，持续施法的时间越长，威力越大。释放后，光波沿直线向前发出，造成伤害并获得沿途的视野。",
				"cooldown": "13",
				"manacost": "100 / 125 / 150 / 175",
				"values": [
					{
						"label": "最高伤害",
						"value": "185 / 290 / 395 / 500"
					},
					{
						"label": "最大积聚时间",
						"value": "3"
					},
					{
						"label": "宽度",
						"value": "400"
					},
					{
						"label": "距离",
						"value": "1550"
					}
				]
			},
			{
				"id": "keeper_of_the_light_blinding_light",
				"name": "致盲之光",
				"desc": "一道致盲之光在目标区域闪现，把区域内的单位击退到区域边缘，并造成致盲，使他们的部分攻击不能命中。最短击退距离是在0.6秒内击退175距离。",
				"cooldown": "24 / 21 / 18 / 15",
				"manacost": "120 / 130 / 140 / 150",
				"values": [
					{
						"label": "落空概率",
						"value": "45%"
					},
					{
						"label": "持续时间",
						"value": "4"
					},
					{
						"label": "作用范围",
						"value": "425 / 450 / 475 / 500"
					},
					{
						"label": "伤害",
						"value": "90 / 140 / 190 / 240"
					}
				]
			},
			{
				"id": "keeper_of_the_light_chakra_magic",
				"name": "查克拉魔法",
				"desc": "恢复目标单位的魔法值，并减少所有冷却中基础技能（非大招）的冷却时间。对自身使用时效果提升30%。",
				"cooldown": "24 / 20 / 16 / 12",
				"manacost": null,
				"values": [
					{
						"label": "魔法回复",
						"value": "125 / 200 / 275 / 350"
					},
					{
						"label": "冷却时间减少",
						"value": "2.5 / 3.5 / 4.5 / 5.5"
					}
				]
			},
			{
				"id": "keeper_of_the_light_radiant_bind_dc",
				"name": "炎阳之缚",
				"desc": "削弱区域内所有敌人的魔法抗性，并施加减速效果，每个目标移动的距离越长，减速效果越大。",
				"cooldown": "14",
				"manacost": "120",
				"values": [
					{
						"label": "持续时间",
						"value": "6"
					},
					{
						"label": "每移动100距离减速",
						"value": "10%"
					},
					{
						"label": "魔法抗性降低",
						"value": "12% / 16% / 20%"
					},
					{
						"label": "作用范围",
						"value": "300"
					}
				]
			},
			{
				"id": "keeper_of_the_light_spirit_form",
				"name": "灵魂形态",
				"desc": "伊扎洛暂时使身体发光，获得施法距离加成，提升光明速度的移速加成，并且冲击波将由一个单独的灵魂施法，可以治疗友军。",
				"cooldown": "60 / 50 / 40",
				"manacost": "75 / 125 / 175",
				"values": [
					{
						"label": "持续时间",
						"value": "30 / 35 / 40"
					},
					{
						"label": "光明速度额外移速",
						"value": "50%"
					},
					{
						"label": "施法距离加成",
						"value": "100 / 150 / 200"
					},
					{
						"label": "冲击波治疗",
						"value": "60%"
					}
				]
			}
		]
	},
	{
		"npc": "npc_dota_hero_windrunner",
		"name": "风行者",
		"attrName": "全才",
		"unlock": {
			"cost": 100,
			"requires": [
				"需先完成第二幕第二章（暗黑狂欢剧情）"
			]
		},
		"unlockGroup": "story",
		"abilities": [
			{
				"id": "windrunner_tailwind_dc",
				"name": "一路顺风",
				"desc": "施放技能会召唤一阵顺风，向风行者提供短时间的移动速度爆发。移动速度加成在顺风持续时间的半途开始逐渐衰减。\n\n被动提升风行者的移动速度上限。",
				"cooldown": null,
				"manacost": null,
				"values": [
					{
						"label": "每层叠加移动速度加成",
						"value": "35%"
					},
					{
						"label": "持续时间",
						"value": "2.5"
					},
					{
						"label": "最大移动速度",
						"value": "600"
					}
				]
			},
			{
				"id": "windrunner_shackleshot_dc",
				"name": "束缚击",
				"desc": "将目标束缚在正对其后的所有敌方单位或树上同时造成伤害。若目标后面没有其它敌方单位或树木，则眩晕时间减少至1.25秒。",
				"cooldown": "13 / 12 / 11 / 10",
				"manacost": "70 / 80 / 90 / 100",
				"values": [
					{
						"label": "束缚时间",
						"value": "1.75 / 2.25 / 2.75 / 3.25"
					},
					{
						"label": "伤害",
						"value": "75 / 125 / 175 / 225"
					}
				]
			},
			{
				"id": "windrunner_powershot_dc",
				"name": "强力击",
				"desc": "持续施法 - 风行者为她的弓蓄力，射出一支强力的箭矢，最长可蓄力1秒，其间可以打断蓄力，蓄力时间越长，箭矢伤害越高。这支箭会对穿过的所有敌方单位造成伤害和减速效果。强力击击中敌人后伤害不会降低。",
				"cooldown": "11 / 10 / 9 / 8",
				"manacost": "90 / 100 / 110 / 120",
				"values": [
					{
						"label": "额外伤害",
						"value": "170 / 270 / 370 / 470"
					},
					{
						"label": "移动速度减缓",
						"value": "22% / 28% / 34% / 40%"
					},
					{
						"label": "减速持续时间",
						"value": "3"
					},
					{
						"label": "弩箭宽度",
						"value": "125"
					},
					{
						"label": "作用范围",
						"value": "3000"
					}
				]
			},
			{
				"id": "windrunner_windrun_dc",
				"name": "风行",
				"desc": "提升移动速度，并闪避一切物理攻击。",
				"cooldown": "14 / 13 / 12 / 11",
				"manacost": "50",
				"values": [
					{
						"label": "移动速度加成",
						"value": "50%"
					},
					{
						"label": "闪避",
						"value": "100%"
					},
					{
						"label": "持续时间",
						"value": "3 / 4 / 5 / 6"
					}
				]
			},
			{
				"id": "windrunner_gale_force_dc",
				"name": "狂风之力",
				"desc": "以矢量为目标。召唤出一阵强风，将目标区域内所有敌人朝目标方向推去。",
				"cooldown": "25",
				"manacost": "125",
				"values": [
					{
						"label": "持续时间",
						"value": "3"
					},
					{
						"label": "狂风速度",
						"value": "240"
					},
					{
						"label": "范围",
						"value": "900"
					}
				]
			},
			{
				"id": "windrunner_focusfire_cancel_dc",
				"name": "集中火力取消",
				"desc": "提前结束旋风。",
				"cooldown": null,
				"manacost": null,
				"values": []
			},
			{
				"id": "windrunner_focusfire_dc",
				"name": "集中火力",
				"desc": "风行者受风的引领，攻击敌方单位或建筑的攻击速度增加350 / 425 / 500，但是攻击力和物品威力降低。",
				"cooldown": "60 / 50 / 40",
				"manacost": "75 / 100 / 125",
				"values": [
					{
						"label": "持续时间",
						"value": "16"
					},
					{
						"label": "攻击速度加成",
						"value": "350 / 425 / 500"
					},
					{
						"label": "攻击力/技能伤害降低",
						"value": "-25%"
					},
					{
						"label": "物品威力",
						"value": "75%"
					}
				]
			}
		]
	},
	{
		"npc": "npc_dota_hero_mars",
		"name": "玛尔斯",
		"attrName": "力量",
		"unlock": {
			"cost": 100,
			"requires": [
				"需先完成第二幕第二章（暗黑狂欢剧情）"
			]
		},
		"unlockGroup": "story",
		"abilities": [
			{
				"id": "mars_dauntless_dc",
				"name": "无畏",
				"desc": "玛尔斯附近900范围内每存在一个敌方单位，他就会获得1%生命恢复增强，敌方队长为7.5%，敌方首领为25%。",
				"cooldown": null,
				"manacost": null,
				"values": [
					{
						"label": "每个单位提供生命恢复",
						"value": "1%"
					},
					{
						"label": "每个队长提供生命恢复",
						"value": "7.5%"
					},
					{
						"label": "每个首领提供生命恢复",
						"value": "25%"
					}
				]
			},
			{
				"id": "mars_spear_dc",
				"name": "战神迅矛",
				"desc": "玛尔斯以致命的精准掷出他强大的战矛，对击中的每个敌方单位造成伤害。击中的每个敌人都将被战矛刺穿，最多为2个队长并被击退。若战矛击中树木、建筑或悬崖，目标将会被钉在上面，并受到眩晕。",
				"cooldown": "14 / 13 / 12 / 11",
				"manacost": "90 / 100 / 110 / 120",
				"values": [
					{
						"label": "伤害",
						"value": "100 / 175 / 250 / 325"
					},
					{
						"label": "长矛宽度",
						"value": "125"
					},
					{
						"label": "最多刺中队长数量",
						"value": "2"
					},
					{
						"label": "施法距离",
						"value": "900 / 1000 / 1100 / 1200"
					},
					{
						"label": "眩晕时间",
						"value": "1.3 / 1.6 / 1.9 / 2.2"
					}
				]
			},
			{
				"id": "mars_gods_rebuke_dc",
				"name": "神之谴戒",
				"desc": "玛尔斯举起他的战盾粉碎前方的敌人，将他们击退并且基于自身攻击力造成致命一击伤害。攻击队长和首领时攻击伤害提升。具有克敌机先效果。",
				"cooldown": "14 / 12 / 10 / 8",
				"manacost": "90",
				"values": [
					{
						"label": "致命一击伤害",
						"value": "160% / 200% / 240% / 280%"
					},
					{
						"label": "距离",
						"value": "500 / 525 / 550 / 575"
					},
					{
						"label": "击退减速",
						"value": "40%"
					},
					{
						"label": "击退减速持续时间",
						"value": "2.5"
					},
					{
						"label": "对队长和首领的额外伤害",
						"value": "50 / 100 / 150 / 200"
					}
				]
			},
			{
				"id": "mars_bulwark_dc",
				"name": "护身甲盾",
				"desc": "每当玛尔斯受到来自正面或侧面的攻击时，他就挥舞他那面巨大的战盾来格挡一定百分比的伤害。可以开启，开启后获得相位移动状态，但无法攻击，自身锁定为面朝的方向，并且获得额外护甲，移动速度降低，飞向队友的攻击弹道中70%将改变方向朝他飞去。",
				"cooldown": null,
				"manacost": null,
				"values": [
					{
						"label": "正面伤害降低",
						"value": "20% / 30% / 40% / 50%"
					},
					{
						"label": "侧面伤害降低",
						"value": "20% / 25% / 30% / 35%"
					},
					{
						"label": "主动改向范围",
						"value": "900"
					},
					{
						"label": "开启后移速损失",
						"value": "18%"
					},
					{
						"label": "护甲加成",
						"value": "1 / 2 / 3 / 4"
					}
				]
			},
			{
				"id": "mars_arena_of_blood_dc",
				"name": "热血竞技场",
				"desc": "经过短暂的列队时间，玛尔斯召唤出环绕着战士的竞技场，战士们将阻挡敌人的攻击和动向。竞技场内和接近边缘的敌人将被战矛攻击，受到伤害并被击退。竞技场内的友军获得80 / 120 / 160点/秒生命恢复。",
				"cooldown": "55 / 50 / 45",
				"manacost": "150 / 200 / 250",
				"values": [
					{
						"label": "持续时间",
						"value": "5.5"
					},
					{
						"label": "范围",
						"value": "550"
					},
					{
						"label": "战矛伤害",
						"value": "80 / 170 / 260"
					},
					{
						"label": "列队时间",
						"value": "0.1"
					},
					{
						"label": "击杀后攻击力",
						"value": "0%"
					},
					{
						"label": "击杀后生命/魔法",
						"value": "0%"
					},
					{
						"label": "友军生命恢复",
						"value": "80 / 120 / 160"
					}
				]
			}
		]
	},
	{
		"npc": "npc_dota_hero_dawnbreaker",
		"name": "破晓辰星",
		"attrName": "力量",
		"unlock": {
			"cost": 100,
			"requires": [
				"需先完成第二幕第二章（暗黑狂欢剧情）"
			]
		},
		"unlockGroup": "new",
		"abilities": [
			{
				"id": "dawnbreaker_break_of_dawn_dc",
				"name": "辰星破晓",
				"desc": "破晓辰星每失去3%最大生命值就会获得一层叠加效果，最高为20层。每层提供0.5%额外基础攻击力。3秒未受到伤害后，她每0.75秒会失去1层叠加效果。",
				"cooldown": null,
				"manacost": null,
				"values": [
					{
						"label": "每层攻击力",
						"value": "0.5%"
					},
					{
						"label": "每层损失生命值",
						"value": "3%"
					},
					{
						"label": "最大叠加层数",
						"value": "20"
					}
				]
			},
			{
				"id": "dawnbreaker_fire_wreath",
				"name": "星破天惊",
				"desc": "破晓辰星将她的战锤旋转3次，对敌人造成攻击伤害以及额外伤害。最后一次打击时，她将战锤击向地面，对她前方的敌人造成眩晕和伤害。",
				"cooldown": "17 / 15 / 13 / 11",
				"manacost": "90",
				"values": [
					{
						"label": "连击持续时间",
						"value": "1.1"
					},
					{
						"label": "挥击/撞击范围",
						"value": "300"
					},
					{
						"label": "挥击/撞击额外伤害",
						"value": "20 / 35 / 50 / 65"
					},
					{
						"label": "撞击眩晕时间",
						"value": "0.6 / 0.8 / 1 / 1.2"
					}
				]
			},
			{
				"id": "dawnbreaker_celestial_hammer",
				"name": "上界重锤",
				"desc": "破晓辰星向一个目标扔出她的武器，对沿途的敌人造成伤害。战锤会在目的地停留2秒，再飞回她的手中，期间留下一道炽烈之径，减缓敌人的移动速度。破晓辰星可以随时召回战锤，将自身朝战锤牵引，使二者在中点相遇。",
				"cooldown": "18 / 16 / 14 / 12",
				"manacost": "80 / 90 / 100 / 110",
				"values": [
					{
						"label": "战锤伤害",
						"value": "50 / 80 / 110 / 140"
					},
					{
						"label": "炽烈之径持续时间",
						"value": "2.5 / 3 / 3.5 / 4"
					},
					{
						"label": "炽烈之径作用范围",
						"value": "200"
					},
					{
						"label": "炽烈之径减速",
						"value": "24% / 28% / 32% / 36%"
					},
					{
						"label": "炽烈之径每秒烧灼",
						"value": "20 / 30 / 40 / 50"
					},
					{
						"label": "施法距离",
						"value": "700 / 900 / 1100 / 1300"
					}
				]
			},
			{
				"id": "dawnbreaker_luminosity_dc",
				"name": "熠熠生辉",
				"desc": "破晓辰星在数次攻击后提升了力量，她的下一次攻击会造成致命一击，并治疗她附近650范围内所有友方英雄，治疗量为攻击伤害的一定百分比。攻击小兵和野怪产生的治疗量有所减少。对友军的治疗量为50%。",
				"cooldown": null,
				"manacost": null,
				"values": [
					{
						"label": "所需攻击次数",
						"value": "3"
					},
					{
						"label": "治疗作用范围",
						"value": "650"
					},
					{
						"label": "来自队长的治疗",
						"value": "18% / 20% / 23% / 25%"
					},
					{
						"label": "来自单位的治疗",
						"value": "9% / 10% / 12% / 13%"
					},
					{
						"label": "致命一击伤害",
						"value": "125% / 150% / 175% / 200%"
					}
				]
			},
			{
				"id": "dawnbreaker_solar_guardian",
				"name": "天光现世",
				"desc": "持续施法 - 破晓辰星变为减益免疫状态，并且在地图上任意友方英雄350距离内的一个地点创造一个脉冲效果，并制造持续6秒的白天。每次脉冲都会对敌人造成伤害，并治疗友军。经过一段短暂时间后，她飞向目标地点，落地时造成额外伤害并眩晕敌人。开始持续施法后，破晓辰星无法中止此技能。",
				"cooldown": "60 / 50 / 40",
				"manacost": "125 / 175 / 225",
				"values": [
					{
						"label": "每次脉冲治疗",
						"value": "45 / 70 / 95"
					},
					{
						"label": "落地作用范围",
						"value": "500"
					},
					{
						"label": "每次脉冲伤害",
						"value": "30 / 50 / 70"
					},
					{
						"label": "落地伤害",
						"value": "130 / 160 / 190"
					},
					{
						"label": "落地眩晕时间",
						"value": "1.2 / 1.4 / 1.6"
					},
					{
						"label": "滞空时间",
						"value": "0.8"
					}
				]
			}
		]
	},
	{
		"npc": "npc_dota_hero_bex",
		"name": "贝格至友",
		"attrName": "智力",
		"unlock": null,
		"unlockGroup": "new",
		"abilities": [
			{
				"id": "bex_madness",
				"name": "疯狂之渊",
				"desc": "小贝和波格·舒格斯的攻击和技能会对敌方英雄施加疯狂值。达到100点疯狂值的英雄会开始发狂。发狂的英雄获得攻击距离、攻击速度和移动速度，并且自动攻击附近的友方英雄，附近没有友军时攻击自己。强制攻击造成35%伤害，加上额外魔法伤害，并同样施加疯狂值。无法被控制的敌人在发狂后受到100点魔法伤害的爆发",
				"cooldown": null,
				"manacost": null,
				"values": [
					{
						"label": "持续时间",
						"value": "2.5"
					},
					{
						"label": "小贝攻击疯狂值",
						"value": "5"
					},
					{
						"label": "发狂单位攻击疯狂值",
						"value": "10"
					},
					{
						"label": "攻击速度加成",
						"value": "150"
					},
					{
						"label": "攻击距离加成",
						"value": "150"
					},
					{
						"label": "最小攻击距离",
						"value": "600"
					},
					{
						"label": "额外魔法伤害",
						"value": "20"
					},
					{
						"label": "移动速度加成",
						"value": "35%"
					},
					{
						"label": "爆发伤害",
						"value": "100"
					}
				]
			},
			{
				"id": "bex_cosmic_horrors",
				"name": "寰宇魔物",
				"desc": "波格·舒格斯向目标区域吐出一团粘液。粘液会对每个受影响的敌人施加缠绕、造成伤害、施加疯狂、并生成一个不可控制的寰宇魔物。寰宇魔物的攻击造成魔法伤害并施加疯狂。它们拥有小贝50%的护甲和魔法抗性。",
				"cooldown": "16",
				"manacost": "90 / 110 / 130 / 150",
				"values": [
					{
						"label": "作用范围",
						"value": "275"
					},
					{
						"label": "冲击伤害",
						"value": "50 / 75 / 100 / 125"
					},
					{
						"label": "击中疯狂值",
						"value": "8"
					},
					{
						"label": "缠绕持续时间",
						"value": "1 / 1.5 / 2 / 2.5"
					},
					{
						"label": "魔物生命值",
						"value": "110 / 160 / 210 / 260"
					},
					{
						"label": "魔物伤害",
						"value": "18 / 24 / 30 / 36"
					},
					{
						"label": "魔物最低生命值",
						"value": "16 / 22 / 28 / 34"
					},
					{
						"label": "魔物最高生命值",
						"value": "20 / 26 / 32 / 38"
					},
					{
						"label": "魔物移动速度",
						"value": "350 / 360 / 370 / 380"
					},
					{
						"label": "魔物持续时间",
						"value": "14"
					}
				]
			},
			{
				"id": "bex_eldritch_grasp",
				"name": "邪异之握",
				"desc": "小贝在一个友方单位或建筑周围召唤出触须，抓住附近所有敌人。触须会使敌人显形并造成减速，同时持续造成伤害并施加疯狂值。移动超过650 / 700 / 750 / 800距离后可以挣脱触手。经过一定延迟后，触须会把抓住的单位拉向该友军，撞击时造成伤害并施加疯狂值。也能以敌人为目标，抓住附近的其他敌人。",
				"cooldown": "26 / 22 / 18 / 14",
				"manacost": "80 / 90 / 100 / 110",
				"values": [
					{
						"label": "拉拽延迟",
						"value": "3"
					},
					{
						"label": "作用范围",
						"value": "425 / 475 / 525 / 575"
					},
					{
						"label": "抓取范围",
						"value": "650 / 700 / 750 / 800"
					},
					{
						"label": "每秒伤害",
						"value": "10 / 15 / 20 / 25"
					},
					{
						"label": "每秒疯狂值",
						"value": "4"
					},
					{
						"label": "拉拽伤害",
						"value": "60 / 90 / 120 / 150"
					},
					{
						"label": "拉拽疯狂值",
						"value": "14"
					},
					{
						"label": "移动速度减缓",
						"value": "25% / 30% / 35% / 40%"
					},
					{
						"label": "挣脱距离",
						"value": "425"
					}
				]
			},
			{
				"id": "bex_shriek",
				"name": "舒格斯尖啸",
				"desc": "持续施法 - 波格·舒格斯向锥形区域尖啸，造成伤害并施加疯狂值。持续施法期间，小贝会被缴械，但可以缓慢转身。在神嚎之沌期间，该技能变为无目标技能，贝格至友会在自身周围区域内尖啸。",
				"cooldown": "21 / 18 / 15 / 12",
				"manacost": "100 / 110 / 120 / 130",
				"values": [
					{
						"label": "伤害次数",
						"value": "20"
					},
					{
						"label": "作用范围",
						"value": "300"
					},
					{
						"label": "每次伤害",
						"value": "10 / 20 / 30 / 40"
					},
					{
						"label": "每秒造成伤害",
						"value": "50 / 100 / 150 / 200"
					},
					{
						"label": "每秒疯狂值",
						"value": "20"
					},
					{
						"label": "神嚎之沌作用范围",
						"value": "550"
					},
					{
						"label": "持续施法时间",
						"value": "4"
					}
				]
			},
			{
				"id": "bex_tendril",
				"name": "彼端触须",
				"desc": "小贝召唤暗黑古神的力量，召唤一条无法控制的巨大触手。触手会沿直线猛击，造成伤害，施加疯狂值，并短暂减速敌人。",
				"cooldown": "60",
				"manacost": "250",
				"values": [
					{
						"label": "生命格数",
						"value": "15"
					},
					{
						"label": "伤害",
						"value": "350"
					},
					{
						"label": "攻击距离",
						"value": "800"
					},
					{
						"label": "疯狂值",
						"value": "15"
					},
					{
						"label": "减速持续时间",
						"value": "0.25"
					},
					{
						"label": "减速",
						"value": "-100%"
					},
					{
						"label": "持续时间",
						"value": "22"
					}
				]
			},
			{
				"id": "bex_howling_mass",
				"name": "神嚎之沌",
				"desc": "小贝和波格·舒格斯融合成一个滚动的魔物，获得全伤害护盾，移动无视地形，还有100%减速抗性。魔物会啃咬附近敌人，持续造成伤害并施加疯狂值。小贝的技能在神嚎之沌期间可以施放，并且神嚎之沌可以额外使用鲸吞技能，吞灭附近敌人。",
				"cooldown": "75 / 65 / 55",
				"manacost": "200 / 275 / 350",
				"values": [
					{
						"label": "持续时间",
						"value": "12 / 13 / 14"
					},
					{
						"label": "护盾",
						"value": "600 / 1200 / 1800"
					},
					{
						"label": "护盾临界值",
						"value": "275"
					},
					{
						"label": "每秒伤害",
						"value": "100 / 140 / 180"
					},
					{
						"label": "伤害范围",
						"value": "250"
					},
					{
						"label": "每秒疯狂值",
						"value": "18 / 20 / 22"
					}
				]
			},
			{
				"id": "bex_engorge",
				"name": "鲸吞",
				"desc": "贝格至友吞掉附近所有敌方单位。吞下的敌人处于被控制且无敌的状态。被消化一部分后，吞下的单位会朝着神嚎之沌移动的方向以锥形范围被吐出。吐出时造成伤害并施加疯狂值。",
				"cooldown": "35",
				"manacost": "100",
				"values": [
					{
						"label": "范围",
						"value": "350"
					},
					{
						"label": "持续时间",
						"value": "2"
					},
					{
						"label": "伤害",
						"value": "150 / 225 / 300"
					},
					{
						"label": "疯狂值",
						"value": "25"
					}
				]
			}
		]
	}
];

export const MILI_STAGES = {
	"rounds": [
		{
			"n": 1,
			"name": "关卡 1-1",
			"kind": "combat",
			"gold": 800,
			"shopMax": 1000,
			"reroll": 50,
			"after": [
				"商店"
			],
			"encounters": [
				{
					"lane": "clown",
					"name": "欢乐大棒槌",
					"sec": 70
				},
				{
					"lane": "frog",
					"name": "泡泡正在酝酿",
					"sec": 70
				},
				{
					"lane": "cosmic",
					"name": "来自大帐篷之外",
					"sec": 70
				}
			],
			"bosses": [],
			"chicken": 500
		},
		{
			"n": 2,
			"name": "关卡 1-2",
			"kind": "combat",
			"gold": 1100,
			"shopMax": 2000,
			"reroll": 50,
			"after": [
				"商店"
			],
			"encounters": [
				{
					"lane": "clown",
					"name": "吐槽大会",
					"sec": 75
				},
				{
					"lane": "frog",
					"name": "坐地呱呱",
					"sec": 75
				},
				{
					"lane": "cosmic",
					"name": "迷失的灵魂",
					"sec": 75
				}
			],
			"bosses": [],
			"chicken": 750
		},
		{
			"n": 3,
			"name": "关卡 1-3",
			"kind": "combat",
			"gold": 1500,
			"shopMax": 3000,
			"reroll": 50,
			"after": [
				"商店"
			],
			"encounters": [
				{
					"lane": "clown",
					"name": "集体歇斯底里",
					"sec": 80
				},
				{
					"lane": "frog",
					"name": "怪蛙乱神",
					"sec": 80
				},
				{
					"lane": "cosmic",
					"name": "拼命表演",
					"sec": 80
				},
				{
					"lane": "cosmic",
					"name": "宇宙花园",
					"sec": 80
				}
			],
			"bosses": [],
			"chicken": 1050
		},
		{
			"n": 4,
			"name": "第 1 关：终章",
			"kind": "boss",
			"gold": 2000,
			"shopMax": 3000,
			"reroll": 50,
			"after": [
				"炸毛怪"
			],
			"encounters": [
				{
					"lane": "cosmic",
					"name": "拯救你的灵魂",
					"sec": 120
				},
				{
					"lane": "frog",
					"name": "巨锚管理",
					"sec": 120
				},
				{
					"lane": "clown",
					"name": "恶魔附身",
					"sec": 120
				}
			],
			"bosses": [
				{
					"name": "机械弥赛亚",
					"lane": "cosmic"
				},
				{
					"name": "麦尔朗恩的造物",
					"lane": "frog"
				},
				{
					"name": "尖牙怪Mk2",
					"lane": "clown"
				}
			],
			"chicken": 1300
		},
		{
			"n": 5,
			"name": "杂耍表演 1",
			"kind": "sideshow",
			"gold": 0,
			"shopMax": 4000,
			"reroll": 125,
			"after": [
				"商店"
			],
			"encounters": [],
			"bosses": [],
			"chicken": null
		},
		{
			"n": 6,
			"name": "关卡 2-1",
			"kind": "combat",
			"gold": 2000,
			"shopMax": 6000,
			"reroll": 125,
			"after": [
				"商店"
			],
			"encounters": [
				{
					"lane": "clown",
					"name": "双重猴戏",
					"sec": 85
				},
				{
					"lane": "frog",
					"name": "惊吓突袭",
					"sec": 85
				},
				{
					"lane": "cosmic",
					"name": "疯狂倍增",
					"sec": 85
				}
			],
			"bosses": [],
			"chicken": 1850
		},
		{
			"n": 7,
			"name": "关卡 2-2",
			"kind": "combat",
			"gold": 2250,
			"shopMax": 10000,
			"reroll": 125,
			"after": [
				"商店"
			],
			"encounters": [
				{
					"lane": "clown",
					"name": "派对至死",
					"sec": 90
				},
				{
					"lane": "frog",
					"name": "蛛丝与毁灭",
					"sec": 90
				},
				{
					"lane": "cosmic",
					"name": "扑腾客栈",
					"sec": 90
				}
			],
			"bosses": [],
			"chicken": 2100
		},
		{
			"n": 8,
			"name": "关卡 2-3",
			"kind": "combat",
			"gold": 2500,
			"shopMax": 10000,
			"reroll": 125,
			"after": [
				"商店"
			],
			"encounters": [
				{
					"lane": "clown",
					"name": "人身弓击",
					"sec": 95
				},
				{
					"lane": "frog",
					"name": "黑蛙仪式",
					"sec": 95
				},
				{
					"lane": "cosmic",
					"name": "滚动骨头",
					"sec": 95
				}
			],
			"bosses": [],
			"chicken": 2400
		},
		{
			"n": 9,
			"name": "第 2 关：终章",
			"kind": "boss",
			"gold": 3000,
			"shopMax": 10000,
			"reroll": 125,
			"after": [
				"炸毛怪"
			],
			"encounters": [
				{
					"lane": "cosmic",
					"name": "与死亡共舞",
					"sec": 120
				},
				{
					"lane": "clown",
					"name": "发条砍刀",
					"sec": 120
				},
				{
					"lane": "frog",
					"name": "液态金属",
					"sec": 120
				}
			],
			"bosses": [
				{
					"name": "艾斯瑞安构造体",
					"lane": "cosmic"
				},
				{
					"name": "流浪复制品",
					"lane": "clown"
				},
				{
					"name": "元素模仿机",
					"lane": "frog"
				}
			],
			"chicken": 2650
		},
		{
			"n": 10,
			"name": "杂耍表演 2",
			"kind": "sideshow",
			"gold": 0,
			"shopMax": 10000,
			"reroll": 200,
			"after": [
				"商店"
			],
			"encounters": [],
			"bosses": [],
			"chicken": null
		},
		{
			"n": 11,
			"name": "关卡 3-1",
			"kind": "combat",
			"gold": 3000,
			"shopMax": 10000,
			"reroll": 200,
			"after": [
				"商店"
			],
			"encounters": [
				{
					"lane": "cosmic",
					"name": "墓中有人",
					"sec": 100
				},
				{
					"lane": "clown",
					"name": "傲慢与掠食",
					"sec": 100
				},
				{
					"lane": "frog",
					"name": "蛙池乱斗",
					"sec": 100
				}
			],
			"bosses": [],
			"chicken": 3200
		},
		{
			"n": 12,
			"name": "关卡 3-2",
			"kind": "combat",
			"gold": 3500,
			"shopMax": 10000,
			"reroll": 200,
			"after": [
				"商店"
			],
			"encounters": [
				{
					"lane": "clown",
					"name": "小丑暴乱",
					"sec": 105
				},
				{
					"lane": "cosmic",
					"name": "杀戮时刻",
					"sec": 105
				},
				{
					"lane": "frog",
					"name": "监牢蛙鸣",
					"sec": 105
				}
			],
			"bosses": [],
			"chicken": 3450
		},
		{
			"n": 13,
			"name": "关卡 3-3",
			"kind": "combat",
			"gold": 4000,
			"shopMax": 10000,
			"reroll": 200,
			"after": [
				"商店"
			],
			"encounters": [
				{
					"lane": null,
					"name": "奇境大屠杀",
					"sec": 120
				}
			],
			"bosses": [],
			"chicken": 3750
		},
		{
			"n": 14,
			"name": "盛大终场",
			"kind": "finale",
			"gold": 0,
			"shopMax": 10000,
			"reroll": 200,
			"after": [],
			"encounters": [
				{
					"lane": null,
					"name": "木偶王",
					"sec": 99999
				}
			],
			"bosses": [
				{
					"name": "木偶王科里奥克奇",
					"lane": ""
				}
			],
			"chicken": 4000
		},
		{
			"n": 15,
			"name": "安可",
			"kind": "encore",
			"gold": 0,
			"shopMax": null,
			"reroll": null,
			"after": [],
			"encounters": [
				{
					"lane": null,
					"name": "返场环节",
					"sec": 99999
				}
			],
			"bosses": [
				{
					"name": "寰宇科里奥克奇",
					"lane": ""
				}
			],
			"chicken": null
		}
	],
	"bosses": [
		{
			"key": "npc_dota_life_stealer_automaton",
			"name": "尖牙怪Mk2",
			"act": "第一幕",
			"lane": "小丑线",
			"title": "尖牙怪 Mk2",
			"hp": 8500,
			"armor": 4,
			"mr": 35,
			"ms": 275,
			"range": 1,
			"melee": true,
			"dmg": [
				0,
				0
			],
			"minAsc": null,
			"abilities": [
				{
					"name": "狂暴",
					"cd": null,
					"type": null,
					"note": "累计损失 30% 最大生命后进入 6 秒狂暴：移速 +300，挥爪更快更痛。",
					"scale": []
				},
				{
					"name": "挥爪",
					"cd": "2",
					"type": "物理",
					"note": "前方扇形挥爪（半径约 500）造成物理伤害并击退；狂暴时伤害显著提高且出手更频繁。",
					"scale": [
						"180",
						"200",
						"220",
						"240",
						"260"
					]
				},
				{
					"name": "感染",
					"cd": "18",
					"type": "魔法",
					"note": "生命低于 50% 时钻进一名英雄体内持续吸血，结束后在 450 范围内爆炸并短暂眩晕。",
					"scale": [
						"450",
						"525",
						"600",
						"675",
						"750"
					]
				},
				{
					"name": "寄生",
					"cd": null,
					"type": "魔法",
					"note": "生命低于 30% 时钻进附近小怪，4 秒后钻出造成 450 范围魔法爆炸。",
					"scale": [
						"490",
						"540",
						"590",
						"635",
						"685"
					]
				},
				{
					"name": "撕裂伤口",
					"cd": "10",
					"type": "魔法",
					"note": "跳向 300 距离外的英雄，落地造成 275 范围减速 50%，持续 4 秒。",
					"scale": []
				}
			]
		},
		{
			"key": "npc_dota_tidehunter_automaton",
			"name": "麦尔朗恩的造物",
			"act": "第一幕",
			"lane": "青蛙线",
			"title": "麦尔朗恩的造物",
			"hp": 15000,
			"armor": 4,
			"mr": 30,
			"ms": 300,
			"range": 225,
			"melee": true,
			"dmg": [
				275,
				325
			],
			"minAsc": null,
			"abilities": [
				{
					"name": "巨浪",
					"cd": "6",
					"type": "魔法",
					"note": "短暂抬手后对目标区域喷水，造成 250 范围魔法伤害，命中后减速 40% 并降低 6 点护甲。",
					"scale": [
						"410",
						"450",
						"490",
						"535",
						"575"
					]
				},
				{
					"name": "锚击",
					"cd": "5",
					"type": "物理",
					"note": "引导后砸地，造成物理伤害；被砸中的英雄数秒内造成的伤害降低 25%。",
					"scale": [
						"200",
						"210",
						"220",
						"230",
						"240"
					]
				},
				{
					"name": "重如铁锚",
					"cd": "12",
					"type": "魔法",
					"note": "对一名英雄扔锚，锚链限制其移动；攻击锚 3 下即可解除。",
					"scale": []
				},
				{
					"name": "毁灭",
					"cd": "15",
					"type": "魔法",
					"note": "引导后沿全场推出一道触手，命中造成魔法伤害并眩晕 1.6–2 秒。",
					"scale": [
						"400",
						"425",
						"450",
						"475",
						"500"
					]
				},
				{
					"name": "回游",
					"cd": "15",
					"type": "魔法",
					"note": "短暂抬手后直线冲撞，对路径上的英雄造成魔法伤害。",
					"scale": [
						"295",
						"325",
						"355",
						"385",
						"415"
					]
				}
			]
		},
		{
			"key": "npc_dota_pugna_automaton",
			"name": "机械弥赛亚",
			"act": "第一幕",
			"lane": "宇宙线",
			"title": "机械弥赛亚",
			"hp": 12500,
			"armor": 4,
			"mr": 30,
			"ms": 100,
			"range": 630,
			"melee": false,
			"dmg": [
				50,
				80
			],
			"minAsc": null,
			"abilities": [
				{
					"name": "幽冥守卫",
					"cd": "32",
					"type": null,
					"note": "召唤最多 2 个幽冥守卫，持续 60 秒，可攻击 4 下拆除；范围内英雄施法会触发闪电伤害。",
					"scale": [
						"88",
						"97",
						"106",
						"114",
						"123"
					]
				},
				{
					"name": "幽冥爆轰",
					"cd": "6",
					"type": "魔法",
					"note": "引导 2 秒，在 250 范围内连续爆炸 5 次，每次造成魔法伤害。",
					"scale": [
						"340",
						"375",
						"410",
						"440",
						"475"
					]
				},
				{
					"name": "衰老波",
					"cd": "22",
					"type": "魔法",
					"note": "抬手后向四周放出 3 圈弹幕，命中英雄后减速 45%，持续 3 秒。",
					"scale": [
						"245",
						"270",
						"295",
						"320",
						"345"
					]
				},
				{
					"name": "生命汲取",
					"cd": "40",
					"type": "魔法",
					"note": "锁定一名英雄持续吸血，伤害逐渐提高；对首领造成 2000 伤害可以打断。",
					"scale": []
				},
				{
					"name": "守卫换位",
					"cd": "16",
					"type": null,
					"note": "引导后与场上的幽冥守卫交换位置。",
					"scale": []
				}
			]
		},
		{
			"key": "npc_dota_sven_automaton",
			"name": "流浪复制品",
			"act": "第二幕",
			"lane": "小丑线",
			"title": "流浪复制品",
			"hp": 33000,
			"armor": 11,
			"mr": 30,
			"ms": 300,
			"range": 1,
			"melee": true,
			"dmg": [
				0,
				0
			],
			"minAsc": null,
			"abilities": [
				{
					"name": "风暴之拳",
					"cd": "9",
					"type": "魔法",
					"note": "对远处的英雄掷出风暴之锤，造成 275 范围魔法伤害并眩晕。",
					"scale": [
						"780",
						"860",
						"935",
						"1015",
						"1090"
					]
				},
				{
					"name": "巨力斩",
					"cd": "4",
					"type": "物理",
					"note": "前方大范围扇形斩击，造成物理伤害、击退并减速；神之力量期间伤害翻倍且频率更高。",
					"scale": [
						"975",
						"1075",
						"1170",
						"1270",
						"1365"
					]
				},
				{
					"name": "剑气",
					"cd": "6",
					"type": "魔法",
					"note": "向前挥出直线剑气，对路径上的英雄造成魔法伤害。",
					"scale": [
						"1225",
						"1350",
						"1470",
						"1595",
						"1715"
					]
				},
				{
					"name": "战吼",
					"cd": "25",
					"type": "魔法",
					"note": "在身前展开一圈可被击破的护盾。",
					"scale": []
				},
				{
					"name": "神之力量",
					"cd": "30",
					"type": null,
					"note": "开启后强化巨力斩并提高出手频率，开启瞬间自身会僵直 1 秒。",
					"scale": []
				}
			]
		},
		{
			"key": "npc_dota_morphling_automaton",
			"name": "元素模仿机",
			"act": "第二幕",
			"lane": "青蛙线",
			"title": "元素模仿机",
			"hp": 30000,
			"armor": 11,
			"mr": 30,
			"ms": 150,
			"range": 0,
			"melee": false,
			"dmg": [
				110,
				150
			],
			"minAsc": null,
			"abilities": [
				{
					"name": "属性变换",
					"cd": null,
					"type": null,
					"note": "在敏捷形态（更快、魔抗较低）与力量形态（更慢、更肉、魔抗更高）之间切换。",
					"scale": []
				},
				{
					"name": "变体打击",
					"cd": "1.8",
					"type": "魔法",
					"note": "在英雄脚下连续落下 2 次攻击，造成范围魔法伤害并眩晕 1–1.2 秒。",
					"scale": [
						"885",
						"975",
						"1060",
						"1150",
						"1240"
					]
				},
				{
					"name": "波浪形态",
					"cd": null,
					"type": "魔法",
					"note": "短暂抬手后化水冲撞，造成直线范围魔法伤害并减速 30%，持续 5 秒。",
					"scale": [
						"490",
						"540",
						"590",
						"635",
						"685"
					]
				}
			]
		},
		{
			"key": "npc_dota_lich_automaton",
			"name": "艾斯瑞安构造体",
			"act": "第二幕",
			"lane": "宇宙线",
			"title": "艾斯瑞安构造体",
			"hp": 35000,
			"armor": 11,
			"mr": 30,
			"ms": 0,
			"range": 600,
			"melee": false,
			"dmg": [
				275,
				325
			],
			"minAsc": null,
			"abilities": [
				{
					"name": "冰面漂移",
					"cd": "12",
					"type": null,
					"note": "本体不会行走，靠滑行转移到场地另一处。",
					"scale": []
				},
				{
					"name": "冰锥",
					"cd": "2",
					"type": "魔法",
					"note": "沿直线发射冰锥，造成魔法伤害并减速 1 秒。",
					"scale": [
						"850",
						"975",
						"1100",
						"1225",
						"1350"
					]
				},
				{
					"name": "冰锥炸弹",
					"cd": "8",
					"type": "魔法",
					"note": "在目标点造成范围魔法伤害，随后向四周射出 8 根冰锥。",
					"scale": [
						"850",
						"975",
						"1100",
						"1225",
						"1350"
					]
				},
				{
					"name": "连环霜冻",
					"cd": "18",
					"type": "魔法",
					"note": "引导后连续射出冰球，造成魔法伤害并减速；命中寒冰尖柱会弹向附近英雄。",
					"scale": [
						"950",
						"1100",
						"1250",
						"1400",
						"1550"
					]
				},
				{
					"name": "寒冰尖柱",
					"cd": "12",
					"type": null,
					"note": "最多立起 4 根尖柱，减速周围英雄；每根需要攻击 4 下拆除。",
					"scale": []
				},
				{
					"name": "冰霜魔盾",
					"cd": "30–12",
					"type": "魔法",
					"note": "为自身或小怪套上护盾，护盾周围持续造成魔法伤害。",
					"scale": [
						"175",
						"200",
						"225",
						"250",
						"275"
					]
				},
				{
					"name": "阴邪凝视",
					"cd": "24",
					"type": null,
					"note": "锁定一名英雄，数秒后将其拖向自己并吸取魔法。",
					"scale": []
				},
				{
					"name": "失温",
					"cd": null,
					"type": "纯粹",
					"note": "全场寒潮：击退英雄、冰冻 1.5 秒，随后大幅减速。",
					"scale": []
				}
			]
		},
		{
			"key": "npc_dota_boss_cogliacci",
			"name": "木偶王科里奥克奇",
			"act": "终场",
			"lane": "最终首领",
			"title": "木偶王科里奥克奇",
			"hp": 150000,
			"armor": 65,
			"mr": 35,
			"ms": 275,
			"range": 1,
			"melee": false,
			"dmg": [
				0,
				0
			],
			"minAsc": null,
			"abilities": [
				{
					"name": "驯兽鞭",
					"cd": "3.5",
					"type": "魔法",
					"note": "朝英雄连续甩出 3 鞭，造成魔法伤害并恐惧。",
					"scale": [
						"2100",
						"2300",
						"2500",
						"2700",
						"2900",
						"3100"
					]
				},
				{
					"name": "独轮车",
					"cd": "3",
					"type": "物理",
					"note": "骑独轮车冲向英雄，造成高额伤害与击飞，并留下减速气雾和飞刀。",
					"scale": [
						"1820",
						"2080",
						"2340",
						"2600",
						"2860",
						"3120"
					]
				},
				{
					"name": "飞刀",
					"cd": "10",
					"type": "魔法",
					"note": "以自身为中心甩出 4 波飞刀，每波 8 把，命中后附加持续流血。",
					"scale": [
						"1800",
						"2000",
						"2200",
						"2400",
						"2600",
						"2800"
					]
				},
				{
					"name": "弹球",
					"cd": "10",
					"type": "魔法",
					"note": "扔出会弹跳 3 次的弹球，落点造成范围伤害与短暂眩晕，滚动和火焰继续造成伤害。",
					"scale": [
						"1500",
						"1700",
						"1900",
						"2100",
						"2300",
						"2500"
					]
				},
				{
					"name": "奇观轮",
					"cd": "10",
					"type": "纯粹",
					"note": "引导放出多波转轮，造成纯粹伤害。",
					"scale": [
						"1500",
						"1600",
						"1700",
						"1800",
						"1900",
						"2000"
					]
				},
				{
					"name": "聚光灯",
					"cd": "10",
					"type": "魔法",
					"note": "场地变暗，光圈外持续掉血；聚光灯会移动，同时甩出 3 个钩子。",
					"scale": [
						"1800",
						"1950",
						"2100",
						"2250",
						"2400",
						"2550"
					]
				},
				{
					"name": "魔术箱",
					"cd": "10",
					"type": "魔法",
					"note": "扔出魔术箱追击或放出小丑；被撞会暂时失去一件物品，阵亡队友会被关进箱子，打破箱子才能救回。",
					"scale": []
				},
				{
					"name": "谢幕",
					"cd": null,
					"type": null,
					"note": "拥有 20–70% 状态抗性；N4 起打空生命后会进入第二形态「安可」。",
					"scale": []
				}
			]
		},
		{
			"key": "npc_dota_boss_cogliacci_cursed",
			"name": "寰宇科里奥克奇",
			"act": "终场",
			"lane": "安可 · N4 起",
			"title": "寰宇科里奥克奇",
			"hp": 150000,
			"armor": 65,
			"mr": 35,
			"ms": 275,
			"range": 1,
			"melee": false,
			"dmg": [
				0,
				0
			],
			"minAsc": 3,
			"abilities": [
				{
					"name": "驯兽鞭",
					"cd": "3.5",
					"type": "魔法",
					"note": "朝英雄连续甩出 3 鞭，造成魔法伤害并恐惧。",
					"scale": [
						"2100",
						"2300",
						"2500",
						"2700",
						"2900",
						"3100"
					]
				},
				{
					"name": "独轮车",
					"cd": "3",
					"type": "物理",
					"note": "骑独轮车冲向英雄，造成高额伤害与击飞，并留下减速气雾和飞刀。",
					"scale": [
						"1820",
						"2080",
						"2340",
						"2600",
						"2860",
						"3120"
					]
				},
				{
					"name": "飞刀",
					"cd": "10",
					"type": "魔法",
					"note": "以自身为中心甩出 4 波飞刀，每波 8 把，命中后附加持续流血。",
					"scale": [
						"1800",
						"2000",
						"2200",
						"2400",
						"2600",
						"2800"
					]
				},
				{
					"name": "弹球",
					"cd": "10",
					"type": "魔法",
					"note": "扔出会弹跳 3 次的弹球，落点造成范围伤害与短暂眩晕，滚动和火焰继续造成伤害。",
					"scale": [
						"1500",
						"1700",
						"1900",
						"2100",
						"2300",
						"2500"
					]
				},
				{
					"name": "奇观轮",
					"cd": "10",
					"type": "纯粹",
					"note": "引导放出多波转轮，造成纯粹伤害。",
					"scale": [
						"1500",
						"1600",
						"1700",
						"1800",
						"1900",
						"2000"
					]
				},
				{
					"name": "聚光灯",
					"cd": "10",
					"type": "魔法",
					"note": "场地变暗，光圈外持续掉血；聚光灯会移动，同时甩出 3 个钩子。",
					"scale": [
						"1800",
						"1950",
						"2100",
						"2250",
						"2400",
						"2550"
					]
				},
				{
					"name": "魔术箱",
					"cd": "10",
					"type": "魔法",
					"note": "扔出魔术箱追击或放出小丑；被撞会暂时失去一件物品，阵亡队友会被关进箱子，打破箱子才能救回。",
					"scale": []
				},
				{
					"name": "谢幕",
					"cd": null,
					"type": null,
					"note": "最终形态，拥有 20–70% 状态抗性，打空生命即通关；聚光灯外治疗、恢复和吸血额外降低 50%。",
					"scale": []
				}
			]
		},
		{
			"key": "npc_dota_boss_aghanim",
			"name": "巅峰法师阿哈利姆",
			"act": "隐藏关",
			"lane": "法师之巅 · N6",
			"title": "巅峰法师阿哈利姆",
			"hp": 150000,
			"armor": 65,
			"mr": 35,
			"ms": 450,
			"range": 1000,
			"melee": false,
			"dmg": [
				1500,
				1750
			],
			"minAsc": 5,
			"abilities": [
				{
					"name": "水晶炮",
					"cd": "0.5–0.1",
					"type": "物理",
					"note": "朝英雄投下水晶，造成范围物理伤害与击退，并降低命中目标 12 秒内的治疗和护甲。",
					"scale": [
						"1950",
						"2070",
						"2190",
						"2310",
						"2430",
						"2550"
					]
				},
				{
					"name": "长矛",
					"cd": null,
					"type": "魔法",
					"note": "沿直线掷出长矛，造成魔法伤害、眩晕并击退。",
					"scale": [
						"2400",
						"2560",
						"2720",
						"2880",
						"3040",
						"3200"
					]
				},
				{
					"name": "传送门",
					"cd": "5",
					"type": "魔法",
					"note": "引导开启多扇传送门持续放出傀儡；法杖重击造成大范围魔法伤害与长时间眩晕。",
					"scale": [
						"3700",
						"3940",
						"4180",
						"4420",
						"4660",
						"4900"
					]
				},
				{
					"name": "偷技能",
					"cd": "7.5",
					"type": "魔法",
					"note": "偷走英雄技能并化为场地上的法术碎片，拾回前无法使用该技能。",
					"scale": []
				},
				{
					"name": "碎片弹幕",
					"cd": "10",
					"type": "纯粹",
					"note": "引导 10 秒，释放多波螺旋碎片与旋转水晶，需要寻找缺口躲避。",
					"scale": [
						"2450",
						"2610",
						"2770",
						"2930",
						"3090",
						"3250"
					]
				},
				{
					"name": "法杖光束",
					"cd": "5",
					"type": "魔法",
					"note": "引导 6 秒放出扫场光束，路径留下持续灼烧。",
					"scale": []
				},
				{
					"name": "闪现",
					"cd": "3",
					"type": null,
					"note": "短暂抬手后瞬移到场地另一处。",
					"scale": []
				}
			]
		}
	],
	"monsters": [
		{
			"key": "npc_dota_giga_melee_clown",
			"name": "爆笑小丑",
			"hp": 33000,
			"armor": 12,
			"mr": 0,
			"ms": 300,
			"range": 1,
			"melee": false,
			"dmg": [
				3350,
				3800
			],
			"appears": [
				"小丑暴乱"
			]
		},
		{
			"key": "npc_dota_giga_melee_frog",
			"name": "牛蛙",
			"hp": 26500,
			"armor": 12,
			"mr": 0,
			"ms": 300,
			"range": 1,
			"melee": false,
			"dmg": [
				2750,
				3000
			],
			"appears": [
				"蛙池乱斗"
			]
		},
		{
			"key": "npc_dota_dark_carnival_faceless_void",
			"name": "太空时光",
			"hp": 18500,
			"armor": 8,
			"mr": 0,
			"ms": 300,
			"range": 165,
			"melee": true,
			"dmg": [
				925,
				1025
			],
			"appears": [
				"杀戮时刻"
			]
		},
		{
			"key": "npc_dota_dark_carnival_undying_clown",
			"name": "腐烂小丑",
			"hp": 18000,
			"armor": 4,
			"mr": 0,
			"ms": 200,
			"range": 165,
			"melee": true,
			"dmg": [
				475,
				500
			],
			"appears": [
				"墓中有人"
			]
		},
		{
			"key": "npc_dota_creature_primal_beast",
			"name": "压轴大毛兽",
			"hp": 15000,
			"armor": 8,
			"mr": 25,
			"ms": 330,
			"range": 175,
			"melee": true,
			"dmg": [
				400,
				425
			],
			"appears": [
				"傲慢与掠食"
			]
		},
		{
			"key": "npc_dota_dark_carnival_gaoler",
			"name": "狱卒",
			"hp": 13250,
			"armor": 12,
			"mr": 0,
			"ms": 225,
			"range": 250,
			"melee": false,
			"dmg": [
				2625,
				2875
			],
			"appears": [
				"监牢蛙鸣"
			]
		},
		{
			"key": "npc_dota_dark_carnival_undead_tusk",
			"name": "翻滚幽魂",
			"hp": 7871,
			"armor": 6,
			"mr": 0,
			"ms": 275,
			"range": 165,
			"melee": true,
			"dmg": [
				400,
				425
			],
			"appears": [
				"滚动骨头"
			]
		},
		{
			"key": "npc_dota_dark_carnival_frog_mystic",
			"name": "蛙灵术士",
			"hp": 5275,
			"armor": 0,
			"mr": 25,
			"ms": 200,
			"range": 10,
			"melee": false,
			"dmg": [
				350,
				425
			],
			"appears": [
				"监牢蛙鸣",
				"蛙池乱斗",
				"黑蛙仪式"
			]
		},
		{
			"key": "npc_dota_dark_carnival_undead_ogre_seal",
			"name": "腐烂怪",
			"hp": 5250,
			"armor": 6,
			"mr": 0,
			"ms": 285,
			"range": 180,
			"melee": true,
			"dmg": [
				525,
				550
			],
			"appears": [
				"扑腾客栈"
			]
		},
		{
			"key": "npc_dota_jester_archer",
			"name": "弓击人",
			"hp": 5000,
			"armor": 0,
			"mr": 0,
			"ms": 300,
			"range": 600,
			"melee": false,
			"dmg": [
				180,
				220
			],
			"appears": [
				"人身弓击"
			]
		},
		{
			"key": "npc_dota_dark_carnival_broodmother",
			"name": "织丝者",
			"hp": 3850,
			"armor": 0,
			"mr": 25,
			"ms": 330,
			"range": 175,
			"melee": true,
			"dmg": [
				425,
				475
			],
			"appears": [
				"蛛丝与毁灭"
			]
		},
		{
			"key": "npc_dota_ranged_clown_flamethrower",
			"name": "吐槽大师",
			"hp": 3400,
			"armor": 0,
			"mr": 25,
			"ms": 200,
			"range": 600,
			"melee": false,
			"dmg": [
				175,
				175
			],
			"appears": [
				"傲慢与掠食",
				"小丑暴乱"
			]
		},
		{
			"key": "npc_dota_dark_carnival_monkey_king",
			"name": "小丑猴",
			"hp": 2200,
			"armor": 0,
			"mr": 25,
			"ms": 250,
			"range": 250,
			"melee": true,
			"dmg": [
				125,
				140
			],
			"appears": [
				"双重猴戏"
			]
		},
		{
			"key": "npc_dota_dark_carnival_naga_siren",
			"name": "海妖",
			"hp": 2175,
			"armor": 0,
			"mr": 0,
			"ms": 175,
			"range": 150,
			"melee": true,
			"dmg": [
				350,
				355
			],
			"appears": [
				"监牢蛙鸣"
			]
		},
		{
			"key": "npc_dota_dark_carnival_submerge_frog",
			"name": "泥潜蛙",
			"hp": 2000,
			"armor": 0,
			"mr": 0,
			"ms": 230,
			"range": 165,
			"melee": true,
			"dmg": [
				110,
				130
			],
			"appears": [
				"惊吓突袭",
				"监牢蛙鸣",
				"蛙池乱斗"
			]
		},
		{
			"key": "npc_dota_pie_catapult",
			"name": "投挞机",
			"hp": 1800,
			"armor": 0,
			"mr": 50,
			"ms": 100,
			"range": 1500,
			"melee": false,
			"dmg": [
				850,
				850
			],
			"appears": [
				"派对至死"
			]
		},
		{
			"key": "npc_dota_dark_carnival_splitting_horror_large",
			"name": "臃肿的恐怖",
			"hp": 1500,
			"armor": 0,
			"mr": 0,
			"ms": 250,
			"range": 150,
			"melee": true,
			"dmg": [
				65,
				70
			],
			"appears": [
				"疯狂倍增"
			]
		},
		{
			"key": "npc_dota_giant_melee_clown",
			"name": "滑稽小丑",
			"hp": 1400,
			"armor": 0,
			"mr": 0,
			"ms": 220,
			"range": 1,
			"melee": false,
			"dmg": [
				375,
				425
			],
			"appears": [
				"小丑暴乱",
				"集体歇斯底里"
			]
		},
		{
			"key": "npc_dota_dark_carnival_frog_shaman",
			"name": "变形蝌蚪",
			"hp": 1350,
			"armor": 0,
			"mr": 0,
			"ms": 220,
			"range": 1,
			"melee": false,
			"dmg": [
				425,
				475
			],
			"appears": [
				"怪蛙乱神",
				"监牢蛙鸣",
				"蛙池乱斗"
			]
		},
		{
			"key": "npc_dota_dark_carnival_nyx_assassin",
			"name": "穿刺圣甲虫",
			"hp": 1350,
			"armor": 0,
			"mr": 0,
			"ms": 260,
			"range": 165,
			"melee": true,
			"dmg": [
				85,
				100
			],
			"appears": [
				"拼命表演"
			]
		},
		{
			"key": "npc_dota_dark_carnival_tendril_of_beyond",
			"name": "彼岸触须",
			"hp": 1100,
			"armor": 0,
			"mr": 0,
			"ms": 0,
			"range": 700,
			"melee": false,
			"dmg": [
				350,
				400
			],
			"appears": [
				"宇宙花园"
			]
		},
		{
			"key": "npc_dota_dark_carnival_whoopie_clown",
			"name": "气袋小丑",
			"hp": 1013,
			"armor": 0,
			"mr": 25,
			"ms": 200,
			"range": 600,
			"melee": false,
			"dmg": [
				550,
				575
			],
			"appears": [
				"双重猴戏",
				"小丑暴乱"
			]
		},
		{
			"key": "npc_dota_dark_carnival_death_prophet",
			"name": "灵魂幽灵",
			"hp": 700,
			"armor": 0,
			"mr": 0,
			"ms": 220,
			"range": 150,
			"melee": false,
			"dmg": [
				95,
				115
			],
			"appears": [
				"墓中有人",
				"迷失的灵魂"
			]
		},
		{
			"key": "npc_dota_dark_carnival_stun_frog",
			"name": "长鞭",
			"hp": 625,
			"armor": 0,
			"mr": 0,
			"ms": 260,
			"range": 150,
			"melee": true,
			"dmg": [
				65,
				70
			],
			"appears": [
				"坐地呱呱",
				"监牢蛙鸣",
				"蛙池乱斗"
			]
		},
		{
			"key": "npc_dota_dark_carnival_cosmic_jelly",
			"name": "团块投掷机",
			"hp": 500,
			"armor": 0,
			"mr": 0,
			"ms": 175,
			"range": 150,
			"melee": true,
			"dmg": [
				45,
				50
			],
			"appears": [
				"墓中有人",
				"宇宙花园",
				"杀戮时刻",
				"来自大帐篷之外",
				"疯狂倍增"
			]
		},
		{
			"key": "npc_dota_ranged_clown",
			"name": "众包工人",
			"hp": 300,
			"armor": 0,
			"mr": 25,
			"ms": 200,
			"range": 600,
			"melee": false,
			"dmg": [
				250,
				275
			],
			"appears": [
				"吐槽大会",
				"墓中有人",
				"小丑暴乱"
			]
		},
		{
			"key": "npc_dota_dark_carnival_splitting_horror_medium",
			"name": "膨胀的恐怖",
			"hp": 300,
			"armor": 0,
			"mr": 0,
			"ms": 200,
			"range": 140,
			"melee": true,
			"dmg": [
				35,
				40
			],
			"appears": [
				"疯狂倍增"
			]
		},
		{
			"key": "npc_dota_frog_melee_creep_medium",
			"name": "长须蛙",
			"hp": 250,
			"armor": 0,
			"mr": 0,
			"ms": 175,
			"range": 175,
			"melee": true,
			"dmg": [
				75,
				80
			],
			"appears": [
				"黑蛙仪式"
			]
		},
		{
			"key": "npc_dota_clown_melee_creep_medium",
			"name": "俏皮话大王",
			"hp": 165,
			"armor": 0,
			"mr": 0,
			"ms": 225,
			"range": 125,
			"melee": true,
			"dmg": [
				37,
				43
			],
			"appears": [
				"傲慢与掠食",
				"双重猴戏",
				"欢乐大棒槌",
				"派对至死"
			]
		},
		{
			"key": "npc_dota_dark_carnival_bubble_frog",
			"name": "两栖法师",
			"hp": 143,
			"armor": 0,
			"mr": 25,
			"ms": 175,
			"range": 600,
			"melee": false,
			"dmg": [
				34,
				34
			],
			"appears": [
				"惊吓突袭",
				"泡泡正在酝酿",
				"监牢蛙鸣",
				"蛙池乱斗",
				"蛛丝与毁灭"
			]
		},
		{
			"key": "npc_dota_dark_carnival_cosmic_horror",
			"name": "宇宙恐怖",
			"hp": 70,
			"armor": 0,
			"mr": 0,
			"ms": 200,
			"range": 100,
			"melee": true,
			"dmg": [
				30,
				30
			],
			"appears": [
				"与死亡共舞",
				"墓中有人",
				"宇宙花园",
				"扑腾客栈",
				"拯救你的灵魂",
				"拼命表演",
				"杀戮时刻",
				"来自大帐篷之外",
				"滚动骨头",
				"疯狂倍增",
				"迷失的灵魂"
			]
		},
		{
			"key": "npc_dota_frog_melee_creep",
			"name": "重装步兵",
			"hp": 55,
			"armor": 0,
			"mr": 0,
			"ms": 200,
			"range": 100,
			"melee": true,
			"dmg": [
				25,
				25
			],
			"appears": [
				"坐地呱呱",
				"巨锚管理",
				"怪蛙乱神",
				"惊吓突袭",
				"泡泡正在酝酿",
				"液态金属",
				"监牢蛙鸣",
				"蛙池乱斗",
				"蛛丝与毁灭",
				"黑蛙仪式"
			]
		},
		{
			"key": "npc_dota_clown_melee_creep",
			"name": "硬核段子手",
			"hp": 40,
			"armor": 0,
			"mr": 0,
			"ms": 200,
			"range": 100,
			"melee": true,
			"dmg": [
				20,
				20
			],
			"appears": [
				"人身弓击",
				"傲慢与掠食",
				"双重猴戏",
				"发条砍刀",
				"吐槽大会",
				"小丑暴乱",
				"恶魔附身",
				"欢乐大棒槌",
				"派对至死",
				"集体歇斯底里"
			]
		}
	],
	"npcs": [
		{
			"id": "scroll_dealer",
			"name": "波戈",
			"where": {
				"type": "rescue"
			},
			"line": "谢谢你救了我！这些东西里总有一件适合你：",
			"options": [
				{
					"name": "随机强化",
					"desc": "获得一个随机稀有度的随机强化。"
				},
				{
					"name": "强化升级工具",
					"desc": "获得一个可以将强化提升1级稀有度的工具。"
				},
				{
					"name": "2个强化净化工具",
					"desc": "净化强化上的邪异诅咒，N3 起才有这一项。"
				}
			]
		},
		{
			"id": "tubby",
			"name": "肥仔",
			"where": {
				"type": "rescue"
			},
			"line": "谢谢你救了我！这是一个超大的奖励：",
			"options": [
				{
					"name": "长大强化",
					"desc": "获得25%最大生命值但损失15移动速度"
				},
				{
					"name": "缩小强化",
					"desc": "获得65移动速度但损失10%最大生命值"
				},
				{
					"name": "拿走金钱",
					"desc": "获得250 金起（越往后给得越多）。"
				}
			]
		},
		{
			"id": "ogre_magi",
			"name": "福尔图娜",
			"where": {
				"type": "rescue"
			},
			"line": "谢谢你救了我！试试运气吗？",
			"options": [
				{
					"name": "搏一搏宝箱",
					"desc": "随机获得100到1000金钱。"
				},
				{
					"name": "稳妥选项",
					"desc": "获得300金钱。"
				}
			]
		},
		{
			"id": "tonko",
			"name": "憨包",
			"where": {
				"type": "rescue"
			},
			"line": "感谢你救了我！想要奖励吗？",
			"options": [
				{
					"name": "冷却时间减少强化",
					"desc": "获得9%冷却时间减少，但失去30作用范围"
				},
				{
					"name": "作用范围强化",
					"desc": "获得65作用范围，但失去8%冷却时间减少"
				},
				{
					"name": "拿走金钱",
					"desc": "获得250 金起（越往后给得越多）。"
				}
			]
		},
		{
			"id": "bashy",
			"name": "斯小达",
			"where": {
				"type": "rescue"
			},
			"line": "谢谢你救了我！这是一个超棒的奖励：",
			"options": [
				{
					"name": "玻璃大炮强化",
					"desc": "造成的伤害提升10%，但是受到的伤害增加10%"
				},
				{
					"name": "拿走金钱",
					"desc": "获得250 金起（越往后给得越多）。"
				}
			]
		},
		{
			"id": "splashy",
			"name": "斯小拉",
			"where": {
				"type": "rescue"
			},
			"line": "谢谢你救了我！这是一个丰厚的奖励：",
			"options": [
				{
					"name": "深潜强化",
					"desc": "随机获得30点某项属性，并失去20点的另一项属性"
				},
				{
					"name": "浅溅强化",
					"desc": "随机获得10点某项属性，并失去5点的另一项属性"
				},
				{
					"name": "拿走金钱",
					"desc": "获得250 金起（越往后给得越多）。"
				}
			]
		},
		{
			"id": "zappy",
			"name": "闪闪",
			"where": {
				"type": "rescue"
			},
			"line": "谢谢你救了我！这是一个闪亮的奖励：",
			"options": [
				{
					"name": "技能增强强化",
					"desc": "获得8%技能增强"
				},
				{
					"name": "魔法抗性强化",
					"desc": "获得15%魔法抗性"
				},
				{
					"name": "拿走金钱",
					"desc": "获得250 金起（越往后给得越多）。"
				}
			]
		},
		{
			"id": "doozy",
			"name": "超绝蛙",
			"where": {
				"type": "airlock",
				"rounds": [
					12,
					13
				],
				"chance": 100
			},
			"line": "舔到什么，就拿什么！",
			"options": [
				{
					"name": "+1 物品充能强化",
					"desc": "镶到物品上，让它的主动技能多一次充能。"
				},
				{
					"name": "强化增幅",
					"desc": "镶到物品上，让同一件物品上其他镶孔的强化更强（按稀有度 0 / 15 / 25 / 35%）。"
				}
			]
		},
		{
			"id": "scrappy",
			"name": "破烂王",
			"where": {
				"type": "airlock",
				"rounds": [
					9,
					10,
					11,
					12,
					13
				],
				"chance": 100
			},
			"line": "有东西要丢进废料堆吗？",
			"options": [
				{
					"name": "报废物品",
					"desc": "提取物品上所有的强化，但是该物品会在此过程中被摧毁。"
				}
			]
		},
		{
			"id": "egg_keeper",
			"name": "蛋叔",
			"where": {
				"type": "airlock",
				"rounds": [
					1,
					6
				],
				"chance": 50,
				"minAsc": 1
			},
			"line": "我有个任务要交给你",
			"options": [
				{
					"name": "拿走蛋",
					"desc": "带着蛋时受到的治疗 -25%，阵亡蛋就碎。打完下一个首领把蛋还回来，全队每人拿一笔钱。"
				},
				{
					"name": "交出蛋",
					"desc": "你做到了！队伍中的每个人都会获得一笔金钱。"
				},
				{
					"name": "翻倍或零蛋",
					"desc": "把蛋留到打败下一个首领之后再带回来。到时候你队伍里的所有人都会获得一笔金钱。如果蛋破了，你什么也得不到。"
				}
			]
		},
		{
			"id": "rubick",
			"name": "拉比克",
			"where": {
				"type": "airlock",
				"rounds": [
					1
				],
				"chance": 100,
				"minAsc": 5,
				"back": 12,
				"hid": 1
			},
			"line": "大魔导师",
			"options": [
				{
					"name": "阿哈利姆之书",
					"desc": "500 金：之后 3 关获得阿哈利姆神杖升级。"
				},
				{
					"name": "阿哈利姆卷轴",
					"desc": "250 金：之后 3 关获得阿哈利姆魔晶升级。"
				}
			]
		},
		{
			"id": "life_broker",
			"name": "阿斯摩蒂尔",
			"where": {
				"type": "airlock",
				"rounds": [
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9
				],
				"chance": 100,
				"pick": 1
			},
			"line": "浮士德跳蚤市场",
			"options": [
				{
					"name": "换金钱",
					"desc": "命的上限 -1，换一笔金钱。"
				},
				{
					"name": "诅咒特价强化",
					"desc": "命的上限 -1，换一个强化：商店价格 -10%，最大魔法值 -15%。"
				},
				{
					"name": "坚毅之件",
					"desc": "命的上限 -1，换一件坚毅之件：最大生命值不能超过 1800，魔抗 +40%、状态抗性 +30%、全属性 +10。"
				}
			]
		},
		{
			"id": "augment_tuner",
			"name": "老铁",
			"where": {
				"type": "airlock",
				"rounds": [
					8,
					9,
					10,
					11,
					12,
					13
				],
				"chance": 100,
				"pick": 1
			},
			"line": "强化构筑师",
			"options": [
				{
					"name": "调整强化",
					"desc": "把一件物品上的所有强化转化为影响一个随机技能或一件纪念品。稀有度保持不变。"
				}
			]
		},
		{
			"id": "ditto",
			"name": "复印哥",
			"where": {
				"type": "airlock",
				"rounds": [
					7,
					8,
					9,
					10,
					11,
					12,
					13
				],
				"chance": 100,
				"pick": 1
			},
			"line": "强化复制工具",
			"options": [
				{
					"name": "复制强化",
					"desc": "复制物品上的一个随机强化。"
				}
			]
		},
		{
			"id": "augment_smith",
			"name": "老滑头",
			"where": {
				"type": "airlock",
				"rounds": [
					5,
					6,
					7,
					8,
					9,
					10
				],
				"chance": 100,
				"back": 2,
				"pick": 1
			},
			"line": "走私贩",
			"options": [
				{
					"name": "填满强化镶孔",
					"desc": "把你的物品留给我。2关后我会回来，并且每个空的强化镶孔都会填满。"
				}
			]
		},
		{
			"id": "crumpy_souvenir",
			"name": "炸毛怪",
			"where": {
				"type": "boss",
				"rounds": [
					4,
					9
				]
			},
			"line": "选择你的奖励！",
			"options": [
				{
					"name": "随机获得一个纪念品",
					"desc": null
				},
				{
					"name": "传奇纪念品强化",
					"desc": "随机获得一件纪念品的传奇强化"
				},
				{
					"name": "稀有纪念品强化",
					"desc": "你的一件纪念品的一个随机稀有强化"
				},
				{
					"name": "交换纪念品",
					"desc": "把你的一件纪念品换成它拿出来的另一件。"
				}
			]
		}
	],
	"tools": [
		{
			"id": "item_dark_carnival_socket_tool_upgrade",
			"name": "强化升级工具",
			"icon": "items/dark_carnival_game_mode/dark_carnival_socket_tool_upgrade",
			"cost": 1500,
			"desc": "点击选择一个要升级的强化。",
			"lto": true
		},
		{
			"id": "item_dark_carnival_socket_tool_cleanse",
			"name": "强化净化工具",
			"icon": "items/dark_carnival_game_mode/dark_carnival_socket_tool_cleanse",
			"cost": 625,
			"desc": "点击选择一个要净化的邪异强化。普通增幅将失去其邪异之力，完全的邪异强化则会被摧毁。",
			"lto": true
		}
	],
	"asc": [
		"小丑",
		"王牌小丑",
		"宫廷小丑",
		"花衣小丑",
		"木偶王",
		"疯魔"
	],
	"ascRules": [
		"技能冷却时间在关卡结束后不再刷新，圣坛也不会将生命值恢复至满值。",
		"开始出现邪异强化和纪念品。",
		"科里奥克奇更加强大。首领在生命值低于50%时获得邪异词缀。",
		"邪异敌人的出现频率翻倍，而且拥有更强的词缀。",
		"每次胜利都会无休止地增加下一次的难度。"
	],
	"secret": {
		"minAsc": 5,
		"chance": 25
	}
} as const;

export const MILI_COGS = {
	"unlockHeroCost": 100,
	"levelCapBase": 20,
	"levelCapStep": 2,
	"totalPoints": 146,
	"nodeCount": 64,
	"routes": [
		{
			"key": "商店",
			"name": "商店",
			"totalCost": 18,
			"nodes": [
				{
					"id": "starting_gold_1",
					"title": "初始金钱",
					"desc": "每局开始时拥有25额外金钱。",
					"cost": 1,
					"value": 25
				},
				{
					"id": "shop_reroll_cost_1",
					"title": "刷新降价",
					"desc": "刷新商店的花费减少5%。",
					"cost": 1,
					"value": 5
				},
				{
					"id": "starting_gold_2",
					"title": "初始金钱",
					"desc": "每局开始时拥有25额外金钱。",
					"cost": 1,
					"value": 25
				},
				{
					"id": "lto_slot_1",
					"title": "额外限时优惠",
					"desc": "商店额外提供一个限时优惠。",
					"cost": 3,
					"value": 1
				},
				{
					"id": "free_reroll_2",
					"title": "免费刷新",
					"desc": "每局获得1次商店免费刷新。",
					"cost": 2,
					"value": 1
				},
				{
					"id": "starting_gold_3",
					"title": "初始金钱",
					"desc": "每局开始时拥有50额外金钱。",
					"cost": 2,
					"value": 50
				},
				{
					"id": "free_reroll_3",
					"title": "免费刷新",
					"desc": "每局获得1次商店免费刷新。",
					"cost": 2,
					"value": 1
				},
				{
					"id": "shop_slot_1",
					"title": "额外商店栏位",
					"desc": "商店额外提供一件物品。",
					"cost": 6,
					"value": 1
				}
			]
		},
		{
			"key": "资源",
			"name": "资源",
			"totalCost": 18,
			"nodes": [
				{
					"id": "health_per_level_1",
					"title": "活力",
					"desc": "+3 每级最大生命值。",
					"cost": 1,
					"value": 3
				},
				{
					"id": "mana_per_level_1",
					"title": "能量",
					"desc": "+3 每级最大魔法值。",
					"cost": 1,
					"value": 3
				},
				{
					"id": "potion_recovery_1",
					"title": "强效药剂",
					"desc": "药水效果提升5%。",
					"cost": 1,
					"value": 5
				},
				{
					"id": "starting_life_1",
					"title": "额外生命",
					"desc": "每次挑战开始时拥有1条额外生命。",
					"cost": 3,
					"value": 1
				},
				{
					"id": "potion_recovery_2",
					"title": "强效药剂",
					"desc": "药水效果提升10%。",
					"cost": 2,
					"value": 10
				},
				{
					"id": "mana_per_level_2",
					"title": "能量",
					"desc": "+6 每级最大魔法值。",
					"cost": 2,
					"value": 6
				},
				{
					"id": "health_per_level_2",
					"title": "活力",
					"desc": "+6 每级最大生命值。",
					"cost": 2,
					"value": 6
				},
				{
					"id": "max_life_1",
					"title": "额外最大生命数",
					"desc": "+1 生命数量，每次挑战开始时拥有1条额外生命。",
					"cost": 6,
					"value": 1
				}
			]
		},
		{
			"key": "强化",
			"name": "强化",
			"totalCost": 18,
			"nodes": [
				{
					"id": "primary_stat_1",
					"title": "属性",
					"desc": "+3 主属性，全才英雄则是所有属性各获得其三分之一。",
					"cost": 1,
					"value": 3
				},
				{
					"id": "primary_stat_2",
					"title": "属性",
					"desc": "+3 主属性，全才英雄则是所有属性各获得其三分之一。",
					"cost": 1,
					"value": 3
				},
				{
					"id": "all_stat_1",
					"title": "全属性",
					"desc": "+2 全属性。",
					"cost": 1,
					"value": 2
				},
				{
					"id": "starting_augment_1",
					"title": "初始强化",
					"desc": "每次开局时，你的英雄随机获得一个普通强化。",
					"cost": 3,
					"value": 1
				},
				{
					"id": "primary_stat_3",
					"title": "属性",
					"desc": "+3 主属性，全才英雄则是所有属性各获得其三分之一。",
					"cost": 2,
					"value": 3
				},
				{
					"id": "starting_augment_2",
					"title": "初始强化升级",
					"desc": "你的随机初始强化的稀有度提升一级。",
					"cost": 2,
					"value": 1
				},
				{
					"id": "all_stat_2",
					"title": "全属性",
					"desc": "+3 全属性。",
					"cost": 2,
					"value": 3
				},
				{
					"id": "starting_augment_3",
					"title": "初始强化升级",
					"desc": "你的随机初始强化的稀有度提升一级。",
					"cost": 6,
					"value": 1
				}
			]
		},
		{
			"key": "折扣",
			"name": "折扣",
			"totalCost": 18,
			"nodes": [
				{
					"id": "discount_amount_1",
					"title": "更大折扣",
					"desc": "商店中的折扣物品额外享受1%的折扣。",
					"cost": 1,
					"value": 1
				},
				{
					"id": "augment_cost_1",
					"title": "强化降价",
					"desc": "商店中的强化的花费金钱减少1%。",
					"cost": 1,
					"value": 1
				},
				{
					"id": "discount_amount_2",
					"title": "更大折扣",
					"desc": "商店中的折扣物品额外享受1%的折扣。",
					"cost": 1,
					"value": 1
				},
				{
					"id": "life_cost_1",
					"title": "生命降价",
					"desc": "生命的花费减少15%。",
					"cost": 3,
					"value": 15
				},
				{
					"id": "augment_cost_2",
					"title": "强化降价",
					"desc": "商店中的强化的花费金钱减少2%。",
					"cost": 2,
					"value": 2
				},
				{
					"id": "discount_amount_3",
					"title": "更大折扣",
					"desc": "商店中的折扣物品额外享受3%的折扣。",
					"cost": 2,
					"value": 3
				},
				{
					"id": "augment_cost_3",
					"title": "强化降价",
					"desc": "商店中的强化的花费金钱减少2%。",
					"cost": 2,
					"value": 2
				},
				{
					"id": "discount_item_1",
					"title": "更多折扣",
					"desc": "每次商店刷新时，有50%的几率额外使一件物品打折。",
					"cost": 6,
					"value": 50
				}
			]
		},
		{
			"key": "运气",
			"name": "运气",
			"totalCost": 18,
			"nodes": [
				{
					"id": "luck_1",
					"title": "护身符",
					"desc": "更多运气（运气 +4）。",
					"cost": 1,
					"value": 4
				},
				{
					"id": "luck_2",
					"title": "护身符",
					"desc": "更多运气（运气 +4）。",
					"cost": 1,
					"value": 4
				},
				{
					"id": "luck_3",
					"title": "护身符",
					"desc": "更多运气（运气 +4）。",
					"cost": 1,
					"value": 4
				},
				{
					"id": "legendary_augment_chance_1",
					"title": "传奇强化",
					"desc": "强化变为传奇的几率翻倍。",
					"cost": 3,
					"value": 1
				},
				{
					"id": "luck_4",
					"title": "护身符",
					"desc": "还要更多的运气（运气 +8）。",
					"cost": 2,
					"value": 8
				},
				{
					"id": "luck_5",
					"title": "护身符",
					"desc": "还要更多的运气（运气 +8）。",
					"cost": 2,
					"value": 8
				},
				{
					"id": "luck_6",
					"title": "护身符",
					"desc": "还要更多的运气（运气 +8）。",
					"cost": 2,
					"value": 8
				},
				{
					"id": "augment_frequency_1",
					"title": "额外强化",
					"desc": "商店额外刷新1个拥有强化的物品配件。",
					"cost": 6,
					"value": 1
				}
			]
		},
		{
			"key": "生存",
			"name": "生存",
			"totalCost": 18,
			"nodes": [
				{
					"id": "magic_resistance_1",
					"title": "魔法抗性",
					"desc": "+2% 魔法抗性。",
					"cost": 1,
					"value": 2
				},
				{
					"id": "movement_speed_1",
					"title": "迅捷",
					"desc": "+4 移动速度。",
					"cost": 1,
					"value": 4
				},
				{
					"id": "armor_1",
					"title": "战甲",
					"desc": "+2 护甲。",
					"cost": 1,
					"value": 2
				},
				{
					"id": "evasion_1",
					"title": "闪避",
					"desc": "+4% 闪避。",
					"cost": 3,
					"value": 4
				},
				{
					"id": "movement_speed_2",
					"title": "迅捷",
					"desc": "+4 移动速度。",
					"cost": 2,
					"value": 4
				},
				{
					"id": "magic_resistance_2",
					"title": "魔法抗性",
					"desc": "+4% 魔法抗性。",
					"cost": 2,
					"value": 4
				},
				{
					"id": "movement_speed_3",
					"title": "迅捷",
					"desc": "+4 移动速度。",
					"cost": 2,
					"value": 4
				},
				{
					"id": "movement_speed_pct_1",
					"title": "强力迅捷",
					"desc": "+5% 移动速度。",
					"cost": 6,
					"value": 5
				}
			]
		},
		{
			"key": "进攻",
			"name": "进攻",
			"totalCost": 18,
			"nodes": [
				{
					"id": "attack_damage_1",
					"title": "攻击伤害",
					"desc": "+4 攻击力。",
					"cost": 1,
					"value": 4
				},
				{
					"id": "attack_speed_1",
					"title": "攻击速度",
					"desc": "+5 攻击速度。",
					"cost": 1,
					"value": 5
				},
				{
					"id": "attack_damage_2",
					"title": "攻击伤害",
					"desc": "+3 攻击力。",
					"cost": 1,
					"value": 3
				},
				{
					"id": "attack_range_1",
					"title": "攻击距离",
					"desc": "+80 攻击距离。近战英雄获得一半。",
					"cost": 3,
					"value": 80
				},
				{
					"id": "attack_speed_2",
					"title": "攻击速度",
					"desc": "+10 攻击速度。",
					"cost": 2,
					"value": 10
				},
				{
					"id": "attack_damage_3",
					"title": "攻击伤害",
					"desc": "+8 攻击力。",
					"cost": 2,
					"value": 8
				},
				{
					"id": "attack_speed_pct_1",
					"title": "强力攻击速度",
					"desc": "+5% 攻击速度。",
					"cost": 2,
					"value": 5
				},
				{
					"id": "lifesteal_1",
					"title": "吸血",
					"desc": "+8% 吸血。",
					"cost": 6,
					"value": 8
				}
			]
		},
		{
			"key": "技能",
			"name": "技能",
			"totalCost": 20,
			"nodes": [
				{
					"id": "cast_range_1",
					"title": "施法距离",
					"desc": "+40 施法距离。",
					"cost": 1,
					"value": 40
				},
				{
					"id": "spell_amp_1",
					"title": "技能增强",
					"desc": "+2% 技能增强。",
					"cost": 1,
					"value": 2
				},
				{
					"id": "cast_range_2",
					"title": "施法距离",
					"desc": "+40 施法距离。",
					"cost": 1,
					"value": 40
				},
				{
					"id": "cooldown_1",
					"title": "冷却时间减少",
					"desc": "+5% 冷却时间减少。",
					"cost": 3,
					"value": 5
				},
				{
					"id": "spell_amp_2",
					"title": "技能增强",
					"desc": "+2% 技能增强。",
					"cost": 2,
					"value": 2
				},
				{
					"id": "aoe_bonus_1",
					"title": "作用范围",
					"desc": "+50 作用范围加成。",
					"cost": 4,
					"value": 50
				},
				{
					"id": "spell_amp_3",
					"title": "技能增强",
					"desc": "+2% 技能增强。",
					"cost": 2,
					"value": 2
				},
				{
					"id": "spell_lifesteal_1",
					"title": "技能吸血",
					"desc": "+8% 技能吸血。",
					"cost": 6,
					"value": 8
				}
			]
		}
	]
} as const;

export const MILI_TIPS: readonly MiliTip[] = [
	{
		"kind": "奇技",
		"highlight": "+30/秒",
		"title": "原力鞋当半件龙心用",
		"body": "原力鞋每秒回复 30 生命，接近秘术师铠甲的两倍；社区样本里伐木机带它通关率 94%，不带 83%。"
	},
	{
		"kind": "奇技",
		"highlight": "伤害再结算一次",
		"title": "卡尔血棘的二次爆发",
		"body": "血棘先沉默 5 秒，期间全队打出的伤害会在结束时再结算一次；爆发窗口要集中。"
	},
	{
		"kind": "奇技",
		"highlight": "2–4 倍首领伤害",
		"title": "法系打木偶王看两根杖",
		"body": "天裔之杖与巫毒法杖会自动攻击，对首领的伤害可放大 2–4 倍，适合持续输出窗口有限的法系。"
	},
	{
		"kind": "秘闻",
		"highlight": "全队 +200",
		"title": "杂耍表演多骑一圈",
		"body": "谁多骑一圈，四个人各多拿 200 金；倒着骑亏的是全队。"
	},
	{
		"kind": "奇技",
		"highlight": "最多 +3 级",
		"title": "这 7 个技能吃等级强化最赚",
		"body": "潮汐使者、暗杀、跳跃等技能升过满级后，每级冷却缩减收益明显；单个强化最多 +3 级。"
	},
	{
		"kind": "秘闻",
		"highlight": "全队到账",
		"title": "钱袋谁捡都一样",
		"body": "任意一人捡起钱袋，四个人都拿钱；商店门关掉前记得把没捡的捡完。"
	},
	{
		"kind": "奇技",
		"highlight": "射程 +750",
		"title": "弩炮配充能",
		"body": "弩炮镶上充能后，本来 4 秒一发的重箭可以连续发射，射程还多 750。"
	},
	{
		"kind": "秘闻",
		"highlight": "固定出招顺序",
		"title": "木偶王第二形态循环",
		"body": "木偶王扔完弹球后下一招是奇观轮；第二形态五招一循环，记顺序能提前留位移和保命。"
	},
	{
		"kind": "奇技",
		"highlight": "一键双放",
		"title": "天穹守望者本体分身同放技能",
		"body": "在设置里调整后框选两只，同一个快捷键按两下就能让本体和分身轮流施放。"
	},
	{
		"kind": "秘闻",
		"highlight": "只认第一幕",
		"title": "蛋叔任务别错过 1-1",
		"body": "翻倍或归零的蛋任务只看第一幕；2-1 之后遇到蛋叔拿不到同样效果。"
	},
	{
		"kind": "奇技",
		"highlight": "+500 攻速",
		"title": "回音战刃配充能",
		"body": "回音一击提供 +500 攻速；镶上充能后不用等冷却，近战可以持续打出回音。"
	},
	{
		"kind": "奇技",
		"highlight": "跳得比走得快",
		"title": "平衡表演跳绳子",
		"body": "直接走绳很慢；跳向旁边的绳子，每跳能前进约 140，接近两倍速度。"
	},
	{
		"kind": "秘闻",
		"highlight": "留 2507 金",
		"title": "想刷辉耀要会留钱",
		"body": "限时特惠会摆出价格不超过持有金 1.5 倍的大件；想刷辉耀，进店前至少留约 2507 金。"
	},
	{
		"kind": "奇技",
		"highlight": "减甲上百层",
		"title": "霹雳铁手叠减甲",
		"body": "每次命中减 0.5 护甲，5 秒内继续命中可以续层；打木偶王可叠到 107 层。"
	},
	{
		"kind": "奇技",
		"highlight": "一次挨打转多圈",
		"title": "斧王反击螺旋",
		"body": "反击螺旋堆到 6 级后，挨一下就能触发 7–8 个螺旋，清怪和打首领都很夸张。"
	},
	{
		"kind": "奇技",
		"highlight": "连锁清屏",
		"title": "剧毒术士三件套",
		"body": "辉耀、锁链和王之钳组合：死一只炸一片，站在地图中间就能全自动刷钱。"
	},
	{
		"kind": "奇技",
		"highlight": "12.2 秒冷却",
		"title": "风之杖一直吹队友",
		"body": "风之杖可以吹友军，谁也打不到他；冷却压到约 12 秒后可以接近无缝保护。"
	},
	{
		"kind": "秘闻",
		"highlight": "6000 金以上",
		"title": "给拉比克贵装备",
		"body": "给拉比克的装备越贵，回馈的强化越好；6000 金以上约有一半几率回远古强化。"
	},
	{
		"kind": "秘闻",
		"highlight": "隐藏首领前置",
		"title": "想见阿哈利姆先买书",
		"body": "1-1 打完后台站拉比克时买下 500 金的书，别急着用，最后交还给他。"
	},
	{
		"kind": "奇技",
		"highlight": "叠出 500 攻击",
		"title": "军团打阿哈利姆",
		"body": "阿哈利姆会召出大量小怪，每只都算队长；开大收掉可以快速叠攻击。"
	},
	{
		"kind": "秘闻",
		"highlight": "首领视野 3500",
		"title": "隐身躲不了首领",
		"body": "首领的视野很远，微光披风这类隐身不能用来规避首领；老老实实靠站位和位移。"
	},
	{
		"kind": "奇技",
		"highlight": "100% 暴击",
		"title": "刀刀暴击的大炮",
		"body": "孔位只留「物品基础属性」并升满，再让复印哥复制，可以把暴击率堆到很高。"
	},
	{
		"kind": "秘闻",
		"highlight": "0.8% 掉落",
		"title": "终场敲箱子找鸡",
		"body": "每个箱子有约 0.8% 几率蹦出价值 4000 金的鸡，20 秒内击杀；越往后掉的钱越多。"
	},
	{
		"kind": "奇技",
		"highlight": "基恩信标炮台",
		"title": "技能越快炮台越多",
		"body": "基恩信标每施放 3 个技能就落下 2 座炮台，持续输出可以占团队伤害的大头。"
	},
	{
		"kind": "奇技",
		"highlight": "伤害延后结算",
		"title": "船长朗姆酒保命",
		"body": "被船撞到的队友会吃双倍，但受到的伤害全部延后；堆到 50% 后全队很耐打。"
	},
	{
		"kind": "秘闻",
		"highlight": "越拿越容易出",
		"title": "同技能强化会互相加权",
		"body": "已经镶上一个技能强化后，后续再刷到同一技能强化的概率会提高，一个方向可以越走越深。"
	},
	{
		"kind": "秘闻",
		"highlight": "没买会降概率",
		"title": "买得起却不买，下次难刷",
		"body": "钱够却刷新跳过某件商品，它再次出现的概率会明显下降；钱不够时降得少一些。"
	},
	{
		"kind": "奇技",
		"highlight": "薄葬不断档",
		"title": "戴泽堆冷却",
		"body": "把薄葬升到 7 级并配合玲珑心、法术棱镜，冷却可压到持续时间以内，队友很难死。"
	},
	{
		"kind": "秘闻",
		"highlight": "限时特惠万能",
		"title": "池外古董也能合",
		"body": "英雄池里没有的古董，只要在限时特惠买到部件也能合成出来。"
	},
	{
		"kind": "秘闻",
		"highlight": "约 27 件",
		"title": "限时特惠不看英雄池",
		"body": "限时特惠会随机摆出约 27 件不按英雄池走的商品，辉耀只能在这里刷到。"
	}
];
