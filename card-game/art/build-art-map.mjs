#!/usr/bin/env node
/**
 * 把 manifest.json 转成前端可直接 <script> 引入的映射表
 *
 *   node card-game/art/build-art-map.mjs
 *   → card-game/art/generated/card-v2/art-map.js
 *
 * 设计约定：
 *   - key 用游戏侧的真实标识：英雄用英雄 ID，技能用技能 ID，装备用 item.key
 *   - value 用「相对 card-game/ 根目录」的路径，调用方自己加前缀
 *     （index.html 直接用，art/card-lab.html 加 "../"）
 *   - 没有新美术的资产不出现在表里，调用方回落到原版素材
 */

import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const ROOT = resolve("card-game");
const MANIFEST = resolve(ROOT, "art/generated/card-v2/manifest.json");
const HEROES_JS = resolve(ROOT, "data/heroes.js");
const OUT = resolve(ROOT, "art/generated/card-v2/art-map.js");
const PREFIX = "art/generated/card-v2";

const kebab = (value) =>
	String(value || "")
		.toLowerCase()
		.replace(/['’.]/g, "")
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-|-$/g, "");

const manifest = JSON.parse(await readFile(MANIFEST, "utf8"));

// 用 vm 加载 heroes.js，避免为读一个全局变量改数据格式
const { createContext, runInContext } = await import("node:vm");
const sandbox = { window: {} };
createContext(sandbox);
runInContext(await readFile(HEROES_JS, "utf8"), sandbox);
const heroes = sandbox.window.DOTA_HEROES?.heroes || [];

const bySlug = new Map();
for (const hero of heroes) {
	bySlug.set(kebab(hero.nameEn), hero);
	bySlug.set(kebab(hero.name), hero);
}

const map = { heroes: {}, abilities: {}, items: {} };
const unmatched = [];

for (const [slug, record] of Object.entries(manifest.heroes || {})) {
	if (record.status !== "ok" || !record.file) continue;
	const hero = bySlug.get(slug);
	if (!hero) {
		unmatched.push(slug);
		continue;
	}
	map.heroes[String(hero.id)] = `${PREFIX}/${record.file}`;
}

const body = `/* 由 build-art-map.mjs 生成，不要手改。路径相对 card-game/ 根目录。 */
window.CARD_ART = ${JSON.stringify(map, null, "\t")};
`;

await writeFile(OUT, body);

const count = Object.keys(map.heroes).length;
console.log(`已写入 ${OUT}`);
console.log(`  英雄 ${count} 条映射：${Object.entries(map.heroes).map(([id, p]) => `${id}→${p.split("/").pop()}`).join("  ")}`);
if (unmatched.length) console.log(`  未匹配到英雄 ID（检查 nameEn 拼写）：${unmatched.join(", ")}`);
