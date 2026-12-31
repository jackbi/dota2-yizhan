/**
 * 迷乱奇境生成器与自检共用的原始 fixture 类型和明确别名。
 *
 * 预期排序与聚合断言仍留在自检中独立计算，避免测试直接复用生成器的结果。
 */
export interface RawBuild {
	id: string;
	diff: number;
	sec: number;
	items: string[];
}

export interface RawHeroStats {
	cn: string;
	n: number;
	wins: number;
	share: number;
	match_rate: number;
	clear: number;
	n5: number;
	items: Record<string, [number, number, number]>;
	souvenirs: Record<string, [number, number]>;
	augments: Record<string, [number, number]>;
	builds: RawBuild[];
}

export interface RawStats {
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
	heroes: Record<string, RawHeroStats>;
	global: {
		souvenirs: Record<string, [number, number, number]>;
		generic_augments: Record<string, [number, number, number]>;
	};
}

export interface RawUpgradeRow {
	label: string;
	tiers: string[];
}

export interface RawUpgrade {
	id: string;
	rows: RawUpgradeRow[];
}

export interface RawAntique {
	key: string;
	name: string;
	img: string;
	cost: number;
}

export interface RawSouvenir {
	key: string;
	name: string;
	img: string;
	cost: number;
	effect?: string;
	upgrades: RawUpgrade[];
}

export interface RawHeroAugment {
	id: string;
	abilityId: string;
	abilityName: string;
	rows: RawUpgradeRow[];
}

export interface RawGenericAugment {
	id: string;
	name: string;
	effect: string;
	rows: RawUpgradeRow[];
}

export interface RawTujian {
	meta: {
		source: string;
		built: string;
		gameVersion: string;
		counts: {
			antiques: number;
			souvenirs: number;
			heroAugments: number;
			genericAugments: number;
		};
	};
	antiques: RawAntique[];
	souvenirs: RawSouvenir[];
	heroPools: Record<
		string,
		{
			antiques: string[];
			souvenirs: string[];
			flexSouvenirs: string[];
		}
	>;
	heroAugments: Record<string, { id: string; name: string; augments: RawHeroAugment[] }>;
	genericAugments: RawGenericAugment[];
}

export interface RawHandbookValue {
	label: string;
	value: string;
}

export interface RawHandbookRecipe {
	cost: number;
	components: string[][];
}

export interface RawHandbookEquipment {
	key: string;
	name: string;
	nameEn: string;
	kind: 'antique' | 'shop' | 'component';
	cost: number;
	totalCost: number;
	slots: number;
	dc: boolean;
	npcReward: boolean;
	effect: string;
	values: RawHandbookValue[];
	notes: string[];
	recipe: RawHandbookRecipe | null;
	buildsInto: string[];
	heroes: string[];
}

export interface RawHandbookSouvenir {
	key: string;
	effect: string;
	flex: boolean;
	disabled: boolean;
}

export interface RawHandbookAbility {
	id: string;
	name: string;
	desc: string;
	cooldown: string | null;
	manacost: string | null;
	values: RawHandbookValue[];
}

export interface RawHandbookHero {
	npc: string;
	name: string;
	attrName: string;
	unlock: { cost: number; requires: string[] } | null;
	unlockGroup: 'initial' | 'cogs' | 'story' | 'new';
	abilities: RawHandbookAbility[];
}

export interface RawHandbookRound {
	n: number;
	name: string;
	kind: string;
	gold: number;
	shopMax: number | null;
	reroll: number | null;
	after: string[];
	encounters: Array<{ lane: string | null; name: string; sec: number | null }>;
	bosses: Array<{ name: string; lane: string }>;
	chicken: number | null;
}

export interface RawHandbookBossAbility {
	name: string;
	cd: string | null;
	type: string | null;
	note: string;
	scale: string[];
}

export interface RawHandbookBoss {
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
	abilities: RawHandbookBossAbility[];
}

export interface RawHandbookMonster {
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
}

export interface RawHandbookNpc {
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
}

export interface RawHandbookCogsNode {
	id: string;
	title: string;
	desc: string;
	cost: number;
	value: string | number | null;
}

export interface RawHandbookCogsRoute {
	key: string;
	name: string;
	totalCost: number;
	nodes: RawHandbookCogsNode[];
}

export interface RawHandbookTip {
	kind: '秘闻' | '奇技';
	highlight: string;
	title: string;
	body: string;
}

export interface RawHandbook {
	meta: {
		source: string;
		built: string;
		gameVersion: string;
		note: string;
	};
	equipment: RawHandbookEquipment[];
	souvenirs: RawHandbookSouvenir[];
	heroes: RawHandbookHero[];
	stages: {
		rounds: RawHandbookRound[];
		bosses: RawHandbookBoss[];
		monsters: RawHandbookMonster[];
		npcs: RawHandbookNpc[];
		tools: Array<{ id: string; name: string; cost: number; desc: string; lto?: boolean }>;
		asc: string[];
		ascRules: string[];
		secret: { minAsc: number; chance: number } | null;
	};
	cogs: {
		unlockHeroCost: number;
		levelCapBase: number;
		levelCapStep: number;
		totalPoints: number;
		nodeCount: number;
		routes: RawHandbookCogsRoute[];
	};
	tips: RawHandbookTip[];
}

/**
 * 12 月 17 日热修把熊战士的「重置时间」并进了「最大叠加层数」强化。
 * 社区统计仍可能按旧 key 聚合；仅在正式 key 缺失时使用这条明确别名。
 */
export const MILI_HERO_AUGMENT_ALIASES: Readonly<Record<string, string>> = {
	ursa_fury_swipes_dc_bonus_reset_time: 'item_dark_carnival_affix_ursa_fury_swipes_dc_max_swipe_stack',
};
