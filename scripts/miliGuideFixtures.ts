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

/**
 * 12 月 17 日热修把熊战士的「重置时间」并进了「最大叠加层数」强化。
 * 社区统计仍可能按旧 key 聚合；仅在正式 key 缺失时使用这条明确别名。
 */
export const MILI_HERO_AUGMENT_ALIASES: Readonly<Record<string, string>> = {
	ursa_fury_swipes_dc_bonus_reset_time: 'item_dark_carnival_affix_ursa_fury_swipes_dc_max_swipe_stack',
};
