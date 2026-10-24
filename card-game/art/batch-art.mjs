#!/usr/bin/env node
/**
 * 卡牌美术批量生成（英雄 / 技能 / 装备）
 *
 * 按 style-system.md 的构图契约出图。三种类别共用一条流水线，
 * 保持"排队 → 轮询 → 回写清单"的结构，GPU 不会因为等本地 IO 而空转。
 *
 *   node card-game/art/batch-art.mjs                          # 三类全部，按 英雄→技能→装备
 *   node card-game/art/batch-art.mjs --class heroes --limit 20
 *   node card-game/art/batch-art.mjs --class abilities --only axe
 *   node card-game/art/batch-art.mjs --dry                    # 只打印计划，不入队
 *
 * 断点续做：图片存在即跳过，manifest 记录每张的 seed / prompt_id / 状态。
 *
 * 产物：
 *   generated/card-v2/hero-<slug>.png
 *   generated/card-v2/ability-<heroSlug>-<序号>.png
 *   generated/card-v2/item-<key>.png
 *   generated/card-v2/manifest.json
 */

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { basename, dirname } from "node:path";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { parseArgs } from "node:util";
import { buildHeroAnchors, NEGATIVE } from "./hero-anchors.mjs";
import {
	abilityPrompt,
	createPlaceholderProbe,
	heroPrompt,
	itemPrompt,
	itemSlug,
	recipeScrollPrompt,
	loadContent,
	NEGATIVE_ICON,
	slugOf,
} from "./art-prompts.mjs";

const { values } = parseArgs({
	options: {
		host: { type: "string", default: "http://127.0.0.1:8188" },
		out: { type: "string", default: "card-game/art/generated/card-v2" },
		class: { type: "string", default: "all" },
		only: { type: "string" },
		limit: { type: "string" },
		window: { type: "string", default: "3" },
		init: { type: "string" },
		denoise: { type: "string", default: "0.6" },
		"base-seed": { type: "string", default: "20261023" },
		force: { type: "boolean", default: false },
		dry: { type: "boolean", default: false },
	},
});

const host = values.host.replace(/\/$/, "");
const outDir = resolve(values.out);
const windowSize = Math.max(1, Number(values.window) || 3);
const baseSeed = Number(values["base-seed"]) || 20261023;

// 三类资产分目录存放：一个目录里堆一千多个文件既不好翻，也不好按类打包
const CLASSES = {
	heroes: { width: 768, height: 512, label: "英雄", dir: "heroes" },
	abilities: { width: 512, height: 512, label: "技能", dir: "abilities" },
	items: { width: 512, height: 512, label: "装备", dir: "items" },
};

// ---------------------------------------------------------------- 素材清单

const contentRoot = resolve(import.meta.dirname, "..");
const { heroes, items } = loadContent(contentRoot);
// 官方图标里混着一张占位图（DOTA2 logo）：拿它垫图会画出 logo 和伪中文
const isPlaceholder = createPlaceholderProbe(contentRoot);
const meta = Object.fromEntries(
	heroes.map((h) => [slugOf(h.nameEn), { name: h.name, attr: h.attr, attack: h.attack }]),
);
const anchors = buildHeroAnchors(meta);
const anchorBySlug = new Map(anchors.map((a) => [a.slug, a]));

// 数据里有、锚点表里没有的英雄：明确跳过并报出来，绝不静默出一张糊图
const heroSlugs = new Set(heroes.map((h) => slugOf(h.nameEn)));
const missing = heroes.filter((h) => !anchorBySlug.has(slugOf(h.nameEn)));
const extra = anchors.filter((a) => !heroSlugs.has(a.slug));
if (extra.length) {
	throw new Error(`锚点表里有数据表没有的英雄：${extra.map((a) => a.slug).join("、")}`);
}

