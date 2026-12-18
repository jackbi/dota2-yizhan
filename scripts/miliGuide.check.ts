import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { MILI_ITEM_CATALOG } from '../src/data/miliItemCatalog.ts';
import { MILI_GUIDE_META, MILI_HEROES, MILI_TIERS, miliTierOf } from '../src/data/miliGuideData.ts';
import { MILI_ROLE_GROUPS } from '../src/data/miliGuideRoles.ts';

/**
 * 迷乱奇境攻略的结构化数据自检。
 *
 * 不只检查「有 5 件装备」，还要从原始快照重算每位英雄的前五装备与最高难构筑，
 * 防止缺图、错误排序或取错难度再次静默进入页面。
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
}

type CatalogKey = keyof typeof MILI_ITEM_CATALOG;

const catalogKeys = Object.keys(MILI_ITEM_CATALOG) as CatalogKey[];
const catalog = MILI_ITEM_CATALOG;
const raw = JSON.parse(
	readFileSync(new URL('./fixtures/midway-meta-stats-2026-12-18.json', import.meta.url), 'utf8'),
) as RawStats;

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
assert.ok(!('steamWins' in MILI_GUIDE_META), '通关人次不能继续用含义模糊的 steamWins');
assert.equal(new Set(MILI_HEROES.map((hero) => hero.id)).size, 31, '英雄数字 id 不能重复');
assert.equal(new Set(MILI_HEROES.map((hero) => hero.npc)).size, 31, '英雄 npc 不能重复');
assert.deepEqual(
	MILI_HEROES.map((hero) => hero.rank),
	Array.from({ length: 31 }, (_, index) => index + 1),
	'排名必须连续且从 1 开始',
);

const expectedHeroes = Object.entries(raw.heroes).sort(
	([leftNpc, left], [rightNpc, right]) => right.clear - left.clear || leftNpc.localeCompare(rightNpc),
);
assert.equal(expectedHeroes.length, MILI_HEROES.length);

for (let index = 0; index < expectedHeroes.length; index += 1) {
	const [npc, source] = expectedHeroes[index]!;
	const hero = MILI_HEROES[index]!;
	assert.equal(hero.npc, npc);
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
ok('31 位英雄的排名、样本、前五核心装与最高难构筑逐项匹配原始快照');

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
			const bytes = readFileSync(file);
			assert.equal(bytes.toString('ascii', 0, 4), 'RIFF', `${item.img} 不是有效 WebP 容器`);
			assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', `${item.img} 不是有效 WebP`);
		}
	} else {
		assert.match(item.img, /^https:\/\/www\.dota2\.com\.cn\/items\/png\//, `${item.name} 应走官方装备库`);
	}
}
ok('66 件装备全部有名称与真实图片，24 张本地图标存在且格式/尺寸有效');

assert.deepEqual(
	MILI_TIERS.map((tier) => tier.key),
	['夯', '强', '稳', '弱', '拉'],
	'梯度标签必须固定为从夯到拉',
);
for (const tier of MILI_TIERS) {
	assert.ok(!('label' in tier), '梯度 label 与 key 重复，应删除');
	assert.ok(!('color' in tier) && !('soft' in tier), '梯度颜色不应写进业务数据');
}
for (const hero of MILI_HEROES) {
	assert.ok(!('n5' in hero), 'n5 命名容易误认为 Steam 对局数，应使用 hardWinBuilds');
}
const tiered = MILI_TIERS.map((tier) => MILI_HEROES.filter((hero) => miliTierOf(hero.clear).key === tier.key));
assert.ok(tiered.every((group) => group.length > 0), '五档梯度不能出现空档');
assert.equal(tiered.reduce((total, group) => total + group.length, 0), 31, '五档梯度必须覆盖全部英雄');
assert.equal(miliTierOf(44).key, '夯');
assert.equal(miliTierOf(43.9).key, '强');
assert.equal(miliTierOf(41).key, '强');
assert.equal(miliTierOf(40.9).key, '稳');
assert.equal(miliTierOf(38).key, '稳');
assert.equal(miliTierOf(37.9).key, '弱');
assert.equal(miliTierOf(35).key, '弱');
assert.equal(miliTierOf(34.9).key, '拉');
ok('从夯到拉五档都有英雄，阈值边界与全量覆盖一致');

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
	const tile = readFileSync(new URL('../src/components/events/MiliItemTile.astro', import.meta.url), 'utf8');
	assert.match(guide, /MILI_HEROES/, '攻略页应直接消费结构化英雄快照');
	assert.match(guide, /MILI_TIERS/, '攻略页应输出完整五档');
	assert.match(guide, /MILI_ROLE_GROUPS/, '阵容分工应消费稳定 id 配置');
	assert.match(guide, /throw new Error\(`迷乱奇境阵容分工引用了不存在的英雄 id/, '角色解析失败必须在构建期报错');
	assert.match(guide, /tier\.heroes\.map\(\(hero\) =>[\s\S]{0,500}<img[\s\S]{0,120}src=\{hero\.img\}/, '英雄梯度卡必须渲染英雄图片');
	assert.match(guide, /<MiliItemTile item=\{item\}/, '核心装与高难构筑必须复用装备图片组件');
	assert.match(guide, /communityAllBuilds/, '页面需说明社区总构筑数与本轮筛选口径');
	assert.match(guide, /steamClearPlayers/, '页面需使用准确的通关人次字段');
	assert.match(guide, /data-tier=/, '梯度颜色应通过语义数据属性选择主题 token');
	assert.doesNotMatch(guide, /style=\{`--tier-accent/, '页面不能内联梯队颜色');
	assert.doesNotMatch(guide, /#[0-9a-f]{3,8}\b|rgba?\(/i, '攻略组件不能重复硬编码颜色');
	assert.doesNotMatch(data, /#[0-9a-f]{3,8}\b|rgba?\(/i, '快照数据不能携带颜色');
	assert.match(tile, /src=\{item\.img\}/, '装备组件必须输出装备图片');
	assert.match(tile, /alt=\{item\.name\}/, '装备图片必须有可读名称');
	assert.match(guide, /Onyu1551\/dota2-midway_helper/, '页面来源区要注明统计来源');
	assert.match(guide, /不是官方强度榜/, '榜单必须说明不是官方结论');
	ok('页面接线、稳定分工解析与主题 token 使用符合约束');
}

console.log(`miliGuide 全部断言通过（${cases} 组）`);
