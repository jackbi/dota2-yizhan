#!/usr/bin/env node
/**
 * 给"没有专属官方图标"的技能生成兜底图标
 *
 *   node card-game/art/derive-fallback-icons.mjs
 *   node card-game/art/derive-fallback-icons.mjs --dry
 *
 * 背景：官方素材里 120 个技能与 105 件装备的图标其实是同一张 DOTA2 logo 占位图。
 * 拿它做图生图的垫图，模型会把 logo 重画一遍，还会编出伪中文，整张作废。
 *
 * 所以这两类不走扩散模型：
 *   技能 → 用该英雄的立绘做方形裁切（牌面本来就是"这个英雄的技法"，语义也说得通）
 *   图纸 → 全部指向同一张卷轴图，由 batch-art.mjs 的 recipe-scroll 任务生成
 *
 * 需要先跑完英雄批次（要有立绘可用）。结果直接写进 manifest，build-art-map.mjs 照常读。
 */

import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { resolve } from "node:path";
import { parseArgs } from "node:util";
import { createPlaceholderProbe, itemSlug, loadContent, slugOf } from "./art-prompts.mjs";

const run = promisify(execFile);

const { values } = parseArgs({
	options: {
		out: { type: "string", default: "card-game/art/generated/card-v2" },
		dry: { type: "boolean", default: false },
	},
});

const contentRoot = resolve(import.meta.dirname, "..");
const outDir = resolve(values.out);
const isPlaceholder = createPlaceholderProbe(contentRoot);
const { heroes, items } = loadContent(contentRoot);

await mkdir(outDir, { recursive: true });

const manifestPath = resolve(outDir, "manifest.json");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
manifest.classes = manifest.classes || {};
manifest.classes.abilities = manifest.classes.abilities || { size: [512, 512], assets: {} };
manifest.classes.items = manifest.classes.items || { size: [512, 512], assets: {} };

/** 先找分类目录，再回落旧的平铺位置 */
const sourceOf = (base, ...dirs) => {
	for (const dir of dirs) {
		for (const ext of [".webp", ".png"]) {
			const p = resolve(outDir, dir ? `${dir}/${base}${ext}` : `${base}${ext}`);
			if (existsSync(p)) return p;
		}
	}
	return null;
};

// ---------------------------------------------------------------- 技能：英雄立绘方形裁切

let cropped = 0;
const missingHero = [];

for (const hero of heroes) {
	const slug = slugOf(hero.nameEn);
	const heroArt = sourceOf(`hero-${slug}`, "heroes", "");
	for (const [index, ability] of hero.abilities.entries()) {
		if (!isPlaceholder(ability.img)) continue;
		const key = `${slug}-${index + 1}`;
		const dest = resolve(outDir, "abilities", `ability-${key}.png`);
		if (!heroArt) {
			missingHero.push(hero.name);
			continue;
		}
		if (!values.dry) {
			await mkdir(dirname(dest), { recursive: true });
			// sips 居中裁方形：立绘是 768×512，裁成 512×512 正好取到中间的头部
			await run("sips", ["-s", "format", "png", "-c", "512", "512", heroArt, "--out", dest]);
		}
		manifest.classes.abilities.assets[key] = {
			name: ability.name,
			abilityId: ability.id,
			hero: hero.name,
			heroSlug: slug,
			index: index + 1,
			file: `abilities/ability-${key}.png`,
			derived: "hero-portrait",
			status: "ok",
		};
		cropped += 1;
	}
}

// ---------------------------------------------------------------- 图纸：共用卷轴

const scrollFile = "items/item-recipe-scroll.png";
const scrollReady = ["items/item-recipe-scroll.png", "item-recipe-scroll.png"].some((p) => existsSync(resolve(outDir, p)))
	? scrollFile
	: null;
let recipes = 0;
const recipeNames = [];

for (const item of items) {
	if (!isPlaceholder(item.img)) continue;
	const key = itemSlug(item.key);
	recipeNames.push(item.name);
	if (!scrollReady) continue;
	manifest.classes.items.assets[key] = {
		name: item.name,
		key: item.key,
		cost: item.cost,
		group: item.group || "合成图纸",
		file: scrollReady,
		derived: "shared-recipe-scroll",
		status: "ok",
	};
	recipes += 1;
}

if (!values.dry) {
	manifest.generatedAt = new Date().toISOString();
	await writeFile(manifestPath, `${JSON.stringify(manifest, null, "\t")}\n`);
}

console.log(`${values.dry ? "试算" : "完成"}：`);
console.log(`  技能兜底（英雄立绘裁方形）${cropped} 张`);
console.log(`  图纸共用卷轴 ${recipes} 张${scrollReady ? "" : `（缺 ${scrollFile}，先跑 --only recipe-scroll）`}`);
if (missingHero.length) {
	console.log(`  缺少英雄立绘，无法兜底：${[...new Set(missingHero)].join("、")}`);
}
if (!values.dry && recipes && recipeNames.length) {
	console.log(`  图纸共 ${recipeNames.length} 件，样例：${recipeNames.slice(0, 4).join("、")}`);
}
