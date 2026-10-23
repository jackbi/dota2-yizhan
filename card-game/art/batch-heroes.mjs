#!/usr/bin/env node
/**
 * 英雄卡插画批量生成
 *
 * 按 style-system.md §1.1 的构图契约生成 768×512 半身卡插画。
 * 先全部入队再轮询，GPU 不会因为等本地 IO 而空转。
 *
 *   node card-game/art/batch-heroes.mjs                 # 全部
 *   node card-game/art/batch-heroes.mjs --only axe,lina # 指定
 *   node card-game/art/batch-heroes.mjs --limit 3       # 前 N 个
 *   node card-game/art/batch-heroes.mjs --force         # 已存在也重画
 *
 * 产物：
 *   generated/card-v2/hero-<slug>.png
 *   generated/card-v2/manifest.json   记录 slug / seed / prompt_id / 状态
 */

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { parseArgs } from "node:util";
import { HERO_ANCHORS, NEGATIVE } from "./hero-anchors.mjs";

const { values } = parseArgs({
	options: {
		host: { type: "string", default: "http://127.0.0.1:8188" },
		out: { type: "string", default: "card-game/art/generated/card-v2" },
		only: { type: "string" },
		limit: { type: "string" },
		force: { type: "boolean", default: false },
		seed: { type: "string", default: "20261023" },
		newest: { type: "boolean", default: false },
	},
});

const host = values.host.replace(/\/$/, "");
const outDir = resolve(values.out);
const width = 768;
const height = 512;

async function api(path, init) {
	const res = await fetch(`${host}${path}`, init);
	if (!res.ok) throw new Error(`${path} -> ${res.status} ${await res.text()}`);
	return res;
}

function buildPrompt(hero) {
	// 结构与 style-system.md §3 的模板一一对应，改模板时同步改这里
	return `卡牌游戏英雄卡插画，半身像，头部到腰。
角色是 Q 版${hero.name}：2.5 头身，大头、圆肩、短粗手臂，头部占画面高度约一半，约 3:2 横幅构图。
必须保留三个身份符号：
① ${hero.head}
② ${hero.prop}。${hero.propVisible}
③ ${hero.palette}
姿势：${hero.pose}。
背景：极其干净的柔和渐变——${hero.backdrop}。不要树林、不要风景、不要远景、不要建筑。
画风：1980-90 年代日本手绘奇幻动画，水彩与水粉，干净深棕墨线，柔和赛璐璐阴影，纸张颗粒。
硬性要求：大色块、低细节密度、剪影清晰、标志物是认真画出来的立体物件而不是扁平贴纸，
主体居中并留出安全边距，头部不被裁切，缩小到 148 像素宽仍能认出是谁。`;
}

function buildWorkflow(hero, seed) {
	return {
		"1": {
			class_type: "UNETLoader",
			inputs: { unet_name: "z_image_turbo_int8_convrot.safetensors", weight_dtype: "default" },
		},
		"2": {
			class_type: "CLIPLoader",
			inputs: { clip_name: "qwen_3_4b_fp8_mixed.safetensors", type: "stable_diffusion", device: "default" },
		},
		"3": { class_type: "VAELoader", inputs: { vae_name: "ae.safetensors" } },
		"4": { class_type: "CLIPTextEncode", inputs: { clip: ["2", 0], text: buildPrompt(hero) } },
		"5": { class_type: "CLIPTextEncode", inputs: { clip: ["2", 0], text: NEGATIVE } },
		"7": { class_type: "ModelSamplingAuraFlow", inputs: { model: ["1", 0], shift: 3.0, sampling: "flow" } },
		"8": {
			class_type: "KSampler",
			inputs: {
				model: ["7", 0],
				seed,
				steps: 8,
				cfg: 1.0,
				sampler_name: "euler",
				scheduler: "simple",
				positive: ["4", 0],
				negative: ["5", 0],
				latent_image: ["6", 0],
				denoise: 1,
			},
		},
		"6": { class_type: "EmptySD3LatentImage", inputs: { width, height, batch_size: 1 } },
		"9": { class_type: "VAEDecode", inputs: { samples: ["8", 0], vae: ["3", 0] } },
		"10": {
			class_type: "SaveImage",
			inputs: { images: ["9", 0], filename_prefix: `card-game/hero-${hero.slug}` },
		},
	};
}

async function queue(hero) {
	const seed = Number(values.seed);
	const res = await api("/prompt", {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify({ prompt: buildWorkflow(hero, seed), client_id: `card-game-heroes-${hero.slug}` }),
	});
	const json = await res.json();
	if (json.node_errors && Object.keys(json.node_errors).length) {
		throw new Error(`ComfyUI 拒绝工作流：${JSON.stringify(json.node_errors)}`);
	}
	return { promptId: json.prompt_id, seed };
}

async function waitDownload(hero, promptId, timeoutMs = 420_000) {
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
		const dest = resolve(outDir, `hero-${hero.slug}.png`);
		await writeFile(dest, buf);
		return { file: `hero-${hero.slug}.png`, bytes: buf.length, remote: image.filename };
	}
	throw new Error(`等待超时（${Math.round(timeoutMs / 1000)}s）`);
}

// ---------------------------------------------------------------- 主流程

await mkdir(outDir, { recursive: true });

let heroes = HERO_ANCHORS;
if (values.only) {
	const wanted = new Set(values.only.split(",").map((s) => s.trim()).filter(Boolean));
	heroes = heroes.filter((h) => wanted.has(h.slug) || wanted.has(h.name));
}
if (values.limit) heroes = heroes.slice(0, Number(values.limit));

const manifestPath = resolve(outDir, "manifest.json");
let manifest = { generatedAt: null, model: "z_image_turbo_int8_convrot", size: [width, height], heroes: {} };
try {
	manifest = JSON.parse(await readFile(manifestPath, "utf8"));
} catch {
	// 首次运行，用默认骨架
}
manifest.heroes = manifest.heroes || {};

const todo = heroes.filter((h) => values.force || !existsSync(resolve(outDir, `hero-${h.slug}.png`)));
if (todo.length === 0) {
	console.log("没有需要生成的英雄（加 --force 重画）");
	process.exit(0);
}

console.log(`入队 ${todo.length} 位英雄：${todo.map((h) => h.name).join("、")}`);

const queued = [];
for (const hero of todo) {
	const { promptId, seed } = await queue(hero);
	queued.push({ hero, promptId, seed });
	process.stdout.write(`  ↑ ${hero.name} ${promptId.slice(0, 8)}\n`);
}

let ok = 0;
const fail = [];
for (const { hero, promptId, seed } of queued) {
	try {
		const out = await waitDownload(hero, promptId);
		manifest.heroes[hero.slug] = {
			name: hero.name,
			attr: hero.attr,
			seed,
			promptId,
			file: out.file,
			bytes: out.bytes,
			status: "ok",
		};
		ok += 1;
		process.stdout.write(`  ✓ ${hero.name}  ${(out.bytes / 1024).toFixed(0)}KB\n`);
	} catch (error) {
		manifest.heroes[hero.slug] = { name: hero.name, seed, promptId, status: "failed", error: String(error) };
		fail.push(hero.slug);
		process.stdout.write(`  ✗ ${hero.name}  ${error}\n`);
	}
}

manifest.generatedAt = new Date().toISOString();
await writeFile(manifestPath, `${JSON.stringify(manifest, null, "\t")}\n`);

console.log(`\n完成：${ok} 成功，${fail.length} 失败`);
if (fail.length) {
	console.log(`失败列表：${fail.join(", ")}（重跑同一条命令即可续做）`);
	process.exitCode = 1;
}
