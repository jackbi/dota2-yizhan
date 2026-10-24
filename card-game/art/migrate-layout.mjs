#!/usr/bin/env node
/**
 * 把平铺的美术产物迁移到分类子目录
 *
 *   node card-game/art/migrate-layout.mjs --dry
 *   node card-game/art/migrate-layout.mjs
 *
 * 早期产物全堆在 generated/card-v2/ 一层，一千多个文件既不好翻也不好按类打包。
 * 现在按 heroes/ abilities/ items/ 分开；本脚本负责把旧文件挪进去，并把
 * manifest.json 里的 file 字段改成带目录的相对路径。
 *
 * 幂等：已经迁过的文件不会被再动，可以反复跑。
 *
 * 注意：**不要在 batch-art 运行期间跑**。batch-art 会把整份清单读进内存，
 * 每 5 张成功就整体写回一次；它手里的 file 字段还是迁移前的平铺路径，
 * 会把这里修好的结果覆盖掉。要么等它跑完，要么先停掉再迁移。
 */

import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, rename, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { parseArgs } from "node:util";

const { values } = parseArgs({
	options: {
		out: { type: "string", default: "card-game/art/generated/card-v2" },
		dry: { type: "boolean", default: false },
	},
});

const outDir = resolve(values.out);

const CLASSES = [
	{ prefix: "hero-", dir: "heroes" },
	{ prefix: "ability-", dir: "abilities" },
	{ prefix: "item-", dir: "items" },
];

function classOf(file) {
	return CLASSES.find(({ prefix }) => file.startsWith(prefix))?.dir || null;
}

// ---------------------------------------------------------------- 挪文件

const entries = await readdir(outDir);
const flat = entries.filter((file) => /\.(png|webp)$/.test(file) && classOf(file));

let moved = 0;
for (const file of flat) {
	const dir = classOf(file);
	const targetDir = resolve(outDir, dir);
	const target = resolve(targetDir, file);
	if (existsSync(target)) {
		console.log(`  跳过 ${file}：${dir}/ 下已有同名文件`);
		continue;
	}
	if (!values.dry) {
		await mkdir(targetDir, { recursive: true });
		await rename(resolve(outDir, file), target);
	}
	moved += 1;
}

console.log(`${values.dry ? "试算" : "迁移"}：把 ${moved} 个文件移进分类目录`);

// ---------------------------------------------------------------- 修清单

const manifestPath = resolve(outDir, "manifest.json");
if (!existsSync(manifestPath)) {
	console.log("没有 manifest.json，跳过清单修正");
	process.exit(0);
}

const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
let fixed = 0;
for (const [klass, record] of Object.entries(manifest.classes || {})) {
	const dir = CLASSES.find((entry) => entry.dir === klass)?.dir || klass;
	for (const asset of Object.values(record.assets || {})) {
		if (!asset.file || asset.file.includes("/")) continue;
		asset.file = `${dir}/${asset.file}`;
		fixed += 1;
	}
}

if (fixed && !values.dry) {
	manifest.generatedAt = new Date().toISOString();
	await writeFile(manifestPath, `${JSON.stringify(manifest, null, "\t")}\n`);
}
console.log(`清单：修正 ${fixed} 条 file 字段`);

// 统计最终目录结构
if (!values.dry) {
	for (const { dir } of CLASSES) {
		const targetDir = resolve(outDir, dir);
		if (!existsSync(targetDir)) continue;
		const files = (await readdir(targetDir)).filter((f) => /\.(png|webp)$/.test(f));
		console.log(`  ${dir}/  ${files.length} 个文件`);
	}
}
