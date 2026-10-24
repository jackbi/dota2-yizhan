#!/usr/bin/env node
/**
 * 把 manifest.json 转成前端可直接 <script> 引入的映射表
 *
 *   node card-game/art/build-art-map.mjs
 *   → card-game/art/generated/card-v2/art-map.js
 *
 * 设计约定：
 *   - 文件名用 slug（可在内容表重建后保持稳定），映射表的 key 才用游戏侧标识：
 *     英雄 → 英雄 ID，技能 → 技能 ID，装备 → item.key
 *   - 技能按「英雄 slug + 序号」定位文件，再查当前数据表拿到技能 ID。
 *     如果某个英雄的技能顺序变了，这里会把旧图落到新技能上——重跑本脚本即可，
 *     所以每次内容更新后都要重跑一次。
 *   - value 用「相对 card-game/ 根目录」的路径，调用方自己加前缀
 *     （index.html 直接用，art/card-lab.html 加 "../"）
 *   - 没有新美术的资产不出现在表里，调用方回落到原版素材
 */

import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { itemSlug, loadContent, slugOf } from "./art-prompts.mjs";

const ROOT = resolve("card-game");
const MANIFEST = resolve(ROOT, "art/generated/card-v2/manifest.json");
const OUT = resolve(ROOT, "art/generated/card-v2/art-map.js");
const PREFIX = "art/generated/card-v2";

const manifest = JSON.parse(await readFile(MANIFEST, "utf8"));
const { heroes, items } = loadContent(ROOT);

const heroBySlug = new Map(heroes.map((hero) => [slugOf(hero.nameEn), hero]));
// 技能：slug + 序号 → 技能 ID
const abilityByKey = new Map();
for (const hero of heroes) {
	const slug = slugOf(hero.nameEn);
	(hero.abilities || []).forEach((ability, index) => {
		abilityByKey.set(`${slug}-${index + 1}`, ability);
	});
}
const itemBySlug = new Map(items.map((item) => [itemSlug(item.key), item]));

const classes = manifest.classes || {};
const map = { heroes: {}, abilities: {}, items: {} };
const problems = [];

function eachAsset(klass, fn) {
	const assets = classes[klass]?.assets || {};
	for (const [key, record] of Object.entries(assets)) {
		if (record.status !== "ok" || !record.file) continue;
		// 清单说 ok 但文件被删掉（例如清掉旧样张）时不能映射，否则前端会拿到 404
		if (!existsSync(resolve(ROOT, PREFIX, record.file))) {
			problems.push(`${record.file} 在清单里但文件不存在`);
			continue;
		}
		fn(key, record);
	}
}

eachAsset("heroes", (slug, record) => {
	const hero = heroBySlug.get(slug);
	if (!hero) {
		problems.push(`英雄图 ${record.file} 找不到对应英雄（slug=${slug}）`);
		return;
	}
	map.heroes[String(hero.id)] = `${PREFIX}/${record.file}`;
});

eachAsset("abilities", (key, record) => {
	const ability = abilityByKey.get(key);
	if (!ability) {
		problems.push(`技能图 ${record.file} 找不到对应技能（key=${key}）`);
		return;
	}
	map.abilities[String(ability.id)] = `${PREFIX}/${record.file}`;
});

eachAsset("items", (key, record) => {
	// 图纸卷轴是多件装备共用的素材，本身不是一件装备
	if (record.synthetic) return;
	const item = itemBySlug.get(key);
	if (!item) {
		problems.push(`装备图 ${record.file} 找不到对应装备（key=${key}）`);
		return;
	}
	map.items[item.key] = `${PREFIX}/${record.file}`;
});

const body = `/* 由 build-art-map.mjs 生成，不要手改。路径相对 card-game/ 根目录。 */
window.CARD_ART = ${JSON.stringify(map, null, "\t")};
`;

await writeFile(OUT, body);

const summary = Object.entries(map)
	.map(([klass, entries]) => `${klass} ${Object.keys(entries).length}`)
	.join("，");
console.log(`已写入 ${OUT}`);
console.log(`  ${summary}`);
if (problems.length) {
	console.log(`  ${problems.length} 条对不上（重跑 batch-art.mjs 或检查数据表）：`);
	for (const line of problems.slice(0, 10)) console.log(`    · ${line}`);
	if (problems.length > 10) console.log(`    … 另有 ${problems.length - 10} 条`);
}
