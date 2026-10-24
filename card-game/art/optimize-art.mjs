#!/usr/bin/env node
/**
 * 把生成出来的 PNG 转成 WebP 并删除原图
 *
 *   node card-game/art/optimize-art.mjs            # 转换全部已生成的图
 *   node card-game/art/optimize-art.mjs --dry      # 只统计体积
 *
 * 为什么必须做：1381 张 PNG 合计约 450MB，直接提交进仓库和部署包都不可接受。
 * 卡面上这些图最大只显示到 168px，转 WebP 后总量降到约 30MB，肉眼看不出差别。
 *
 * 尺寸上限按「显示尺寸的 1.5–2 倍」留：
 *   英雄 768×512 → 512×341   技能/装备 512×512 → 320×320
 * 生成的图仍是 PNG 原件，所以想让 build-art-map.mjs 生效，转完要重跑它。
 */

import { mkdir, readdir, readFile, stat, unlink, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { dirname, resolve } from "node:path";
import { parseArgs } from "node:util";

const run = promisify(execFile);

const { values } = parseArgs({
	options: {
		dir: { type: "string", default: "card-game/art/generated/card-v2" },
		quality: { type: "string", default: "88" },
		dry: { type: "boolean", default: false },
	},
});

const dir = resolve(values.dir);
const quality = String(values.quality);

// 按前缀决定最长边
const LONG_EDGE = [
	["hero-", 512],
	["ability-", 320],
	["item-", 320],
];

function longEdgeFor(file) {
	// file 可能带子目录前缀，只看文件名
	const name = file.split("/").pop();
	const hit = LONG_EDGE.find(([prefix]) => name.startsWith(prefix));
	return hit ? hit[1] : 384;
}

// 产物分在 heroes/ abilities/ items/ 三个子目录里，逐层收集
async function collectPng(base, relative = "") {
	const here = resolve(base, relative);
	const out = [];
	for (const entry of await readdir(here, { withFileTypes: true })) {
		const child = relative ? `${relative}/${entry.name}` : entry.name;
		if (entry.isDirectory()) {
			if (entry.name === "test") continue;
			out.push(...(await collectPng(base, child)));
		} else if (entry.name.endsWith(".png")) {
			out.push(child);
		}
	}
	return out;
}

const files = (await collectPng(dir)).sort();
if (!files.length) {
	console.log("没有 PNG 可转换");
	process.exit(0);
}

let before = 0;
let after = 0;
let done = 0;
const failed = [];

console.log(`${values.dry ? "试算" : "转换"} ${files.length} 张，质量 ${quality}`);

for (const file of files) {
	const source = resolve(dir, file);
	await mkdir(dirname(source), { recursive: true }).catch(() => {});
	const sourceStat = await stat(source);
	before += sourceStat.size;
	if (values.dry) continue;

	const target = resolve(dir, file.replace(/\.png$/, ".webp"));
	// 允许覆盖：重跑本脚本应当是幂等的。宽高传 0 表示按另一边等比缩放
	const args = ["-q", quality, "-quiet", "-resize", String(longEdgeFor(file)), "0", "-o", target, source];
	try {
		await run("cwebp", args);
		const targetStat = await stat(target);
		after += targetStat.size;
		await unlink(source);
		done += 1;
	} catch (error) {
		failed.push(`${file}: ${error.message.split("\n")[0]}`);
	}
}

if (values.dry) {
	console.log(`  当前 PNG 合计 ${(before / 1024 / 1024).toFixed(1)}MB`);
	process.exit(0);
}

// 清单里的 file 字段跟着改成 .webp，否则 build-art-map.mjs 会认为文件已丢失
const manifestPath = resolve(dir, "manifest.json");
if (existsSync(manifestPath)) {
	const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
	let renamed = 0;
	for (const klass of Object.values(manifest.classes || {})) {
		for (const record of Object.values(klass.assets || {})) {
			if (record.file && record.file.endsWith(".png")) {
				const webp = record.file.replace(/\.png$/, ".webp");
				if (existsSync(resolve(dir, webp))) {
					record.file = webp;
					renamed += 1;
				}
			}
		}
	}
	await writeFile(manifestPath, `${JSON.stringify(manifest, null, "\t")}\n`);
	console.log(`  清单更新 ${renamed} 条 file 字段`);
}

console.log(`完成 ${done} 张：${(before / 1024 / 1024).toFixed(1)}MB → ${(after / 1024 / 1024).toFixed(1)}MB`);
if (failed.length) {
	console.log(`失败 ${failed.length} 张：`);
	for (const line of failed.slice(0, 10)) console.log(`  · ${line}`);
	process.exitCode = 1;
}
