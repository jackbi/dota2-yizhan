import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { MILI_ITEM_CATALOG } from '../src/data/miliItemCatalog.ts';
import {
	MILI_ANTIQUES,
	MILI_GENERIC_AUGMENTS,
	MILI_GUIDE_META,
	MILI_HEROES,
	MILI_SOUVENIRS,
	MILI_TOP_SOUVENIRS,
} from '../src/data/miliGuideData.ts';
import { MILI_ROLE_GROUPS } from '../src/data/miliGuideRoles.ts';
import {
	MILI_STRENGTH_META,
	MILI_STRENGTH_NOTES,
	MILI_STRENGTH_TIERS,
} from '../src/data/miliGuideStrength.ts';

/**
 * 迷乱奇境攻略的结构化数据自检。
 *
 * 从两份原始快照重算每位英雄的核心装、最高难构筑、古董池、纪念品与强化选取率，
 * 防止缺图、错误排序、胜率混用或编辑梯队偷偷退化成通关率分桶。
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
	match_rate: number;
	clear: number;
	n5: number;
	items: Record<string, [number, number, number]>;
	souvenirs: Record<string, [number, number]>;
	augments: Record<string, [number, number]>;
	builds: RawBuild[];
}

interface RawStats {
	meta: {
		sampled: string;
		steam: { matches: number; players: number; win_players: number; match_wins: number; clear_rate: number };
		community: {
			builds: number;
			all_builds: number;
			min_difficulty: number;
			as_of: string;
			heroes: number;
		};
	};
	heroes: Record<string, RawHero>;
	global: {
		souvenirs: Record<string, [number, number, number]>;
		generic_augments: Record<string, [number, number, number]>;
	};
}

interface RawUpgradeRow {
	label: string;
	tiers: string[];
}

interface RawUpgrade {
	id: string;
	rows: RawUpgradeRow[];
}

interface RawAntique {
	key: string;
	name: string;
	img: string;
	cost: number;
}

interface RawSouvenir {
	key: string;
	name: string;
	img: string;
	cost: number;
	effect?: string;
	upgrades: RawUpgrade[];
}

interface RawHeroAugment {
	id: string;
	abilityId: string;
	abilityName: string;
	rows: RawUpgradeRow[];
}

interface RawGenericAugment {
	id: string;
	name: string;
	effect: string;
	rows: RawUpgradeRow[];
}

interface RawTujian {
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

type CatalogKey = keyof typeof MILI_ITEM_CATALOG;

const HERO_AUGMENT_ALIASES: Record<string, string> = {
	ursa_fury_swipes_dc_bonus_reset_time: 'item_dark_carnival_affix_ursa_fury_swipes_dc_max_swipe_stack',
};

const catalogKeys = Object.keys(MILI_ITEM_CATALOG) as CatalogKey[];
const catalog = MILI_ITEM_CATALOG;
const raw = JSON.parse(
	readFileSync(new URL('./fixtures/midway-meta-stats-2026-12-18.json', import.meta.url), 'utf8'),
) as RawStats;
const tujian = JSON.parse(
	readFileSync(new URL('./fixtures/midway-tujian-2026-12-17.json', import.meta.url), 'utf8'),
) as RawTujian;

let cases = 0;
const ok = (label: string): void => {
	cases += 1;
	console.log(`  ✓ ${label}`);
};

function catalogItem(rawKey: string): { key: string; name: string; img: string } {
	const key = rawKey.replace(/^item_/, '') as CatalogKey;
	const item = catalog[key];
	assert.ok(item, `装备目录缺少 ${rawKey}`);
	return { key, name: item.name, img: item.img };
}

function pngSize(path: string): { width: number; height: number } {
	const bytes = readFileSync(path);
	const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
	assert.ok(bytes.subarray(0, 8).equals(signature), `${path} 不是有效 PNG`);
	return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

function webpSize(path: string): { width: number; height: number } {
	const bytes = readFileSync(path);
	assert.ok(statSync(path).size > 500, `本地图标疑似损坏：${path}`);
	assert.equal(bytes.toString('ascii', 0, 4), 'RIFF', `${path} 不是有效 WebP 容器`);
	assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', `${path} 不是有效 WebP`);
	const chunk = bytes.toString('ascii', 12, 16);
	if (chunk === 'VP8X') {
		return { width: 1 + bytes.readUIntLE(24, 3), height: 1 + bytes.readUIntLE(27, 3) };
	}
	if (chunk === 'VP8L') {
		assert.equal(bytes[20], 0x2f, `${path} 缺少 VP8L 签名`);
		const bits = bytes.readUInt32LE(21);
		return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
	}
	assert.equal(chunk, 'VP8 ', `${path} 使用未知 WebP 编码 ${chunk}`);
	return {
		width: bytes.readUInt16LE(26) & 0x3fff,
		height: bytes.readUInt16LE(28) & 0x3fff,
	};
}

function assertLocalIcon(path: string): void {
	assert.ok(path.startsWith('/events/mili/'), `${path} 应托管在站内活动目录`);
	const file = fileURLToPath(new URL(`../public${path}`, import.meta.url));
	assert.ok(existsSync(file), `本地图标不存在：${path}`);
	const size = webpSize(file);
	assert.ok(size.width >= 48 && size.width <= 256, `${path} 宽度不合理：${size.width}`);
	assert.ok(size.height >= 40 && size.height <= 256, `${path} 高度不合理：${size.height}`);
}

function expectedAugmentId(rawKey: string): string {
	return HERO_AUGMENT_ALIASES[rawKey] ?? `item_dark_carnival_affix_${rawKey}`;
}

assert.equal(MILI_HEROES.length, 31, '应覆盖全部 31 位可用英雄');
assert.equal(MILI_GUIDE_META.sampled, raw.meta.sampled);
assert.equal(MILI_GUIDE_META.steamMatches, raw.meta.steam.matches);
assert.equal(MILI_GUIDE_META.steamPlayers, raw.meta.steam.players);
assert.equal(MILI_GUIDE_META.steamClearPlayers, raw.meta.steam.win_players);
assert.equal(MILI_GUIDE_META.steamMatchWins, raw.meta.steam.match_wins);
assert.equal(MILI_GUIDE_META.overallClearRate, raw.meta.steam.clear_rate);
assert.equal(MILI_GUIDE_META.communityBuilds, raw.meta.community.builds);
assert.equal(MILI_GUIDE_META.communityAllBuilds, raw.meta.community.all_builds);
assert.equal(MILI_GUIDE_META.communityMinDifficulty, raw.meta.community.min_difficulty);
assert.equal(MILI_GUIDE_META.communityAsOf, raw.meta.community.as_of);
assert.equal(MILI_GUIDE_META.siteHeroCount, raw.meta.community.heroes);
assert.equal(MILI_GUIDE_META.tujianBuilt, tujian.meta.built);
assert.equal(MILI_GUIDE_META.tujianGameVersion, tujian.meta.gameVersion);
assert.equal(MILI_GUIDE_META.antiqueCount, tujian.meta.counts.antiques);
assert.equal(MILI_GUIDE_META.souvenirCount, tujian.meta.counts.souvenirs);
assert.equal(MILI_GUIDE_META.heroAugmentCount, tujian.meta.counts.heroAugments);
assert.equal(MILI_GUIDE_META.genericAugmentCount, tujian.meta.counts.genericAugments);
assert.ok(!('steamWins' in MILI_GUIDE_META), '通关人次不能继续用含义模糊的 steamWins');
assert.equal(new Set(MILI_HEROES.map((hero) => hero.id)).size, 31, '英雄数字 id 不能重复');
assert.equal(new Set(MILI_HEROES.map((hero) => hero.npc)).size, 31, '英雄 npc 不能重复');
assert.deepEqual(
	MILI_HEROES.map((hero) => hero.rank),
	Array.from({ length: 31 }, (_, index) => index + 1),
	'全服表现排名必须连续且从 1 开始',
);

const expectedStats = Object.entries(raw.heroes).sort(
	([leftNpc, left], [rightNpc, right]) => right.clear - left.clear || leftNpc.localeCompare(rightNpc),
);
assert.equal(expectedStats.length, MILI_HEROES.length);
const heroDataByNpc = new Map(MILI_HEROES.map((hero) => [hero.npc, hero]));

for (const [npc, source] of expectedStats) {
	const hero = heroDataByNpc.get(npc);
	assert.ok(hero, `缺少英雄 ${npc}`);
	assert.equal(hero.name, source.cn);
	assert.equal(hero.clear, source.clear);
	assert.equal(hero.matchRate, source.match_rate);
	assert.equal(hero.slots, source.n, `${hero.name} 人次应取原始 n 字段`);
	assert.equal(hero.hardWinBuilds, source.n5, `${hero.name} 社区难 5+ 构筑数应取原始 n5 字段`);
	assert.ok(hero.img.startsWith('https://'), `${hero.name} 缺少官方英雄头像`);

	const expectedItems = Object.entries(source.items)
		.map(([rawKey, [carryRate, pickRate, sample]]) => ({
			key: rawKey.replace(/^item_/, ''),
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
		.slice(0, 5);
	assert.deepEqual(
		hero.items.map(({ key, carryRate, pickRate, sample }) => ({ key, carryRate, pickRate, sample })),
		expectedItems,
		`${hero.name} 的前五核心装顺序或数值与原始快照不一致`,
	);
	for (const item of hero.items) {
		const expected = catalogItem(`item_${item.key}`);
		assert.equal(item.name, expected.name, `${hero.name} 的 ${item.key} 中文名与目录不一致`);
		assert.equal(item.img, expected.img, `${hero.name} 的 ${item.key} 图片与目录不一致`);
	}

	const expectedBuild = [...source.builds].sort(
		(left, right) => right.diff - left.diff || right.sec - left.sec || left.id.localeCompare(right.id),
	)[0]!;
	assert.deepEqual(
		hero.build,
		{
			difficulty: expectedBuild.diff,
			seconds: expectedBuild.sec,
			items: expectedBuild.items.map(catalogItem),
		},
		`${hero.name} 应取最高难度构筑，并保持原始装备顺序`,
	);
}
ok('31 位英雄的全服表现、前五核心装与最高难构筑逐项匹配原始快照');

assert.equal(catalogKeys.length, 66, '当前快照与构筑共涉及 66 件装备');
assert.equal(catalogKeys.filter((key) => catalog[key].img.startsWith('/events/mili/items/')).length, 24);
assert.equal(catalogKeys.filter((key) => catalog[key].img.startsWith('https://')).length, 42);
for (const key of catalogKeys) {
	const item = catalog[key];
	assert.ok(item.name.trim(), `${key} 缺少中文名`);
	assert.ok(item.img.trim(), `${key} 缺少图片地址`);
	if (item.img.startsWith('/events/mili/items/')) {
		const file = fileURLToPath(new URL(`../public${item.img}`, import.meta.url));
		assert.ok(existsSync(file), `本地装备图标不存在：${item.img}`);
		assert.ok(statSync(file).size > 500, `本地装备图标疑似损坏：${item.img}`);
		if (file.endsWith('.png')) {
			const size = pngSize(file);
			assert.ok(size.width >= 64 && size.width <= 256, `${item.img} 宽度不合理：${size.width}`);
			assert.ok(size.height >= 40 && size.height <= 256, `${item.img} 高度不合理：${size.height}`);
		} else {
			const size = webpSize(file);
			assert.ok(size.width >= 48 && size.width <= 256, `${item.img} 宽度不合理：${size.width}`);
			assert.ok(size.height >= 40 && size.height <= 256, `${item.img} 高度不合理：${size.height}`);
		}
	} else {
		assert.match(item.img, /^https:\/\/www\.dota2\.com\.cn\/items\/png\//, `${item.name} 应走官方装备库`);
	}
}
ok('66 件核心装目录全部有名称与真实图片，24 张本地图标格式与尺寸有效');

assert.equal(MILI_ANTIQUES.length, 25, '应覆盖 25 件活动古董');
assert.equal(new Set(MILI_ANTIQUES.map((item) => item.key)).size, 25, '古董 key 不应重复');
const expectedAntiques = [...tujian.antiques].sort(
	(left, right) => right.cost - left.cost || left.name.localeCompare(right.name, 'zh-CN'),
);
assert.deepEqual(MILI_ANTIQUES, expectedAntiques, '古董总览应完整匹配图鉴并按价格降序');
for (const item of MILI_ANTIQUES) {
	assert.ok(item.key.startsWith('item_'), `${item.name} 的 key 形态异常`);
	assertLocalIcon(item.img);
}
ok('25 件古董的名称、价格与本地 WebP 图标逐项匹配图鉴');

assert.equal(MILI_SOUVENIRS.length, 186, '应覆盖全部 186 件纪念品');
assert.equal(new Set(MILI_SOUVENIRS.map((item) => item.key)).size, 186, '纪念品 key 不应重复');
const expectedSouvenirs = tujian.souvenirs
	.map((item) => {
		const stat = raw.global.souvenirs[item.key];
		return {
			key: item.key,
			name: item.name,
			img: item.img,
			cost: item.cost,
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
assert.deepEqual(MILI_SOUVENIRS, expectedSouvenirs, '纪念品目录、强化数值与全局选取率应匹配来源');
for (const item of MILI_SOUVENIRS) {
	assertLocalIcon(item.img);
	for (const upgrade of item.upgrades) {
		for (const row of upgrade.rows) {
			assert.ok(row.label.trim(), `${item.name} 存在空强化标签`);
			assert.equal(row.tiers.length, 4, `${item.name} 的「${row.label}」必须有四档`);
		}
	}
}
assert.equal(
	MILI_SOUVENIRS.filter((item) => item.globalPickRate !== null).length,
	Object.keys(raw.global.souvenirs).length,
	'纪念品全局高难样本数应与原始快照一致',
);
ok('186 件纪念品、四档强化与全局选取率逐项匹配图鉴和统计快照');

const expectedTopSouvenirs = MILI_SOUVENIRS.filter((item) => item.globalPickRate !== null)
	.slice(0, 12)
	.map((item) => ({
		key: item.key,
		pickRate: item.globalPickRate!,
		sample: item.globalSample!,
		total: item.globalTotal!,
	}));
assert.deepEqual(MILI_TOP_SOUVENIRS, expectedTopSouvenirs, '前 12 件热门纪念品应按选取率、样本量与名称稳定排序');
ok('难 5+ 前 12 件热门纪念品顺序与原始选取率一致');

const allPoolAntiqueKeys = new Set<string>();
for (const hero of MILI_HEROES) {
	const pool = tujian.heroPools[hero.npc];
	assert.ok(pool, `${hero.name} 缺少图鉴英雄池`);
	assert.deepEqual(hero.antiques, pool.antiques, `${hero.name} 的古董池与图鉴不一致`);
	assert.deepEqual(
		hero.souvenirPool,
		{ primary: pool.souvenirs, flex: pool.flexSouvenirs },
		`${hero.name} 的纪念品池与图鉴不一致`,
	);
	for (const key of pool.antiques) allPoolAntiqueKeys.add(key);
	assert.ok(hero.antiques.length >= 11 && hero.antiques.length <= 16, `${hero.name} 的古董数量不在 11–16 区间`);
	assert.ok(hero.souvenirPool.primary.length === 16, `${hero.name} 主纪念品池应为 16 件`);
	assert.ok(hero.souvenirPool.flex.length >= 15 && hero.souvenirPool.flex.length <= 19, `${hero.name} 扩展池数量异常`);

	const expectedSouvenirPicks = Object.entries(raw.heroes[hero.npc]!.souvenirs)
		.sort(
			(left, right) =>
				right[1][0] - left[1][0] || right[1][1] - left[1][1] || left[0].localeCompare(right[0]),
		)
		.map(([key, [pickRate, sample]]) => ({ key, pickRate, sample }));
	assert.deepEqual(hero.souvenirs, expectedSouvenirPicks, `${hero.name} 的纪念品选取率应与统计快照一致`);

	const expectedAugmentKeys = Object.entries(raw.heroes[hero.npc]!.augments)
		.sort(
			(left, right) =>
				right[1][0] - left[1][0] || right[1][1] - left[1][1] || left[0].localeCompare(right[0]),
		)
		.slice(0, 8);
	assert.equal(hero.augments.length, 8, `${hero.name} 应展示 8 个高频英雄强化`);
	for (let index = 0; index < expectedAugmentKeys.length; index += 1) {
		const [rawKey, [pickRate, sample]] = expectedAugmentKeys[index]!;
		const expectedId = expectedAugmentId(rawKey);
		const sourceAugment = tujian.heroAugments[hero.npc]!.augments.find((augment) => augment.id === expectedId);
		assert.ok(sourceAugment, `${hero.name} 的强化 ${rawKey} 缺少图鉴映射`);
		assert.deepEqual(
			hero.augments[index],
			{
				key: rawKey,
				id: expectedId,
				abilityName: sourceAugment.abilityName || '英雄强化',
				pickRate,
				sample,
				rows: sourceAugment.rows,
			},
			`${hero.name} 的第 ${index + 1} 个强化映射或排序不一致`,
		);
	}
}
assert.equal(allPoolAntiqueKeys.size, 25, '31 位英雄的古董池并集应覆盖全部 25 件古董');
for (const hero of MILI_HEROES) {
	for (const key of hero.souvenirPool.primary) {
		assert.ok(MILI_SOUVENIRS.some((item) => item.key === key), `${hero.name} 引用了不存在的纪念品 ${key}`);
	}
}
ok('31 位英雄的古董池、主/扩展纪念品池、选取率与强化映射逐项匹配来源');

const expectedGenericAugments = tujian.genericAugments
	.map((item) => {
		const rawKey = item.id.replace(/^item_dark_carnival_affix_/, '');
		const stat = raw.global.generic_augments[rawKey];
		assert.ok(stat, `通用强化 ${rawKey} 缺少统计`);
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
assert.deepEqual(MILI_GENERIC_AUGMENTS, expectedGenericAugments, '5 项通用物品强化应与图鉴及高难统计一致');
ok('5 项通用物品强化的名称、四档数值与选取率逐项匹配来源');

assert.deepEqual(
	MILI_STRENGTH_TIERS.map((tier) => tier.key),
	['夯', '强', '稳', '弱', '拉'],
	'强度梯队标签必须固定为从夯到拉',
);
assert.ok(MILI_STRENGTH_TIERS.every((tier) => tier.title.trim() && tier.description.trim()), '每档都需要标题与说明');
assert.ok(MILI_STRENGTH_META.updatedAt.match(/^\d{4}-\d{2}-\d{2}$/), '强度梯队必须有复核日期');
assert.match(MILI_STRENGTH_META.disclaimer, /不是官方榜/, '强度梯队必须声明不是官方榜');
assert.ok(MILI_STRENGTH_META.basis.length >= 3, '强度梯队需列明编辑依据');
const tieredHeroIds = MILI_STRENGTH_TIERS.flatMap((tier) => tier.heroIds);
assert.equal(tieredHeroIds.length, 31, '强度梯队必须完整覆盖 31 位英雄');
assert.equal(new Set(tieredHeroIds).size, 31, '强度梯队不能重复英雄');
assert.deepEqual(
	[...tieredHeroIds].sort((left, right) => left - right),
	MILI_HEROES.map((hero) => hero.id).sort((left, right) => left - right),
	'强度梯队英雄集合必须与全服英雄集合完全一致',
);
for (const tier of MILI_STRENGTH_TIERS) assert.ok(tier.heroIds.length > 0, `${tier.key} 档不能为空`);
for (const hero of MILI_HEROES) {
	const note = MILI_STRENGTH_NOTES[hero.id];
	assert.ok(note && note.trim().length >= 8, `${hero.name} 缺少强度判断说明`);
}
const apexHeroes = MILI_STRENGTH_TIERS[0]!.heroIds.map((id) => MILI_HEROES.find((hero) => hero.id === id)!);
const strongHeroes = MILI_STRENGTH_TIERS[1]!.heroIds.map((id) => MILI_HEROES.find((hero) => hero.id === id)!);
assert.ok(
	Math.min(...apexHeroes.map((hero) => hero.clear)) < Math.max(...strongHeroes.map((hero) => hero.clear)),
	'编辑强度梯队不能退化成通关率从高到低分桶',
);
assert.equal(
	MILI_STRENGTH_TIERS.find((tier) => tier.heroIds.includes(128))?.key,
	'夯',
	'电炎绝手应保留人工高难判断，而不是按 36.1% 通关率落入低档',
);
ok('五档编辑梯队覆盖 31 位英雄，且有独立说明、日期与“非通关率分桶”回归断言');

const heroIds = new Set(MILI_HEROES.map((hero) => hero.id));
for (const role of MILI_ROLE_GROUPS) {
	assert.ok(role.name.trim() && role.short.trim() && role.core.trim());
	assert.equal(new Set(role.heroIds).size, role.heroIds.length, `${role.name} 内英雄 id 不应重复`);
	for (const id of role.heroIds) {
		assert.ok(heroIds.has(id), `${role.name} 引用了不存在的英雄 id ${id}`);
	}
}
ok('四组阵容分工全部按稳定英雄 id 解析，没有静默缺失');

{
	const guide = readFileSync(new URL('../src/components/events/MiliGuide.astro', import.meta.url), 'utf8');
	const data = readFileSync(new URL('../src/data/miliGuideData.ts', import.meta.url), 'utf8');
	const strength = readFileSync(new URL('../src/data/miliGuideStrength.ts', import.meta.url), 'utf8');
	const tile = readFileSync(new URL('../src/components/events/MiliItemTile.astro', import.meta.url), 'utf8');
	const souvenirCard = readFileSync(
		new URL('../src/components/events/MiliSouvenirCard.astro', import.meta.url),
		'utf8',
	);
	const browser = readFileSync(new URL('../src/scripts/miliSouvenirBrowser.ts', import.meta.url), 'utf8');

	assert.match(guide, /MILI_STRENGTH_TIERS/, '页面必须消费独立编辑梯队');
	assert.match(guide, /MILI_STRENGTH_NOTES/, '页面必须输出每位英雄的强度说明');
	assert.match(guide, /MILI_ANTIQUES/, '页面必须输出 25 件古董总览');
	assert.match(guide, /MILI_SOUVENIRS/, '页面必须输出完整纪念品图鉴');
	assert.match(guide, /MILI_TOP_SOUVENIRS/, '页面必须输出高难热门纪念品');
	assert.match(guide, /MILI_GENERIC_AUGMENTS/, '页面必须输出通用物品强化');
	assert.doesNotMatch(guide, /miliTierOf|MILI_TIERS/, '页面不能再按通关率阈值切强度梯队');
	assert.doesNotMatch(browser, /miliTierOf|MILI_TIERS/, '交互脚本不能再按通关率阈值切强度梯队');
	assert.match(guide, /本站编辑判断/, '页面需在首屏说明强度梯队来自编辑判断');
	assert.match(guide, /不是官方榜/, '梯队区必须声明不是官方榜');
	assert.match(guide, /不是用通关率阈值算出来/, '梯队区必须说明不代表通关率公式');
	assert.match(guide, /选取率[\s\S]{0,80}不是.*胜率|不是它的胜率/, '纪念品选取率必须与胜率区分');
	assert.match(guide, /古董池子/, '页面需包含古董池区');
	assert.match(guide, /纪念品与强化/, '页面需包含纪念品强化区');
	assert.match(guide, /data-mili-hero-button/, '页面需提供英雄切换按钮供逐英雄查看');
	assert.match(guide, /data-mili-hero-panel/, '页面需有英雄纪念品与强化面板');
	assert.match(guide, /id="mili-hero-souvenir-data"/, '页面需内嵌逐英雄纪念品数据');
	assert.match(guide, /MiliSouvenirCard/, '热门纪念品需复用带图标的纪念品卡片');
	assert.match(guide, /MiliUpgradeRows/, '强化数值需统一渲染四档');
	assert.match(souvenirCard, /src=\{item\.img\}/, '纪念品卡片必须输出图片');
	assert.match(souvenirCard, /alt=\{item\.name\}/, '纪念品图片必须有可读名称');
	assert.match(browser, /renderHeroPanel/, '客户端脚本需渲染所选英雄面板');
	assert.match(browser, /data-mili-souvenir-search/, '完整图鉴需支持名称搜索');
	assert.match(tile, /src=\{item\.img\}/, '装备组件必须输出装备图片');
	assert.match(tile, /alt=\{item\.name\}/, '装备图片必须有可读名称');
	assert.match(guide, /Onyu1551\/dota2-midway_helper/, '页面来源区要注明统计来源');
	assert.match(guide, /miluantujian\.com/, '页面来源区要注明图鉴来源');
	assert.doesNotMatch(guide, /#[0-9a-f]{3,8}\b|rgba?\(/i, '攻略组件不能硬编码颜色');
	assert.doesNotMatch(data, /#[0-9a-f]{3,8}\b|rgba?\(/i, '快照数据不能携带颜色');
	assert.doesNotMatch(strength, /#[0-9a-f]{3,8}\b|rgba?\(/i, '强度配置不能携带颜色');
	assert.match(guide, /data-tier=/, '强度颜色应通过语义数据属性选择主题 token');
	assert.doesNotMatch(guide, /style=\{`--tier-accent/, '页面不能内联梯队颜色');
	ok('页面、交互脚本、来源声明与无硬编码颜色约束全部通过');
}

console.log(`miliGuide 全部断言通过（${cases} 组）`);
