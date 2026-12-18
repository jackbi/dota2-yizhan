import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
	MILI_GUIDE_META,
	MILI_HEROES,
	MILI_TIERS,
	miliTierOf,
} from '../src/data/miliGuideData.ts';

/**
 * 迷乱奇境攻略的结构化数据自检。
 *
 * 这一页的卖点是「英雄头像 + 装备图标」，所以除了排名和口径，还要钉住每张卡都有可解析的
 * 名称与图片；本地托管的活动装备图标必须真的在 public 目录里，不能上线后开天窗。
 */

let cases = 0;
const ok = (label: string): void => {
	cases += 1;
	console.log(`  ✓ ${label}`);
};

assert.equal(MILI_HEROES.length, 31, '应覆盖全部 31 位可用英雄');
assert.equal(MILI_GUIDE_META.siteHeroCount, 31);
assert.equal(MILI_GUIDE_META.steamMatches, 5000);
assert.equal(MILI_GUIDE_META.steamPlayers, 19995);
assert.equal(MILI_GUIDE_META.overallClearRate, 38.7);
assert.equal(new Set(MILI_HEROES.map((hero) => hero.id)).size, 31, '英雄数字 id 不能重复');
assert.equal(new Set(MILI_HEROES.map((hero) => hero.npc)).size, 31, '英雄 npc 不能重复');
assert.deepEqual(
	MILI_HEROES.map((hero) => hero.rank),
	Array.from({ length: 31 }, (_, index) => index + 1),
	'排名必须连续且从 1 开始',
);

for (let index = 1; index < MILI_HEROES.length; index += 1) {
	assert.ok(
		MILI_HEROES[index - 1]!.clear >= MILI_HEROES[index]!.clear,
		`第 ${index} 与第 ${index + 1} 名没有按通关率降序排列`,
	);
}
ok('31 位英雄、连续排名与通关率降序');

for (const hero of MILI_HEROES) {
	assert.ok(hero.name.trim(), `英雄 #${hero.id} 缺少中文名`);
	assert.match(hero.img, /^https:\/\//, `${hero.name} 缺少英雄头像`);
	assert.equal(hero.items.length, 5, `${hero.name} 应展示 5 件核心装`);
	assert.ok(hero.clear >= 0 && hero.clear <= 100, `${hero.name} 通关率越界`);
	assert.ok(hero.matchRate >= 0 && hero.matchRate <= 100, `${hero.name} 出场率越界`);
	for (const item of hero.items) {
		assert.ok(item.key.trim(), `${hero.name} 有装备缺少 key`);
		assert.ok(item.name.trim(), `${hero.name} 有装备缺少中文名`);
		assert.ok(item.img.trim(), `${hero.name} 有装备缺少图片地址`);
		assert.ok(item.carryRate >= 0 && item.carryRate <= 100, `${item.name} 携带率越界`);
		if (item.img.startsWith('/events/mili/items/')) {
			const file = fileURLToPath(new URL(`../public${item.img}`, import.meta.url));
			assert.ok(existsSync(file), `本地活动装备图标不存在：${item.img}`);
			assert.ok(statSync(file).size > 500, `本地装备图标疑似损坏：${item.img}`);
		} else {
			assert.match(item.img, /^https:\/\//, `${item.name} 图片地址既不是本地也不是 HTTPS`);
		}
	}
	if (hero.build) {
		assert.ok(hero.build.items.length >= 4, `${hero.name} 的高难构筑装备太少`);
		for (const item of hero.build.items) {
			assert.ok(item.name.trim() && item.img.trim(), `${hero.name} 构筑里的装备信息不全`);
		}
	}
}
ok('每位英雄都有头像、5 件带图核心装，本地活动图标存在且非空');

assert.deepEqual(
	MILI_TIERS.map((tier) => tier.key),
	['夯', '强', '稳', '弱', '拉'],
	'梯度标签必须固定为从夯到拉',
);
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

{
	const guide = readFileSync(new URL('../src/components/events/MiliGuide.astro', import.meta.url), 'utf8');
	const tile = readFileSync(new URL('../src/components/events/MiliItemTile.astro', import.meta.url), 'utf8');
	assert.match(guide, /MILI_HEROES/, '攻略页应直接消费结构化英雄快照');
	assert.match(guide, /MILI_TIERS/, '攻略页应输出完整五档');
	assert.match(guide, /tier\.heroes\.map\(\(hero\) =>[\s\S]{0,500}<img[\s\S]{0,120}src=\{hero\.img\}/, '英雄梯度卡必须渲染英雄图片');
	assert.match(guide, /<MiliItemTile item=\{item\}/, '核心装与高难构筑必须复用装备图片组件');
	assert.match(tile, /src=\{item\.img\}/, '装备组件必须输出装备图片');
	assert.match(tile, /alt=\{item\.name\}/, '装备图片必须有可读名称');
	assert.match(guide, /Onyu1551\/dota2-midway_helper/, '页面来源区要注明统计来源');
	assert.match(guide, /不是官方强度榜/, '榜单必须说明不是官方结论');
	ok('页面接线：英雄头像、装备图片、来源与口径都在输出中');
}

console.log(`miliGuide 全部断言通过（${cases} 组）`);
