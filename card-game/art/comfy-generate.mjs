#!/usr/bin/env node

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { basename, dirname, resolve } from "node:path";
import { parseArgs } from "node:util";

const { values } = parseArgs({
	options: {
		job: { type: "string" },
		host: { type: "string", default: "http://127.0.0.1:8188" },
		out: { type: "string", default: "card-game/art/generated" },
	},
});

if (!values.job) {
	throw new Error("Usage: node card-game/art/comfy-generate.mjs --job <job.json> [--out <dir>]");
}

const jobPath = resolve(values.job);
const job = JSON.parse(await readFile(jobPath, "utf8"));
const outputDir = resolve(values.out, job.kind || "misc");
const host = values.host.replace(/\/$/, "");
const width = Number(job.width || 768);
const height = Number(job.height || 1024);
const seed = Number(job.seed ?? 42);
const steps = Number(job.steps || 8);
const denoise = Number(job.denoise ?? (job.reference ? 0.66 : 1));

await mkdir(outputDir, { recursive: true });

async function api(path, init) {
	const response = await fetch(`${host}${path}`, init);
	if (!response.ok) {
		throw new Error(`${path} failed: ${response.status} ${await response.text()}`);
	}
	return response;
}

async function uploadImage(reference, label = job.id) {
	const absolute = resolve(reference);
	const bytes = await readFile(absolute);
	const form = new FormData();
	form.append("image", new Blob([bytes]), `${label}-${basename(absolute)}`);
	form.append("overwrite", "true");
	const result = await (await api("/upload/image", { method: "POST", body: form })).json();
	return result.name;
}

const positive = job.prompt?.trim();
if (!positive) {
	throw new Error("Job prompt is empty");
}

const workflow = {
	"1": {
		class_type: "UNETLoader",
		inputs: {
			unet_name: job.model || "z_image_turbo_int8_convrot.safetensors",
			weight_dtype: "default",
		},
	},
	"2": {
		class_type: "CLIPLoader",
		inputs: {
			clip_name: job.clip || "qwen_3_4b_fp8_mixed.safetensors",
			type: "stable_diffusion",
			device: "default",
		},
	},
	"3": {
		class_type: "VAELoader",
		inputs: { vae_name: job.vae || "ae.safetensors" },
	},
	"4": {
		class_type: "CLIPTextEncode",
		inputs: { clip: ["2", 0], text: positive },
	},
	"5": {
		class_type: "CLIPTextEncode",
		inputs: {
			clip: ["2", 0],
			text:
				job.negative ||
				"文字，水印，logo，签名，原游戏截图，照片，写实皮肤，多余角色，多余武器，畸形手，多指，错误面具，低清晰度，模糊，过度锐化",
		},
	},
	"7": {
		class_type: "ModelSamplingAuraFlow",
		inputs: { model: ["1", 0], shift: 3.0, sampling: "flow" },
	},
	"8": {
		class_type: "KSampler",
		inputs: {
			model: ["7", 0],
			seed,
			steps,
			cfg: 1.0,
			sampler_name: job.sampler || "euler",
			scheduler: job.scheduler || "simple",
			positive: ["4", 0],
			negative: ["5", 0],
			latent_image: null,
			denoise,
		},
	},
	"9": {
		class_type: "VAEDecode",
		inputs: { samples: ["8", 0], vae: ["3", 0] },
	},
	"10": {
		class_type: "SaveImage",
		inputs: { images: ["9", 0], filename_prefix: `card-game/${job.id}` },
	},
};

if (job.reference) {
	const uploaded = await uploadImage(job.reference);
	workflow["6"] = {
		class_type: "LoadImage",
		inputs: { image: uploaded },
	};
	workflow["11"] = {
		class_type: "ImageScale",
		inputs: {
			image: ["6", 0],
			upscale_method: "lanczos",
			width,
			height,
			crop: job.crop || "center",
		},
	};
	workflow["12"] = {
		class_type: "VAEEncode",
		inputs: { pixels: ["11", 0], vae: ["3", 0] },
	};
	workflow["8"].inputs.latent_image = ["12", 0];
	if (job.mask) {
		const uploadedMask = await uploadImage(job.mask, `${job.id}-mask`);
		workflow["13"] = {
			class_type: "LoadImage",
			inputs: { image: uploadedMask },
		};
		workflow["14"] = {
			class_type: "ImageScale",
			inputs: {
				image: ["13", 0],
				upscale_method: "nearest-exact",
				width,
				height,
				crop: "disabled",
			},
		};
		workflow["15"] = {
			class_type: "ImageToMask",
			inputs: { image: ["14", 0], channel: "red" },
		};
		workflow["16"] = {
			class_type: "GrowMask",
			inputs: {
				mask: ["15", 0],
				expand: Number(job.maskExpand || 0),
				tapered_corners: true,
			},
		};
		workflow["17"] = {
			class_type: "SetLatentNoiseMask",
			inputs: { samples: ["12", 0], mask: ["16", 0] },
		};
		workflow["8"].inputs.latent_image = ["17", 0];
	}
} else {
	workflow["6"] = {
		class_type: "EmptySD3LatentImage",
		inputs: { width, height, batch_size: 1 },
	};
	workflow["8"].inputs.latent_image = ["6", 0];
}

const queue = await (
	await api("/prompt", {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify({
			prompt: workflow,
			client_id: `card-game-${job.id}`,
		}),
	})
).json();

if (queue.node_errors && Object.keys(queue.node_errors).length > 0) {
	throw new Error(`ComfyUI rejected workflow: ${JSON.stringify(queue.node_errors)}`);
}

const promptId = queue.prompt_id;
const startedAt = Date.now();
let record;

while (!record) {
	await new Promise((resolveWait) => setTimeout(resolveWait, 1500));
	const history = await (await api(`/history/${promptId}`)).json();
	record = history[promptId];
	if (Date.now() - startedAt > 20 * 60 * 1000) {
		throw new Error(`Timed out waiting for ComfyUI prompt ${promptId}`);
	}
}

if (record.status?.status_str !== "success") {
	throw new Error(`ComfyUI generation failed: ${JSON.stringify(record.status)}`);
}

const outputs = Object.values(record.outputs || {}).flatMap((node) => node.images || []);
if (outputs.length === 0) {
	throw new Error("ComfyUI finished without image output");
}

const saved = [];
for (const [index, image] of outputs.entries()) {
	const query = new URLSearchParams({
		filename: image.filename,
		subfolder: image.subfolder || "",
		type: image.type || "output",
	});
	const response = await api(`/view?${query}`);
	const suffix = outputs.length > 1 ? `-${index + 1}` : "";
	const target = resolve(outputDir, `${job.id}${suffix}.png`);
	await mkdir(dirname(target), { recursive: true });
	await writeFile(target, Buffer.from(await response.arrayBuffer()));
	saved.push(target);
}

await writeFile(
	resolve(outputDir, `${job.id}.json`),
	`${JSON.stringify(
		{
			job,
			promptId,
			workflow,
			outputs: saved,
			generatedAt: new Date().toISOString(),
		},
		null,
		2,
	)}\n`,
);

console.log(JSON.stringify({ promptId, outputs: saved }, null, 2));
