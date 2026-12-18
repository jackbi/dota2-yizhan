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
import {
	formatMiliTierValue,
	formatMiliTiers,
	formatMiliUpgradeRows,
} from '../src/lib/miliUpgradeFormat.ts';
import {
	MILI_HERO_AUGMENT_ALIASES,
	type RawStats,
	type RawTujian,
} from './miliGuideFixtures.ts';

/**
 * 迷乱奇境攻略的结构化数据自检。
 *
 * 从两份原始快照重算每位英雄的核心装、最高难构筑、古董池、纪念品与强化选取率，
 * 防止缺图、错误排序、胜率混用或编辑梯队偷偷退化成通关率分桶。
 */

type CatalogKey = keyof typeof MILI_ITEM_CATALOG;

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
	return MILI_HERO_AUGMENT_ALIASES[rawKey] ?? `item_dark_carnival_affix_${rawKey}`;
}

const HERO_AUGMENT_PREFIX = 'item_dark_carnival_affix_';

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
assert.deepEqual(
	MILI_HERO_AUGMENT_ALIASES,
	{
		ursa_fury_swipes_dc_bonus_reset_time:
			'item_dark_carnival_affix_ursa_fury_swipes_dc_max_swipe_stack',
	},
	'英雄强化别名表只允许保留已经确认的熊战士热修映射',
);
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
const souvenirsWithoutUpgrade = MILI_SOUVENIRS.filter((item) => item.upgrades.length === 0);
assert.deepEqual(
	souvenirsWithoutUpgrade.map((item) => [item.key, item.name]).sort(([left], [right]) =>
		left!.localeCompare(right!),
	),
	[
		['item_dark_carnival_relic_monkeys_paw', '猴爪'],
		['item_dark_carnival_relic_riftshadow_crystal', '影墟水晶'],
		['item_dark_carnival_relic_warped_saw', '扭曲锯刃'],
	].sort(([left], [right]) => left!.localeCompare(right!)),
	'图鉴来源未列出强化档位的纪念品应明确登记为这 3 件，不能静默漏掉或臆造档位',
);
assert.equal(
	MILI_GUIDE_META.souvenirWithoutUpgradeCount,
	souvenirsWithoutUpgrade.length,
	'无强化档位纪念品数量应写入数据口径',
);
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
const rawAntiqueByKey = new Map(tujian.antiques.map((item) => [item.key, item]));
for (const hero of MILI_HEROES) {
	const pool = tujian.heroPools[hero.npc];
	assert.ok(pool, `${hero.name} 缺少图鉴英雄池`);
	const expectedHeroAntiques = [...pool.antiques].sort((leftKey, rightKey) => {
		const left = rawAntiqueByKey.get(leftKey)!;
		const right = rawAntiqueByKey.get(rightKey)!;
		return right.cost - left.cost || left.name.localeCompare(right.name, 'zh-CN');
	});
	assert.deepEqual(
		hero.antiques,
		expectedHeroAntiques,
		`${hero.name} 的古董池必须由数据生成层按价格降序、同价按名称排序`,
	);
	assert.deepEqual(
		hero.souvenirPool,
		{ primary: pool.souvenirs, flex: pool.flexSouvenirs },
		`${hero.name} 的纪念品池与图鉴不一致`,
	);
	for (const key of pool.antiques) allPoolAntiqueKeys.add(key);
	assert.ok(hero.antiques.length >= 11 && hero.antiques.length <= 16, `${hero.name} 的古董数量不在 11–16 区间`);
	assert.ok(hero.souvenirPool.primary.length === 16, `${hero.name} 主纪念品池应为 16 件`);
	assert.ok(hero.souvenirPool.flex.length >= 15 && hero.souvenirPool.flex.length <= 19, `${hero.name} 扩展池数量异常`);

	const primarySet = new Set(pool.souvenirs);
	const flexSet = new Set(pool.flexSouvenirs);
	const expectedSouvenirPicks = Object.entries(raw.heroes[hero.npc]!.souvenirs)
		.sort(
			(left, right) =>
				right[1][0] - left[1][0] || right[1][1] - left[1][1] || left[0].localeCompare(right[0]),
		)
		.map(([key, [pickRate, sample]]) => ({
			key,
			pickRate,
			sample,
			availability: primarySet.has(key) ? 'primary' : flexSet.has(key) ? 'flex' : 'outside',
		}));
	assert.deepEqual(hero.souvenirs, expectedSouvenirPicks, `${hero.name} 的纪念品选取率与当前池状态应匹配来源`);

	const sourceAugments = tujian.heroAugments[hero.npc]!.augments;
	const sourceIds = new Set(sourceAugments.map((augment) => augment.id));
	const statByCanonicalId = new Map<
		string,
		{ key: string; pickRate: number; sample: number; direct: boolean }
	>();
	for (const [rawKey, [pickRate, sample]] of Object.entries(raw.heroes[hero.npc]!.augments)) {
		const exactId = `${HERO_AUGMENT_PREFIX}${rawKey}`;
		const targetId = expectedAugmentId(rawKey);
		assert.ok(sourceIds.has(targetId), `${hero.name} 的强化统计 ${rawKey} 缺少图鉴映射`);
		const direct = exactId === targetId;
		const existing = statByCanonicalId.get(targetId);
		if (!existing || (direct && !existing.direct)) {
			statByCanonicalId.set(targetId, { key: rawKey, pickRate, sample, direct });
		}
	}
	const expectedAugments = sourceAugments
		.map((augment) => {
			const stat = statByCanonicalId.get(augment.id);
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
	assert.deepEqual(
		hero.augments,
		expectedAugments,
		`${hero.name} 的完整英雄强化清单、映射、缺失样本与排序不一致`,
	);
	assert.equal(
		new Set(hero.augments.map((augment) => `${augment.id}::${augment.abilityName}`)).size,
		sourceAugments.length,
		`${hero.name} 的完整强化清单不能丢失或重复同一形态的图鉴条目`,
	);
}
assert.equal(allPoolAntiqueKeys.size, 25, '31 位英雄的古董池并集应覆盖全部 25 件古董');
for (const hero of MILI_HEROES) {
	for (const key of hero.souvenirPool.primary) {
		assert.ok(MILI_SOUVENIRS.some((item) => item.key === key), `${hero.name} 引用了不存在的纪念品 ${key}`);
	}
}
const allAugments = MILI_HEROES.flatMap((hero) => hero.augments);
const sampledAugments = allAugments.filter((augment) => augment.pickRate !== null);
const unsampledAugments = allAugments.filter((augment) => augment.pickRate === null);
assert.equal(allAugments.length, tujian.meta.counts.heroAugments, '应保留图鉴全部 569 个英雄强化');
assert.equal(
	new Set(
		MILI_HEROES.flatMap((hero) =>
			hero.augments.map((augment) => `${hero.npc}:${augment.id}::${augment.abilityName}`),
		),
	).size,
	allAugments.length,
	'跨英雄的完整强化映射必须唯一',
);
assert.equal(MILI_GUIDE_META.heroAugmentSampledCount, sampledAugments.length, '有样本英雄强化数量应写入元数据');
assert.equal(MILI_GUIDE_META.heroAugmentUnsampledCount, unsampledAugments.length, '无样本英雄强化数量应写入元数据');
assert.equal(
	sampledAugments.length + unsampledAugments.length,
	MILI_GUIDE_META.heroAugmentCount,
	'有样本与无样本英雄强化数量之和必须等于全量',
);
assert.ok(
	unsampledAugments.every((augment) => augment.pickRate === null && augment.sample === null),
	'缺失样本必须保留 null，不能伪装成 0% 或 50%',
);
assert.ok(
	sampledAugments.every((augment) => augment.pickRate !== null && augment.pickRate > 0 && (augment.sample ?? 0) > 0),
	'有样本强化必须保留原始正选取率与样本数',
);
assert.equal(
	sampledAugments.filter((augment) => augment.key === 'ursa_fury_swipes_dc_bonus_reset_time').length,
	0,
	'正式 key 同时存在时不能叠加展示熊战士热修旧 key',
);
assert.equal(
	MILI_HEROES.find((hero) => hero.name === '熊战士')!.augments.filter(
		(augment) =>
			augment.id === 'item_dark_carnival_affix_ursa_fury_swipes_dc_max_swipe_stack',
	).length,
	1,
	'熊战士合并后的强化只能保留一条',
);
const mars = MILI_HEROES.find((hero) => hero.name === '玛尔斯')!;
const largo = MILI_HEROES.find((hero) => hero.name === '朗戈')!;
assert.equal(
	mars.souvenirs.find((pick) => pick.key === 'item_dark_carnival_relic_froglings')?.availability,
	'outside',
	'玛尔斯的青蛙铃铛只出现在历史构筑时，必须标成当前池外',
);
assert.equal(
	largo.souvenirs.find((pick) => pick.key === 'item_dark_carnival_relic_death_ward')?.availability,
	'outside',
	'朗戈的巫毒法杖已被移出当前池，不能继续标成扩展池',
);
assert.equal(
	MILI_HEROES.flatMap((hero) => hero.souvenirs).filter((pick) => pick.availability === 'outside').length,
	2,
	'当前快照只允许玛尔斯与朗戈各保留一条池外历史样本',
);
ok('31 位英雄的已排序古董池、当前/历史纪念品状态与 569 个英雄强化逐项匹配来源');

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

assert.equal(formatMiliTierValue('0'), '—');
assert.equal(formatMiliTierValue('0%'), '—');
assert.equal(formatMiliTierValue('+25%'), '+25%');
assert.equal(formatMiliTiers(['10', '0', '0%', '+20%']), '10 / — / — / +20%');
assert.deepEqual(formatMiliUpgradeRows([{ label: '持续时间', tiers: ['1', '0', '0%', '2'] }]), [
	{ label: '持续时间', value: '1 / — / — / 2' },
]);
ok('四档强化格式化由共享纯函数统一处理');

{
	const guide = readFileSync(new URL('../src/components/events/MiliGuide.astro', import.meta.url), 'utf8');
	const data = readFileSync(new URL('../src/data/miliGuideData.ts', import.meta.url), 'utf8');
	const strength = readFileSync(new URL('../src/data/miliGuideStrength.ts', import.meta.url), 'utf8');
	const tile = readFileSync(new URL('../src/components/events/MiliItemTile.astro', import.meta.url), 'utf8');
	const upgradeRows = readFileSync(
		new URL('../src/components/events/MiliUpgradeRows.astro', import.meta.url),
		'utf8',
	);
	const souvenirCard = readFileSync(
		new URL('../src/components/events/MiliSouvenirCard.astro', import.meta.url),
		'utf8',
	);
	const browser = readFileSync(new URL('../src/scripts/miliSouvenirBrowser.ts', import.meta.url), 'utf8');
	const build = readFileSync(new URL('./buildMiliGuideData.ts', import.meta.url), 'utf8');
	const check = readFileSync(new URL('./miliGuide.check.ts', import.meta.url), 'utf8');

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
	assert.match(guide, /augments: hero\.augments/, '英雄切换面板必须携带完整强化清单');
	assert.match(guide, /souvenirsWithoutUpgrade/, '页面需明确说明无强化档位的来源缺口');
	assert.match(guide, /图鉴来源未列出强化档位/, '空强化条目必须说明是来源未列出');
	assert.match(guide, /当前池外|availability/, '页面需保留当前池外历史构筑状态');
	assert.match(guide, /MiliSouvenirCard/, '热门纪念品需复用带图标的纪念品卡片');
	assert.match(guide, /MiliUpgradeRows/, '强化数值需统一渲染四档');
	assert.match(upgradeRows, /formatMiliUpgradeRows/, '服务端强化行必须使用共享格式化函数');
	assert.doesNotMatch(upgradeRows, /function tierValue|row\.tiers\.map/, '服务端不能重复实现四档格式化');
	assert.match(souvenirCard, /src=\{item\.img\}/, '纪念品卡片必须输出图片');
	assert.match(souvenirCard, /alt=\{item\.name\}/, '纪念品图片必须有可读名称');
	assert.match(browser, /renderHeroPanel/, '客户端脚本需渲染所选英雄面板');
	assert.match(browser, /import type \{[\s\S]*MiliHeroAugment/, '客户端应复用生成数据的共享类型');
	assert.match(browser, /formatMiliUpgradeRows/, '客户端强化行必须使用共享格式化函数');
	assert.doesNotMatch(browser, /function tierLabel|row\.tiers\.map/, '客户端不能重复实现四档格式化');
	assert.doesNotMatch(browser, /interface UpgradeRow|interface Upgrade\b|interface SouvenirCatalogItem/, '客户端不能复制图鉴类型');
	assert.match(browser, /hero\.augments\.map\(/, '客户端需渲染该英雄全部强化条目');
	assert.match(browser, /暂无样本/, '缺失英雄强化样本时必须显示暂无样本');
	assert.doesNotMatch(browser, /1,745|1745/, '客户端不能写死公开胜利构筑样本数');
	assert.match(browser, /payload\.meta/, '客户端样本口径必须从内嵌数据读取');
	assert.match(browser, /当前池外/, '客户端需明确标识不在当前可刷池的历史构筑');
	assert.match(browser, /历史胜利构筑出现，不在当前可刷池/, '当前池外纪念品需要解释原因');
	assert.doesNotMatch(browser, /group === 'primary' \? '英雄池' : '扩展池'/, '池外条目不能落入扩展池标签');
	assert.match(browser, /data-mili-souvenir-search/, '完整图鉴需支持名称搜索');
	assert.match(tile, /src=\{item\.img\}/, '装备组件必须输出装备图片');
	assert.match(tile, /alt=\{item\.name\}/, '装备图片必须有可读名称');
	assert.match(build, /miliGuideFixtures/, '生成器应复用共享 fixture 类型');
	assert.match(check, /miliGuideFixtures/, '自检应复用共享 fixture 类型');
	assert.doesNotMatch(build, /^interface (?:RawStats|RawTujian)\b/m, '生成器不能复制原始 fixture 类型');
	assert.doesNotMatch(check, /^interface (?:RawStats|RawTujian)\b/m, '自检不能复制原始 fixture 类型');
	const antiqueRowsBlock = guide.match(/const antiqueRows = [\s\S]*?\n\}\);/)?.[0] ?? '';
	assert.ok(antiqueRowsBlock, '页面应保留英雄古董池映射');
	assert.doesNotMatch(antiqueRowsBlock, /\.sort\(/, '古董池排序必须由生成数据层完成');
	for (const summary of guide.matchAll(/<summary\b[^>]*>([\s\S]*?)<\/summary>/g)) {
		assert.doesNotMatch(summary[1]!, /<(?:div|p)\b/, 'summary 内不能直接放块级 div 或 p');
	}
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
