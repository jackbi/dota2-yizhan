#!/usr/bin/env node
/**
 * 算 4:3 选人框的纵向裁切焦点
 *
 *   node card-game/art/build-crop-focus.mjs
 *   → card-game/art/generated/card-v2/crop-focus.css
 *
 * 问题：卡牌插画是 3:2，选人界面的框是 4:3。`object-fit: cover` 要在纵向
 * 裁掉约 11%，用同一个 object-position 硬套，头贴着画面顶边的英雄（比如角很长的）
 * 会被切掉一点点；而人物偏下的又会上下都紧。
 *
 * 做法：把每张图缩成 64×64 灰度，逐行算横向极差——纯渐变背景的极差很小，
 * 人物所在行的极差很大，由此得到人物在画面里的上下边界，再反解出
 * 能完整包住人物的 object-position。
 *
 * 只对真正需要的英雄输出覆盖规则；大多数用 cards-v2.css 里的统一值即可。
 */

import { existsSync } from "node:fs";
import { readdir, unlink, writeFile } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { resolve } from "node:path";

const run = promisify(execFile);

const outDir = resolve("card-game/art/generated/card-v2");
const cssPath = resolve(outDir, "crop-focus.css");

// 卡牌插画 3:2，选人框 4:3 → 纵向可见比例
const VISIBLE = 4 / 3 / (3 / 2);
const CROP = 1 - VISIBLE;

async function rowsOf(path) {
	const { stdout } = await run(
		"ffmpeg",
		["-v", "error", "-i", path, "-vf", "scale=64:64", "-f", "rawvideo", "-pix_fmt", "gray", "-"],
		{ encoding: "buffer", maxBuffer: 1 << 20 },
	);
	if (stdout.length !== 64 * 64) return null;

	// 逐行求横向标准差：纯渐变背景很平，人物所在行起伏大。
	// 用标准差而不是极差，避免背景上的一两个噪点把阈值顶起来。
	const spread = [];
	for (let y = 0; y < 64; y += 1) {
		let sum = 0;
		let sumSq = 0;
		for (let x = 0; x < 64; x += 1) {
			const v = stdout[y * 64 + x];
			sum += v;
			sumSq += v * v;
		}
		const mean = sum / 64;
		spread.push(Math.sqrt(Math.max(0, sumSq / 64 - mean * mean)));
	}

	// 背景基线取顶部三行：绝大多数构图里头部上方都还有一点留白
	const baseline = (spread[0] + spread[1] + spread[2]) / 3;
	const threshold = Math.max(baseline * 1.9, baseline + 6, 7);
	const top = spread.findIndex((v) => v >= threshold);
	if (top < 0) return null;
	return { top: top / 64, spread };
}

const heroDir = resolve(outDir, "heroes");
const scanDir = existsSync(heroDir) ? heroDir : outDir;
const files = (await readdir(scanDir)).filter((f) => /^hero-.*\.(webp|png)$/.test(f));
if (!files.length) {
	console.error("还没有英雄立绘");
	process.exit(1);
}

// 每张只取一个后缀（优化后会同时存在 png 与 webp 的过渡期，优先 webp）
const bySlug = new Map();
for (const file of files) {
	const slug = file.replace(/^hero-/, "").replace(/\.(webp|png)$/, "");
	const current = bySlug.get(slug);
	if (!current || file.endsWith(".webp")) bySlug.set(slug, file);
}

const MARGIN = 0.01;
const DEFAULT_Y = 15;
const CROP_TOP_DEFAULT = CROP * (DEFAULT_Y / 100);
const rules = [];
const tops = [];
const stats = { ok: 0, need: 0, noSubject: 0 };
const noSubject = [];

for (const [slug, file] of [...bySlug.entries()].sort()) {
	const box = await rowsOf(resolve(scanDir, file));
	// 检测不到人物边界时按"头顶贴着画面顶边"处理：一分都不裁最安全
	const detected = box !== null;
	if (!detected) {
		stats.noSubject += 1;
		noSubject.push(slug);
	}
	const top = detected ? box.top : 0;
	tops.push(top);
	// 只需要保证人物头顶不被切：底边被裁掉本来就是半身构图的预期行为
	if (detected && top - MARGIN >= CROP_TOP_DEFAULT) {
		stats.ok += 1;
		continue;
	}
	const y = Math.round(Math.min(DEFAULT_Y, Math.max(0, ((top - MARGIN) / CROP) * 100)));
	rules.push({ slug, y, top });
	stats.need += 1;
}

const body = `/* 由 build-crop-focus.mjs 生成，不要手改。
 * 3:2 的卡牌插画放进 4:3 的选人框，纵向要裁掉约 ${(CROP * 100).toFixed(1)}%。
 * 这里只给"用统一值会把人物切到"的英雄单独指定纵向焦点，其余沿用 cards-v2.css。
 */
${rules.length ? `${rules
	.map(
		({ slug, y }) =>
			`.hero-portrait img[src*="hero-${slug}"],\n.hero-detail-portrait img[src*="hero-${slug}"] {\n\tobject-position: center ${y}%;\n}`,
	)
	.join("\n\n")}` : "/* 全部英雄用不分档的统一值即可，这里没有例外。 */"}
`;

if (rules.length) {
	await writeFile(cssPath, body);
} else if (existsSync(cssPath)) {
	await unlink(cssPath);
}

console.log(`英雄 ${bySlug.size} 张：统一 ${DEFAULT_Y}% 即可 ${stats.ok} 张，需要单独指定 ${stats.need} 张`);
if (stats.noSubject) console.log(`  识别不出人物边界的 ${stats.noSubject} 张（沿用统一值）：${noSubject.join("、")}`);
tops.sort((a, b) => a - b);
if (tops.length) {
	const at = (q) => (tops[Math.min(tops.length - 1, Math.floor(tops.length * q))] * 100).toFixed(0);
	console.log(`  人物头顶位置分布：最小 ${at(0)}%，中位 ${at(0.5)}%，最大 ${at(1)}%`);
}
if (rules.length) {
	console.log("需要单独指定纵深的：");
	for (const { slug, y, top } of rules) console.log(`  ${slug}  → ${y}%（头顶在 ${(top * 100).toFixed(0)}%）`);
}
console.log(rules.length ? `已写入 ${cssPath}` : `全部英雄用统一值即可，未生成覆盖文件`);