const TASKS = {
	heroes: heroes
		.filter((h) => anchorBySlug.has(slugOf(h.nameEn)))
		.map((h) => {
			const anchor = anchorBySlug.get(slugOf(h.nameEn));
			return {
				klass: "heroes",
				key: anchor.slug,
				file: `${CLASSES.heroes.dir}/hero-${anchor.slug}.png`,
				prompt: heroPrompt(anchor),
				negative: NEGATIVE,
				meta: { name: h.name, nameEn: h.nameEn, attr: h.attr },
			};
		}),
	abilities: heroes.flatMap((h) => {
		const slug = slugOf(h.nameEn);
		const anchor = anchorBySlug.get(slug);
		if (!anchor) return [];
		// 序号必须用原始下标：文件名 ability-<slug>-<序号> 要和数据表里技能顺序一致，
		// 所以先带下标建任务，再剔除占位图来源的那些
		return (h.abilities || [])
			.map((ability, index) => ({
				klass: "abilities",
				// 官方图标是占位图的技能没法垫图（会把 logo 重画一遍），交给兜底脚本
				skip: isPlaceholder(ability.img),
				init: ability.img,
				key: `${slug}-${index + 1}`,
				file: `${CLASSES.abilities.dir}/ability-${slug}-${index + 1}.png`,
				prompt: abilityPrompt({
					heroName: h.name,
					name: ability.name,
					desc: ability.desc,
					isUltimate: ability.isUltimate,
					palette: anchor.palette,
				}),
				negative: NEGATIVE_ICON,
				meta: {
					name: ability.name,
					abilityId: ability.id,
					hero: h.name,
					heroSlug: slug,
					index: index + 1,
				},
			}))
			.filter((task) => !task.skip);
	}),
	items: [
		...items
		.filter((item) => item.name && item.key && !isPlaceholder(item.img))
		.map((item) => ({
			klass: "items",
			init: item.img,
			key: itemSlug(item.key),
			file: `${CLASSES.items.dir}/item-${itemSlug(item.key)}.png`,
			prompt: itemPrompt(item),
			negative: NEGATIVE_ICON,
			meta: { name: item.name, key: item.key, cost: item.cost, group: item.group || item.sectionLabel || "" },
		})),
		// 全部「图纸」共用这一张卷轴图，没有可垫的官方图标，只能文生图
		{
			klass: "items",
			init: null,
			key: "recipe-scroll",
			file: `${CLASSES.items.dir}/item-recipe-scroll.png`,
			prompt: recipeScrollPrompt(),
			negative: NEGATIVE_ICON,
			meta: { name: "图纸", key: "recipe-scroll", cost: 0, group: "合成图纸", synthetic: true },
		},
	],
};

// ---------------------------------------------------------------- ComfyUI

function seedFor(key) {
	// FNV-1a：同一个 slug 每次得到同一个 seed，重跑结果可复现
	let hash = 2166136261;
	for (let i = 0; i < key.length; i += 1) {
		hash ^= key.charCodeAt(i);
		hash = Math.imul(hash, 16777619);
	}
	return (baseSeed + (hash >>> 0)) % 2147483647;
}

function buildWorkflow(task, initImage) {
	const { width, height } = CLASSES[task.klass];
	// 垫图只给技能与装备：官方图标本身就是平面符号，结构可以借用；
	// 英雄立绘是 3D 渲染，垫进去会把风格带回塑料感，所以英雄一律纯文生图。
	const guide = initImage
		? {
				"11": { class_type: "LoadImage", inputs: { image: initImage } },
				"12": {
					class_type: "ImageScale",
					inputs: { image: ["11", 0], upscale_method: "lanczos", width, height, crop: "center" },
				},
				"13": { class_type: "VAEEncode", inputs: { pixels: ["12", 0], vae: ["3", 0] } },
			}
		: {};
	return {
		...guide,
		"1": {
			class_type: "UNETLoader",
			inputs: { unet_name: "z_image_turbo_int8_convrot.safetensors", weight_dtype: "default" },
		},
		"2": {
			class_type: "CLIPLoader",
			inputs: { clip_name: "qwen_3_4b_fp8_mixed.safetensors", type: "stable_diffusion", device: "default" },
		},
		"3": { class_type: "VAELoader", inputs: { vae_name: "ae.safetensors" } },
		"4": { class_type: "CLIPTextEncode", inputs: { clip: ["2", 0], text: task.prompt } },
		"5": { class_type: "CLIPTextEncode", inputs: { clip: ["2", 0], text: task.negative } },
		"7": { class_type: "ModelSamplingAuraFlow", inputs: { model: ["1", 0], shift: 3.0, sampling: "flow" } },
		"8": {
			class_type: "KSampler",
			inputs: {
				model: ["7", 0],
				seed: seedFor(task.key),
				steps: 8,
				cfg: 1.0,
				sampler_name: "euler",
				scheduler: "simple",
				positive: ["4", 0],
				negative: ["5", 0],
				latent_image: initImage ? ["13", 0] : ["6", 0],
				denoise: initImage ? Number(values.denoise) : 1,
			},
		},
		"6": { class_type: "EmptySD3LatentImage", inputs: { width, height, batch_size: 1 } },
		"9": { class_type: "VAEDecode", inputs: { samples: ["8", 0], vae: ["3", 0] } },
		"10": {
			class_type: "SaveImage",
			inputs: { images: ["9", 0], filename_prefix: `card-game/${task.file.replace(/\.png$/, "")}` },
		},
	};
}

