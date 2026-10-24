#!/usr/bin/env node
/**
 * 生成结果的自动巡检
 *
 *   node card-game/art/qc-art.mjs                 # 全部已生成的图
 *   node card-game/art/qc-art.mjs --class items
 *
 * 检查两件肉眼很难在 1381 张里筛出来的事：
 *
 *   1. 有没有把官方占位图（DOTA2 logo）重画了一遍
 *      —— 用 16×16 灰度指纹和 placeholder.png 比，几乎一样就是重画了
 *   2. 英雄立绘有没有整体压得太暗
 *      —— 卡面只有 148px，平均亮度太低会让轮廓糊成一团。
 *         只对英雄生效：技能与装备的背景本来就要求深色，套同一个阈值全是误报。
 *
 * 只读不写。有问题的图按名字列出来，配合 --force --only 重画。
 */

import { existsSync } from "node:fs";
import { readdir } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { resolve } from "node:path";
import { parseArgs } from "node:util";

const run = promisify(execFile);

const { values } = parseArgs({
	options: {
		out: { type: "string", default: "card-game/art/generated/card-v2" },
		class: { type: "string", default: "all" },
		dark: { type: "string", default: "58" },
		similar: { type: "string", default: "18" },
	},
});

const outDir = resolve(values.out);
const darkLimit = Number(values.dark);
const similarLimit = Number(values.similar);

/** 16×16 灰度指纹，用 ffmpeg 缩放取值 */
async function fingerprint(path) {
	const { stdout } = await run(
		"ffmpeg",
		["-v", "error", "-i", path, "-vf", "scale=16:16", "-f", "rawvideo", "-pix_fmt", "gray", "-"],
		{ encoding: "buffer", maxBuffer: 1 << 20 },
	);
	return stdout.length === 256 ? stdout : null;
}

function distance(a, b) {
	let sum = 0;
	for (let i = 0; i < a.length; i += 1) sum += Math.abs(a[i] - b[i]);
	return sum / a.length;
}

function mean(a) {
	let sum = 0;
	for (const v of a) sum += v;
	return sum / a.length;
}

const placeholderPath = resolve(outDir, "..", "..", "..", "assets/placeholder.png");
if (!existsSync(placeholderPath)) {
	console.error(`找不到占位图：${placeholderPath}`);
	process.exit(1);
}
const placeholderPrint = await fingerprint(placeholderPath);
if (!placeholderPrint) {
	console.error("占位图指纹读取失败");
	process.exit(1);
}

const classes = values.class === "all" ? ["hero", "ability", "item"] : [values.class];
// 产物分在 heroes/ abilities/ items/ 里，递归收集（相对路径）
async function collect(base, relative = "") {
	const here = resolve(base, relative);
	const out = [];
	for (const entry of await readdir(here, { withFileTypes: true })) {
		const child = relative ? `${relative}/${entry.name}` : entry.name;
		if (entry.isDirectory()) {
			if (entry.name === "test") continue;
			out.push(...(await collect(base, child)));
		} else if (entry.name.endsWith(".png")) {
			out.push(child);
		}
	}
	return out;
}

const files = (await collect(outDir))
	.sort()
	.filter((file) => classes.some((prefix) => file.split("/").pop().startsWith(`${prefix}-`)));

if (!files.length) {
	console.log("没有可巡检的图");
	process.exit(0);
}

const logoHits = [];
const darkHits = [];

for (const file of files) {
	const path = resolve(outDir, file);
	const print = await fingerprint(path);
	if (!print) {
		console.log(`  ! ${file} 无法读取`);
		continue;
	}
	const brightness = mean(print);
	const logoDistance = distance(print, placeholderPrint);
	if (logoDistance < similarLimit) logoHits.push([file, logoDistance.toFixed(1)]);
	if (file.split("/").pop().startsWith("hero-") && brightness < darkLimit) darkHits.push([file, Math.round(brightness)]);
}

console.log(`巡检 ${files.length} 张（logo 相似阈值 ${similarLimit}，过暗阈值 ${darkLimit}）`);

if (logoHits.length) {
	console.log(`\n疑似重画了官方占位图 ${logoHits.length} 张：`);
	for (const [file, d] of logoHits.slice(0, 20)) console.log(`  ${file}  距离 ${d}`);
	if (logoHits.length > 20) console.log(`  … 另有 ${logoHits.length - 20} 张`);
} else {
	console.log("\n没有发现重画占位图的图");
}

if (darkHits.length) {
	console.log(`\n偏暗的英雄 ${darkHits.length} 张（卡面上可能读不出锚点）：`);
	const sorted = darkHits.sort((a, b) => a[1] - b[1]);
	for (const [file, v] of sorted.slice(0, 20)) console.log(`  ${file}  亮度 ${v}`);
	if (darkHits.length > 20) console.log(`  … 另有 ${darkHits.length - 20} 张`);
} else {
	console.log("没有发现明显偏暗的英雄立绘");
}
