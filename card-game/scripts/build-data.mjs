import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const CARD_GAME = path.join(ROOT, 'card-game');
const HERO_LIST = path.join(ROOT, '.cache', 'heroes', 'list.json');
const ITEM_CATALOG = path.join(ROOT, '.cache', 'items', 'catalog.json');
const HERO_API = 'https://www.dota2.com.cn/datafeed/hero?hero_id=';
const HERO_LIMIT = 7;

const ATTRS = ['STR', 'AGI', 'INT', 'UNI'];
const ROLE_LABELS = ['核心', '辅助', '爆发', '控制', '打野', '耐久', '逃生', '推进', '先手'];

function cleanText(input) {
	return String(input || '')
		.replace(/<br\s*\/?>/gi, '\n')
		.replace(/<\/(p|div|h1|h2|h3|h4|li|ul|ol)>/gi, '\n')
		.replace(/<[^>]+>/g, '')
		.replace(/&nbsp;/g, ' ')
		.replace(/&amp;/g, '&')
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/[ \t]+/g, ' ')
		.replace(/\n{3,}/g, '\n\n')
		.trim();
}

function specialMap(abilities) {
	const map = new Map();
	for (const ability of abilities) {
		for (const value of ability.special_values || []) {
			const values =
				value.values_float?.length > 0
					? value.values_float
					: value.values_scepter?.length > 0
						? value.values_scepter
						: value.values_shard || [];
			if (value.name && values.length > 0 && !map.has(value.name)) {
				map.set(value.name, values[0]);
			}
		}
	}
	return map;
}

function resolveText(text, values) {
	let output = cleanText(text);
	output = output.replace(/\{s:([^}]+)\}/g, (_, key) => {
		const value = values.get(key);
		return value == null ? "?" : String(Math.round(value * 10) / 10);
	});
	output = output.replace(/%([a-zA-Z0-9_]+)%/g, (_, key) => {
		const value = values.get(key);
		return value == null ? "?" : String(Math.round(value * 10) / 10);
	});
	return output;
}

function abilitySnapshot(ability, values) {
	const cooldowns = ability.cooldowns || [];
	const manaCosts = ability.mana_costs || [];
	const damages = ability.damages || [];
	return {
		id: Number(ability.id) || 0,
		name: resLoc(ability.name_loc, ability.name),
		desc: resolveText(ability.desc_loc, values),
		img: ability.img || '',
		type: Number(ability.type) || 0,
		isUltimate: Number(ability.type) === 1,
		isInnate: Boolean(ability.is_inborn) || Boolean(ability.ability_is_innate),
		cooldown: Number(cooldowns.find((value) => Number(value) > 0) ?? cooldowns[0] ?? 0),
		manaCost: Number(manaCosts.find((value) => Number(value) > 0) ?? manaCosts[0] ?? 0),
		damage: Number(damages.find((value) => Number(value) > 0) ?? 0),
		duration: Number((ability.durations || []).find((value) => Number(value) > 0) ?? 0),
		targetTeam: Number(ability.target_team) || 0,
		targetType: Number(ability.target_type) || 0,
	};
}

function resLoc(chinese, fallback) {
	const value = String(chinese || '').trim();
	return value || String(fallback || '').trim();
}

function heroSnapshot(raw, listEntry) {
	const values = specialMap(raw.abilities || []);
	const roles = (raw.role_levels || [])
		.map((level, index) => ({ label: ROLE_LABELS[index], level: Number(level) || 0 }))
		.filter((role) => role.level > 0)
		.sort((a, b) => b.level - a.level);
	const abilities = (raw.abilities || [])
		.filter((ability) => ability.name_loc || ability.name)
		.map((ability) => abilitySnapshot(ability, values));
	const passive =
		abilities.find((ability) => ability.isInnate) ||
		abilities.find((ability) => ability.cooldown === 0 && ability.type === 0) ||
		null;

	return {
		id: Number(raw.id),
		name: resLoc(raw.name_loc, listEntry?.name),
		nameEn: resLoc(raw.name_english_loc, listEntry?.nameEn),
		attr: ATTRS[Number(raw.primary_attr)] || listEntry?.attr || 'UNI',
		complexity: Number(raw.complexity) || 1,
		roles,
		attack: Number(raw.attack_capability) === 2 ? 'ranged' : 'melee',
		img: raw.index_img || listEntry?.img || '',
		imgCrop: raw.crops_img || listEntry?.imgCrop || '',
		stats: {
			damageMin: Number(raw.damage_min) || 0,
			damageMax: Number(raw.damage_max) || 0,
			armor: Number(raw.armor) || 0,
			maxHealth: Number(raw.max_health) || 0,
			maxMana: Number(raw.max_mana) || 0,
			moveSpeed: Number(raw.movement_speed) || 0,
			attackRange: Number(raw.attack_range) || 0,
		},
		passive: passive
			? {
					name: passive.name,
					desc: passive.desc,
					img: passive.img,
				}
			: null,
		abilities,
	};
}