async function api(path, init) {
	const res = await fetch(`${host}${path}`, init);
	if (!res.ok) {
		const body = await res.text();
		const error = new Error(`${path} -> ${res.status} ${body.slice(0, 120)}`);
		error.status = res.status;
		throw error;
	}
	return res;
}

/**
 * 网络与服务端的抖动不该被当成"这张图生不出来"。
 * ComfyUI 在中断任务后短暂会对 /upload/image 返 500，重试一次就好了。
 */
async function withRetry(label, fn, tries = 3) {
	let last;
	for (let attempt = 1; attempt <= tries; attempt += 1) {
		try {
			return await fn();
		} catch (error) {
			last = error;
			// 4xx 是工作流本身的问题，重试没有意义
			if (error.status && error.status >= 400 && error.status < 500) break;
			if (attempt < tries) {
				console.log(`  ↻ ${label} 第 ${attempt} 次失败，${attempt * 2}s 后重试：${String(error.message).slice(0, 80)}`);
				await new Promise((r) => setTimeout(r, attempt * 2000));
			}
		}
	}
	throw last;
}

/** 把本地垫图传给 ComfyUI，返回 LoadImage 可用的名字 */
async function uploadInit(task) {
	const source = resolve(import.meta.dirname, "..", task.init.replace(/^\.\//, ""));
	const buf = await readFile(source);
	const form = new FormData();
	// 只能传文件名：带子目录会让 ComfyUI 往 input/items/ 写，而那个目录不存在
	form.append("image", new Blob([buf]), basename(task.file));
	form.append("overwrite", "true");
	const res = await api("/upload/image", { method: "POST", body: form });
	const json = await res.json();
	return json.subfolder ? `${json.subfolder}/${json.name}` : json.name;
}

async function queue(task, initImage) {
	const res = await api("/prompt", {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify({ prompt: buildWorkflow(task, initImage), client_id: `card-game-${task.key}` }),
	});
	const json = await res.json();
	if (json.node_errors && Object.keys(json.node_errors).length) {
		throw new Error(`ComfyUI 拒绝工作流：${JSON.stringify(json.node_errors)}`);
	}
	return json.prompt_id;
}

async function waitDownload(task, promptId, timeoutMs = 420_000) {
	const startedAt = Date.now();
	while (Date.now() - startedAt < timeoutMs) {
		await new Promise((r) => setTimeout(r, 2000));
		const history = await (await api(`/history/${promptId}`)).json();
		const record = history[promptId];
		if (!record) continue;
		if (record.status?.status_str === "error") throw new Error("ComfyUI 执行失败");
		const image = record.outputs?.["10"]?.images?.[0];
		if (!image) continue;
		const qs = new URLSearchParams({ filename: image.filename, subfolder: image.subfolder || "", type: image.type });
		const buf = Buffer.from(await (await api(`/view?${qs}`)).arrayBuffer());
		const dest = resolve(outDir, task.file);
		await mkdir(dirname(dest), { recursive: true });
		await writeFile(dest, buf);
		return buf.length;
	}
	throw new Error(`等待超时（${Math.round(timeoutMs / 1000)}s）`);
}

// ---------------------------------------------------------------- 主流程

await mkdir(outDir, { recursive: true });

const wanted = values.class === "all" ? Object.keys(CLASSES) : [values.class];
for (const klass of wanted) {
	if (!CLASSES[klass]) throw new Error(`--class 只支持 hero/ability/item 或 all，收到 ${klass}`);
}

const manifestPath = resolve(outDir, "manifest.json");
let manifest = { generatedAt: null, model: "z_image_turbo_int8_convrot", classes: {} };
try {
	manifest = JSON.parse(await readFile(manifestPath, "utf8"));
} catch {
	// 首次运行
}
manifest.classes = manifest.classes || {};
// 兼容上一版只写了 heroes 的清单
if (manifest.heroes && !manifest.classes.heroes) manifest.classes.heroes = { size: [768, 512], assets: manifest.heroes };
delete manifest.heroes;
for (const klass of Object.keys(CLASSES)) {
	manifest.classes[klass] = manifest.classes[klass] || { size: [CLASSES[klass].width, CLASSES[klass].height], assets: {} };
	manifest.classes[klass].assets = manifest.classes[klass].assets || {};
}

const only = values.only ? new Set(values.only.split(",").map((s) => s.trim()).filter(Boolean)) : null;
const initClasses = new Set(
	(values.init || "")
		.split(",")
		.map((s) => s.trim())
		.filter(Boolean),
);
for (const klass of initClasses) {
	if (!CLASSES[klass]) throw new Error(`--init 只支持 ${Object.keys(CLASSES).join("/")}`);
}
if (initClasses.size) console.log(`图生图：${[...initClasses].join("、")}，denoise=${values.denoise}`);

for (const klass of wanted) {
	let todo = TASKS[klass];
	if (only) todo = todo.filter((t) => only.has(t.key) || only.has(t.meta.name) || only.has(t.meta.heroSlug));
	if (values.limit) todo = todo.slice(0, Number(values.limit));
	// 三种情况都算「已有」：分目录后的新路径、迁移前的平铺路径、以及优化后的 .webp
	const has = (task) =>
		[task.file, basename(task.file)].some((relative) =>
			[relative, relative.replace(/\.png$/, ".webp")].some((candidate) => existsSync(resolve(outDir, candidate))),
		);
	if (!values.force) todo = todo.filter((t) => !has(t));

	const total = TASKS[klass].length;
	const done = TASKS[klass].filter(has).length;
	const label = CLASSES[klass].label;

	if (!todo.length) {
		console.log(`[${label}] ${done}/${total} 已就绪，无需生成`);
		continue;
	}

	console.log(`[${label}] ${done}/${total} 已就绪，本次入队 ${todo.length} 张`);
	if (values.dry) {
		for (const task of todo.slice(0, 5)) console.log(`  · ${task.file}\n    ${task.prompt.split("\n")[0]}`);
		if (todo.length > 5) console.log(`  … 另有 ${todo.length - 5} 张`);
		continue;
	}

	let cursor = 0;
	let ok = 0;
	let consecutiveFailures = 0;
	let aborted = false;
	const failed = [];
	const startedAt = Date.now();

	const pump = async () => {
		while (cursor < todo.length && !aborted) {
			const task = todo[cursor];
			cursor += 1;
			const t0 = Date.now();
			try {
				const initImage = initClasses.has(klass) && task.init ? await withRetry("上传垫图", () => uploadInit(task)) : null;
				const promptId = await withRetry("入队", () => queue(task, initImage));
				const bytes = await waitDownload(task, promptId);
				const seconds = Math.round((Date.now() - t0) / 1000);
				manifest.classes[klass].assets[task.key] = {
					...task.meta,
					file: task.file,
					seed: seedFor(task.key),
					promptId,
					bytes,
					seconds,
					status: "ok",
				};
				ok += 1;
				consecutiveFailures = 0;
				const elapsed = Math.round((Date.now() - startedAt) / 1000);
				const eta = Math.round((elapsed / ok) * (todo.length - ok));
				console.log(
					`  ✓ ${task.file}  ${(bytes / 1024).toFixed(0)}KB  ${seconds}s  [${ok}/${todo.length}]  剩余约 ${Math.round(eta / 60)} 分钟`,
				);
			} catch (error) {
				manifest.classes[klass].assets[task.key] = { ...task.meta, file: task.file, status: "failed", error: String(error) };
				failed.push(task.file);
				consecutiveFailures += 1;
				console.log(`  ✗ ${task.file}  ${error}`);
				// 连续失败说明服务端出了问题，继续跑只会把剩下的任务全标成失败
				if (consecutiveFailures >= 5) {
					aborted = true;
					console.log(`  ! 连续 ${consecutiveFailures} 张失败，停止本次运行。修好服务后重跑同一条命令即可续做。`);
				}
			}
			if (ok % 5 === 0) await saveManifest();
		}
	};

	const saveManifest = async () => {
		manifest.generatedAt = new Date().toISOString();
		await writeFile(manifestPath, `${JSON.stringify(manifest, null, "\t")}\n`);
	};

	await Promise.all(Array.from({ length: Math.min(windowSize, todo.length) }, pump));
	await saveManifest();

	const minutes = ((Date.now() - startedAt) / 60000).toFixed(1);
	console.log(`[${label}] 完成 ${ok} 张，失败 ${failed.length} 张，用时 ${minutes} 分钟${aborted ? "（已熔断）" : ""}`);
	if (failed.length) console.log(`  失败：${failed.join(", ")}（重跑同一条命令即可续做）`);
}

if (missing.length) {
	console.log(`\n未写锚点，已跳过 ${missing.length} 位：${missing.map((h) => h.name).join("、")}`);
}
