import { promises as fs } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const CARD_GAME = path.resolve(SCRIPT_DIR, "..");
const DATA_DIR = path.join(CARD_GAME, "data");
const ASSET_DIR = path.join(CARD_GAME, "assets");
const PLACEHOLDER = path.join(ASSET_DIR, "placeholder.png");
const CONCURRENCY = 12;

async function readWindowData(filename, key) {
	const source = await fs.readFile(path.join(DATA_DIR, filename), "utf8");
	const context = { window: {} };
	vm.createContext(context);
	vm.runInContext(source, context);
	return { payload: context.window[key], source };
}

async function ensureDir(directory) {
	await fs.mkdir(directory, { recursive: true });
}

async function download(url, target) {
	if (!url || !/^https?:\/\//.test(url)) return false;
	try {
		const response = await fetch(url, {
			headers: {
				Accept: "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8",
				"User-Agent": "Mozilla/5.0 DotaCardGameAssetBuilder/1.0",
			},
			signal: AbortSignal.timeout(30_000),
		});
		if (!response.ok) return false;
		const buffer = Buffer.from(await response.arrayBuffer());
		if (buffer.length < 200) return false;
		await fs.writeFile(target, buffer);
		return true;
	} catch {
		return false;
	}
}

async function runQueue(tasks, label) {
	let cursor = 0;
	let complete = 0;
	let failed = 0;
	const total = tasks.length;
	async function worker() {
		while (cursor < total) {
			const index = cursor++;
			const task = tasks[index];
			const ok = await task();
			if (ok) complete += 1;
			else failed += 1;
			if ((complete + failed) % 50 === 0 || complete + failed === total) {
				process.stdout.write(`\r${label} ${complete + failed}/${total}  成功 ${complete}  跳过 ${failed}`);
			}
		}
	}
	await Promise.all(Array.from({ length: Math.min(CONCURRENCY, total) }, worker));
	process.stdout.write("\n");
	return { complete, failed };
}

function safeName(value) {
	return String(value).replace(/[^a-zA-Z0-9_-]/g, "_");
}

async function main() {
	const { payload: heroPayload } = await readWindowData("heroes.js", "DOTA_HEROES");
	const { payload: itemPayload } = await readWindowData("items.js", "DOTA_ITEMS");
	const heroDir = path.join(ASSET_DIR, "heroes");
	const abilityDir = path.join(ASSET_DIR, "abilities");
	const itemDir = path.join(ASSET_DIR, "items");
	await Promise.all([ensureDir(heroDir), ensureDir(abilityDir), ensureDir(itemDir)]);

	const heroTasks = [];
	for (const hero of heroPayload.heroes) {
		const crop = `./assets/heroes/hero-${hero.id}.png`;
		const full = `./assets/heroes/hero-${hero.id}-full.png`;
		heroTasks.push(async () => {
			const ok = await download(hero.imgCrop || hero.img, path.join(CARD_GAME, crop));
			if (!ok) await fs.copyFile(PLACEHOLDER, path.join(CARD_GAME, crop));
			hero.imgCrop = crop;
			return ok;
		});
		heroTasks.push(async () => {
			const ok = await download(hero.img || hero.imgCrop, path.join(CARD_GAME, full));
			if (!ok) await fs.copyFile(PLACEHOLDER, path.join(CARD_GAME, full));
			hero.img = full;
			return ok;
		});
	}

	const abilityGroups = new Map();
	for (const hero of heroPayload.heroes) {
		for (const ability of hero.abilities || []) {
			if (!ability.img) continue;
			const asset = `./assets/abilities/ability-${ability.id}.png`;
			const group = abilityGroups.get(asset) || { url: ability.img, abilities: [] };
			group.abilities.push(ability);
			abilityGroups.set(asset, group);
		}
	}
	const abilityTasks = [...abilityGroups].map(([asset, group]) => async () => {
		const ok = await download(group.url, path.join(CARD_GAME, asset));
		if (!ok) await fs.copyFile(PLACEHOLDER, path.join(CARD_GAME, asset));
		for (const ability of group.abilities) ability.img = asset;
		return ok;
	});

	const itemGroups = new Map();
	for (const item of itemPayload.items) {
		if (!item.img) continue;
		const asset = `./assets/items/item-${safeName(item.key)}.png`;
		const group = itemGroups.get(asset) || { url: item.img, items: [] };
		group.items.push(item);
		itemGroups.set(asset, group);
	}
	const itemTasks = [...itemGroups].map(([asset, group]) => async () => {
		const ok = await download(group.url, path.join(CARD_GAME, asset));
		if (!ok) await fs.copyFile(PLACEHOLDER, path.join(CARD_GAME, asset));
		for (const item of group.items) item.img = asset;
		return ok;
	});

	const heroes = await runQueue(heroTasks, "英雄立绘");
	const abilities = await runQueue(abilityTasks, "技能图标");
	const items = await runQueue(itemTasks, "装备图标");
	const localizedAt = new Date().toISOString();
	heroPayload.localizedAt = localizedAt;
	itemPayload.localizedAt = localizedAt;
	await Promise.all([
		fs.writeFile(
			path.join(DATA_DIR, "heroes.js"),
			`window.DOTA_HEROES = ${JSON.stringify(heroPayload)};\n`,
			"utf8",
		),
		fs.writeFile(
			path.join(DATA_DIR, "items.js"),
			`window.DOTA_ITEMS = ${JSON.stringify(itemPayload)};\n`,
			"utf8",
		),
	]);

	const report = {
		localizedAt,
		heroes,
		abilities,
		items,
	};
	await fs.writeFile(
		path.join(DATA_DIR, "asset-report.json"),
		`${JSON.stringify(report, null, 2)}\n`,
		"utf8",
	);
	console.log(
		`资源完成：英雄 ${heroes.complete}/${heroTasks.length}，技能 ${abilities.complete}/${abilityTasks.length}，装备 ${items.complete}/${itemTasks.length}`,
	);
}

await main();