function itemSnapshot(entry) {
	const detail = entry.detail;
	return {
		key: entry.key,
		name: detail.nameLoc,
		nameEn: detail.nameEn,
		cost: Number(detail.cost) || 0,
		desc: cleanText(detail.desc),
		attrib: cleanText(detail.attrib),
		notes: cleanText(detail.notes),
		lore: cleanText(detail.lore),
		manaCost: detail.mc,
		cooldown: detail.cd,
		requirements: detail.requirements || [],
		img: detail.imgUrl,
		section: entry.section,
		sectionLabel: entry.sectionLabel,
		group: entry.group,
	};
}

async function mapLimit(items, limit, task) {
	const results = new Array(items.length);
	let cursor = 0;
	async function worker() {
		while (cursor < items.length) {
			const index = cursor++;
			results[index] = await task(items[index], index);
		}
	}
	await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
	return results;
}

async function fetchHero(hero, index, total) {
	const response = await fetch(`${HERO_API}${hero.id}`, {
		headers: { Accept: 'application/json' },
		signal: AbortSignal.timeout(30_000),
	});
	if (!response.ok) throw new Error(`${hero.name}: HTTP ${response.status}`);
	const payload = await response.json();
	const raw = payload?.result?.heroes;
	if (!raw) throw new Error(`${hero.name}: 官方接口没有返回英雄详情`);
	process.stdout.write(`\r读取英雄 ${index + 1}/${total}  ${hero.name.padEnd(8, ' ')}`);
	return heroSnapshot(raw, hero);
}

async function main() {
	const heroCache = JSON.parse(await fs.readFile(HERO_LIST, 'utf8'));
	const heroList = heroCache.heroes || [];
	if (heroList.length === 0) throw new Error('英雄列表为空');

	const heroes = await mapLimit(heroList, HERO_LIMIT, (hero, index) =>
		fetchHero(hero, index, heroList.length),
	);
	process.stdout.write('\n');
	heroes.sort((a, b) => a.id - b.id);

	const itemCache = JSON.parse(await fs.readFile(ITEM_CATALOG, 'utf8'));
	const itemEntries = Array.isArray(itemCache.sections)
		? []
		: [];
	const byKey = new Map();
	for (const section of itemCache.sections || []) {
		for (const group of section.groups || []) {
			for (const item of group.items || []) {
				const detail = itemCache.details?.[item.name];
				if (!detail || byKey.has(item.name)) continue;
				byKey.set(item.name, {
					key: item.name,
					detail,
					section: section.key,
					sectionLabel: section.label,
					group: group.name,
				});
			}
		}
	}
	for (const [key, detail] of Object.entries(itemCache.details || {})) {
		if (!detail?.nameLoc || byKey.has(key)) continue;
		byKey.set(key, { key, detail, section: '', sectionLabel: '', group: '' });
	}
	const items = [...byKey.values()].map(itemSnapshot);
	itemEntries.push(...items);

	const generatedAt = new Date().toISOString();
	const heroPayload = { generatedAt, source: 'DOTA2 官方 datafeed', heroes };
	const itemPayload = { generatedAt, source: 'DOTA2 官方装备接口', items };

	await Promise.all([
		fs.writeFile(
			path.join(CARD_GAME, 'data', 'heroes.js'),
			`window.DOTA_HEROES = ${JSON.stringify(heroPayload)};\n`,
			'utf8',
		),
		fs.writeFile(
			path.join(CARD_GAME, 'data', 'items.js'),
			`window.DOTA_ITEMS = ${JSON.stringify(itemPayload)};\n`,
			'utf8',
		),
	]);

	const report = {
		generatedAt,
		heroes: heroes.length,
		abilities: heroes.reduce((sum, hero) => sum + hero.abilities.length, 0),
		items: items.length,
		namedItems: items.filter((item) => item.name).length,
	};
	await fs.writeFile(
		path.join(CARD_GAME, 'data', 'build-report.json'),
		`${JSON.stringify(report, null, 2)}\n`,
		'utf8',
	);
	console.log(`完成：${report.heroes} 位英雄，${report.abilities} 个技能，${report.namedItems} 件装备。`);
}

await main();
