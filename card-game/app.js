(function () {
	"use strict";

	const HEROES = window.DOTA_HEROES?.heroes || [];
	const ITEMS = (window.DOTA_ITEMS?.items || []).filter((item) => item.name);
	const HERO_BY_ID = new Map(HEROES.map((hero) => [hero.id, hero]));
	const ITEM_BY_KEY = new Map(ITEMS.map((item) => [item.key, item]));
	const SAVE_KEY = "relic-card-run-v1";
	const META_KEY = "relic-card-meta-v1";
	const MAX_FLOOR = 5;

	const ATTRS = {
		STR: { label: "力量", short: "力", color: "#f2674d" },
		AGI: { label: "敏捷", short: "敏", color: "#50cf8b" },
		INT: { label: "智力", short: "智", color: "#64b5f6" },
		UNI: { label: "全才", short: "全", color: "#b69cf4" },
	};

	const FLOOR_NAMES = ["前哨", "河道", "遗迹外环", "高地", "王座"];
	const ROOT = document.getElementById("game-root");
	const TOASTS = document.getElementById("toast-region");
	const COLLECTION = document.getElementById("collection-dialog");
	const HELP = document.getElementById("help-dialog");

	let game = null;
	let resolveTimer = null;
	let audioContext = null;
	let audioEnabled = loadMeta().audioEnabled ?? false;
	let library = {
		tab: "heroes",
		query: "",
		heroId: null,
		itemKey: null,
	};

	function loadMeta() {
		try {
			return JSON.parse(localStorage.getItem(META_KEY)) || {};
		} catch {
			return {};
		}
	}

	function saveMeta(patch) {
		const next = { ...loadMeta(), ...patch };
		try {
			localStorage.setItem(META_KEY, JSON.stringify(next));
		} catch {
			// 本地存储不可用时，单局游戏本身仍可继续。
		}
		audioEnabled = next.audioEnabled ?? audioEnabled;
		return next;
	}

	function loadSavedRun() {
		try {
			const saved = JSON.parse(localStorage.getItem(SAVE_KEY));
			if (!saved || !["battle", "reward"].includes(saved.phase)) return null;
			return saved;
		} catch {
			return null;
		}
	}

	function saveRun() {
		if (!game || !["battle", "reward"].includes(game.phase)) return;
		try {
			localStorage.setItem(SAVE_KEY, JSON.stringify(game));
		} catch {
			// 存档失败不影响当前游戏。
		}
	}

	function clearSavedRun() {
		try {
			localStorage.removeItem(SAVE_KEY);
		} catch {
			// 忽略隐私模式下的存储错误。
		}
	}

	function esc(value) {
		return String(value ?? "")
			.replaceAll("%%", "%")
			.replaceAll("\\n", "\n")
			.replaceAll("&", "&amp;")
			.replaceAll("<", "&lt;")
			.replaceAll(">", "&gt;")
			.replaceAll('"', "&quot;")
			.replaceAll("'", "&#39;");
	}

	function clamp(value, min, max) {
		return Math.min(max, Math.max(min, value));
	}

	function shuffle(list) {
		const copy = [...list];
		for (let index = copy.length - 1; index > 0; index -= 1) {
			const target = Math.floor(Math.random() * (index + 1));
			[copy[index], copy[target]] = [copy[target], copy[index]];
		}
		return copy;
	}

	function sample(list, count) {
		return shuffle(list).slice(0, count);
	}

	function uniqueBy(list, key) {
		const seen = new Set();
		return list.filter((item) => {
			const value = key(item);
			if (seen.has(value)) return false;
			seen.add(value);
			return true;
		});
	}

	function icon(name, size = 18) {
		const paths = {
			book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>',
			help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9a2.4 2.4 0 1 1 3.7 2c-.9.6-1.3 1.2-1.3 2.4"/><path d="M12 17.2h.01"/>',
			volume: '<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>',
			mute: '<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="m16 9 5 6M21 9l-5 6"/>',
			x: '<path d="m6 6 12 12M18 6 6 18"/>',
			search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
			refresh: '<path d="M20 7v5h-5"/><path d="M4 17v-5h5"/><path d="M6.1 8a7 7 0 0 1 11.7-1L20 12"/><path d="M17.9 16a7 7 0 0 1-11.7 1L4 12"/>',
			sword: '<path d="m14.5 4.5 5-1-1 5L9 18l-3 1 1-3Z"/><path d="m13 6 5 5"/><path d="m5 19-2 2"/>',
			shield: '<path d="M12 3 5 6v5c0 4.4 2.9 8.4 7 10 4.1-1.6 7-5.6 7-10V6Z"/>',
			heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>',
			bolt: '<path d="m13 2-9 12h7l-1 8 9-12h-7Z"/>',
			trophy: '<path d="M8 4h8v4a4 4 0 0 1-8 0Z"/><path d="M8 5H4v2a3 3 0 0 0 3 3M16 5h4v2a3 3 0 0 1-3 3"/><path d="M12 12v4M8 20h8M9 20v-2h6v2"/>',
			arrow: '<path d="m9 18 6-6-6-6"/>',
			eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',
			coins: '<circle cx="8" cy="8" r="5"/><path d="M15.5 5.7a5 5 0 1 1 0 10.6"/><path d="M8 5.8v4.4M6 8h4"/>',
			check: '<path d="m5 12 4 4L19 6"/>',
			dice: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 8h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01"/>',
			home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
		};
		return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.help}</svg>`;
	}

	// 新美术优先：art-map.js 由 art/build-art-map.mjs 生成，缺失时整体回落原版素材
	function paintedArt(kind, key) {
		const src = window.CARD_ART?.[kind]?.[String(key)];
		return src ? `./${src}` : "";
	}

	function heroArt(hero, crop = true) {
		const painted = paintedArt("heroes", hero.id);
		if (painted) return painted;
		return (crop ? hero.imgCrop : hero.img) || hero.img || hero.imgCrop || "";
	}

	function abilityArt(ability) {
		return paintedArt("abilities", ability?.id) || ability?.img || "";
	}

	function itemArt(item) {
		return paintedArt("items", item?.key) || item?.img || "";
	}

	function cardImage(card) {
		if (card.img && !/^https?:\/\//.test(card.img)) return card.img;
		const hero = HERO_BY_ID.get(card.heroId);
		return hero ? heroArt(hero, false) : "./assets/placeholder.png";
	}

	function attrBadge(attr) {
		const info = ATTRS[attr] || ATTRS.UNI;
		return `<span class="attr-badge attr-${esc(attr)}" title="${esc(info.label)}">${esc(info.short)}</span>`;
	}

	function roleTags(hero, limit = 2) {
		return (hero.roles || [])
			.slice(0, limit)
			.map((role) => `<span class="tag">${esc(role.label)} ${esc(role.level)}</span>`)
			.join("");
	}

	function healthMarkup(current, max, className = "") {
		const ratio = max > 0 ? clamp((current / max) * 100, 0, 100) : 0;
		return `
			<div class="health-bar ${className}">
				<div class="health-fill ${className}" style="width:${ratio}%"></div>
				<div class="health-text"><span>${Math.max(0, Math.ceil(current))} / ${Math.ceil(max)}</span><span>${Math.round(ratio)}%</span></div>
			</div>
		`;
	}

	function showToast(message, tone = "") {
		const node = document.createElement("div");
		node.className = `toast ${tone}`;
		node.textContent = message;
		TOASTS.append(node);
		setTimeout(() => node.remove(), 2600);
	}

	function ensureAudio() {
		if (!audioEnabled) return null;
		try {
			audioContext ||= new AudioContext();
			if (audioContext.state === "suspended") audioContext.resume();
			return audioContext;
		} catch {
			return null;
		}
	}

	function playTone(kind = "click") {
		const context = ensureAudio();
		if (!context) return;
		const oscillator = context.createOscillator();
		const gain = context.createGain();
		const tones = {
			click: [220, 0.025, "triangle", 0.035],
			card: [330, 0.07, "triangle", 0.055],
			hit: [105, 0.1, "sawtooth", 0.06],
			heal: [520, 0.13, "sine", 0.045],
			turn: [175, 0.16, "sine", 0.04],
		};
		const [frequency, duration, type, volume] = tones[kind] || tones.click;
		oscillator.type = type;
		oscillator.frequency.setValueAtTime(frequency, context.currentTime);
		if (kind === "hit") oscillator.frequency.exponentialRampToValueAtTime(58, context.currentTime + duration);
		gain.gain.setValueAtTime(volume, context.currentTime);
		gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + duration);
		oscillator.connect(gain).connect(context.destination);
		oscillator.start();
		oscillator.stop(context.currentTime + duration);
	}

	function startDraft() {
		const saved = loadSavedRun();
		game = {
			phase: "draft",
			draft: {
				offers: sample(
					HEROES.filter((hero) => hero.abilities?.length >= 3),
					6,
				).map((hero) => hero.id),
				selected: [],
			},
			savedAvailable: Boolean(saved),
			run: null,
			battle: null,
			reward: null,
		};
		render();
	}

	function resumeSavedRun() {
		const saved = loadSavedRun();
		if (!saved) {
			showToast("没有可继续的远征", "bad");
			return;
		}
		game = saved;
		render();
	}

	function passiveForHero(hero) {
		const text = `${hero.passive?.name || ""} ${hero.passive?.desc || ""}`;
		if (/攻击|伤害/.test(text)) {
			return { mod: "attackBonus", value: 1, label: "普通攻击 +1 伤害" };
		}
		if (/护甲|护盾|减伤|格挡/.test(text)) {
			return { mod: "firstBlock", value: 2, label: "每场战斗首回合获得 2 点护甲" };
		}
		if (/生命|恢复|治疗|吸血/.test(text)) {
			return { mod: "maxHp", value: 5, label: "队伍最大生命 +5" };
		}
		if (hero.attr === "STR") {
			return { mod: "maxHp", value: 4, label: "力量共鸣：队伍最大生命 +4" };
		}
		if (hero.attr === "AGI") {
			return { mod: "drawBonus", value: 1, label: "敏捷共鸣：每场战斗首次多抽 1 张" };
		}
		if (hero.attr === "INT") {
			return { mod: "spellBonus", value: 1, label: "智力共鸣：技能牌伤害与治疗 +1" };
		}
		return { mod: "goldBonus", value: 4, label: "全才共鸣：每场胜利额外获得 4 金币" };
	}

	function resonanceFor(heroes) {
		const counts = { STR: 0, AGI: 0, INT: 0, UNI: 0 };
		for (const hero of heroes) counts[hero.attr] = (counts[hero.attr] || 0) + 1;
		const used = Object.entries(counts).filter(([, count]) => count > 0);
		const pair = used.find(([, count]) => count === 2);
		if (used.length === 3) {
			return {
				key: "trinity",
				title: "三元共鸣",
				desc: "每场战斗的第一张终极技能费用 -1。",
				mods: { ultDiscount: 1 },
			};
		}
		if (used.length === 1) {
			const attr = used[0][0];
			return {
				key: `mono-${attr}`,
				title: `${ATTRS[attr].label}共鸣`,
				desc: `${ATTRS[attr].label}英雄的技能牌 +1 伤害，队伍最大生命 +6。`,
				mods: { attrBonus: attr, maxHp: 6 },
			};
		}
		if (pair) {
			const attr = pair[0];
			const details = {
				STR: ["耐久共鸣", "每场战斗首个回合额外获得 4 点护甲。", { firstBlock: 4 }],
				AGI: ["迅捷共鸣", "每场战斗首次抽牌多抽 1 张。", { drawBonus: 1 }],
				INT: ["奥术共鸣", "每场战斗第一回合额外获得 1 点法力。", { firstTurnEnergy: 1 }],
				UNI: ["万有共鸣", "每次战斗胜利额外获得 8 金币。", { goldBonus: 8 }],
			}[attr];
			return { key: `pair-${attr}`, title: details[0], desc: details[1], mods: details[2] };
		}
		return { key: "none", title: "未形成共鸣", desc: "再选择一位英雄来激活队伍共鸣。", mods: {} };
	}

	function basicAttackCard(hero) {
		const average = Math.max(8, (hero.stats.damageMin + hero.stats.damageMax) / 2 || 12);
		const damage = clamp(Math.round(average * 0.55 + 3), 5, 10);
		return {
			uid: `hero-${hero.id}-attack`,
			kind: "attack",
			kindLabel: "攻击",
			heroId: hero.id,
			heroName: hero.name,
			name: "普通攻击",
			source: "基础攻击",
			desc: `${hero.name}攻击敌人，造成 ${damage} 点伤害。`,
			img: heroArt(hero, false),
			attr: hero.attr,
			cost: 1,
			effects: { damage },
			summary: `造成 ${damage} 点伤害`,
		};
	}

	function deriveAbilityEffects(hero, ability, kind) {
		const text = `${ability.desc || ""} ${ability.name || ""}`;
		const ultimate = kind === "ultimate";
		const hasDamage = /伤害|攻击|打击|爆炸|冲击|灼烧|燃烧|闪电|爆裂|弹射|轰击|震击/.test(text);
		const hasHeal = /治疗|恢复|回复|生命/.test(text);
		const hasDefense = /护甲|护盾|减伤|格挡|保护|免疫|抵挡/.test(text);
		const hasStun = /眩晕|击晕|晕眩|眩晕/.test(text);
		const hasSilence = /沉默|无法施法|禁用/.test(text);
		const hasSlow = /减速|降低.*攻击|削弱|虚弱/.test(text);
		const hasDraw = /闪烁|传送|位移|闪避|刷新|冷却|施法|攻击速度/.test(text);
		const hasLifesteal = /吸血|生命偷取|治疗自身/.test(text);
		const hasMulti = /每次|多段|弹射|连锁|多次/.test(text);
		const spellDamage = Number(ability.damage) || 0;
		const physicalBase = Number(hero.stats.damageMax) || 20;
		let damage = 0;
		if (hasDamage) {
			damage = Math.round(
				spellDamage > 0
					? clamp(spellDamage * 0.12 + physicalBase * 0.18, 5, ultimate ? 24 : 17)
					: clamp(physicalBase * 0.24 + (ultimate ? 9 : 4), 5, ultimate ? 25 : 18),
			);
		}
		if (ultimate && damage > 0) damage += 4;
		if (ultimate && !hasDamage && !hasHeal && !hasDefense) damage = 13;
		const effects = {
			damage,
			block: hasDefense ? (ultimate ? 13 : 7) : 0,
			heal: hasHeal ? (ultimate ? 13 : 7) : 0,
			draw: hasDraw ? 1 : 0,
			energy: 0,
			stun: hasStun ? (ultimate ? 2 : 1) : 0,
			silence: hasSilence ? (ultimate ? 2 : 1) : 0,
			weak: hasSlow ? 1 : 0,
			hits: hasMulti && damage > 0 ? 2 : 1,
			lifesteal: hasLifesteal && damage > 0 ? Math.max(2, Math.round(damage * 0.3)) : 0,
		};
		if (!effects.damage && !effects.block && !effects.heal && !effects.draw && !effects.stun && !effects.silence && !effects.weak) {
			if (hero.attr === "STR") effects.block = 5;
			else if (hero.attr === "AGI") effects.draw = 1;
			else if (hero.attr === "INT") effects.damage = ultimate ? 14 : 8;
			else {
				effects.damage = 5;
				effects.block = 3;
			}
		}
		return effects;
	}

	function describeEffects(effects) {
		const parts = [];
		if (effects.damage) parts.push(`造成 ${effects.damage}${effects.hits > 1 ? `×${effects.hits}` : ""} 点伤害`);
		if (effects.block) parts.push(`获得 ${effects.block} 点护甲`);
		if (effects.heal) parts.push(`恢复 ${effects.heal} 点生命`);
		if (effects.stun) parts.push(`眩晕 ${effects.stun} 回合`);
		if (effects.silence) parts.push(`沉默 ${effects.silence} 回合`);
		if (effects.weak) parts.push(`削弱 ${effects.weak} 回合`);
		if (effects.draw) parts.push(`抽 ${effects.draw} 张牌`);
		if (effects.energy) parts.push(`回复 ${effects.energy} 点法力`);
		if (effects.lifesteal) parts.push(`吸血 ${effects.lifesteal}`);
		return parts.join(" · ") || "获得一次战术优势";
	}

	function abilityCard(hero, ability, kind, index) {
		const effects = deriveAbilityEffects(hero, ability, kind);
		const mana = Number(ability.manaCost) || 0;
		let cost = clamp(Math.round(mana / 65) || (kind === "ultimate" ? 2 : 1), 1, 4);
		if (kind === "ultimate") cost = clamp(Math.max(2, cost), 2, 3);
		else cost = clamp(cost, 1, 3);
		return {
			uid: `hero-${hero.id}-${kind}-${ability.id}-${index}`,
			kind,
			kindLabel: kind === "ultimate" ? "终极" : "技能",
			heroId: hero.id,
			heroName: hero.name,
			name: ability.name || (kind === "ultimate" ? "终极技能" : "战斗技能"),
			source: hero.name,
			desc: ability.desc || `${hero.name}施放${ability.name}。`,
			img: abilityArt(ability) || heroArt(hero, false),
			attr: hero.attr,
			cost,
			effects,
			summary: describeEffects(effects),
		};
	}

	function cardsForHero(hero) {
		const nonUltimate = uniqueBy(
			(hero.abilities || []).filter(
				(ability) =>
					!ability.isInnate &&
					!ability.isUltimate &&
					(ability.cooldown > 0 || ability.manaCost > 0 || ability.targetTeam > 0) &&
					ability.desc,
			),
			(ability) => ability.name,
		).sort((a, b) => {
			const aScore = (a.manaCost > 0 ? 20 : 0) + (a.cooldown > 0 ? 10 : 0) - a.manaCost / 100;
			const bScore = (b.manaCost > 0 ? 20 : 0) + (b.cooldown > 0 ? 10 : 0) - b.manaCost / 100;
			return bScore - aScore;
		});
		const ultimate = uniqueBy(
			(hero.abilities || []).filter((ability) => ability.isUltimate && !ability.isInnate && ability.desc),
			(ability) => ability.name,
		).sort((a, b) => (b.cooldown || 0) - (a.cooldown || 0))[0];
		const chosen = nonUltimate.slice(0, 2);
		const cards = [basicAttackCard(hero)];
		for (const [index, ability] of chosen.entries()) {
			cards.push(abilityCard(hero, ability, "ability", index));
		}
		if (ultimate) {
			cards.push(abilityCard(hero, ultimate, "ultimate", 0));
		} else {
			const fallback = nonUltimate[2];
			if (fallback) cards.push(abilityCard(hero, fallback, "ability", 2));
		}
		return cards;
	}

	function startRun(heroIds) {
		const heroes = heroIds.map((id) => HERO_BY_ID.get(id)).filter(Boolean);
		if (heroes.length !== 3) {
			showToast("需要选择 3 位英雄", "bad");
			return;
		}
		clearSavedRun();
		const resonance = resonanceFor(heroes);
		const mods = {
			maxHp: 0,
			attackBonus: 0,
			firstBlock: 0,
			drawBonus: 0,
			spellBonus: 0,
			goldBonus: 0,
			firstTurnEnergy: 0,
			ultDiscount: 0,
			abilityBonus: 0,
			lifesteal: 0,
		};
		const passives = [];
		for (const hero of heroes) {
			const passive = passiveForHero(hero);
			mods[passive.mod] = (mods[passive.mod] || 0) + passive.value;
			passives.push({ heroId: hero.id, heroName: hero.name, label: passive.label });
		}
		for (const [key, value] of Object.entries(resonance.mods)) {
			if (key === "attrBonus") continue;
			mods[key] = (mods[key] || 0) + value;
		}
		if (resonance.mods.attrBonus) {
			mods.attrBonus = resonance.mods.attrBonus;
		}
		mods.drawBonus = Math.min(1, mods.drawBonus);
		const maxHp = 68 + mods.maxHp;
		const deck = shuffle(heroes.flatMap(cardsForHero));
		game = {
			phase: "battle",
			run: {
				heroIds,
				heroes: heroes.map((hero) => ({
					id: hero.id,
					name: hero.name,
					nameEn: hero.nameEn,
					attr: hero.attr,
					img: heroArt(hero, false),
					imgCrop: heroArt(hero, true),
				})),
				resonance,
				passives,
				mods,
				hp: maxHp,
				maxHp,
				gold: 20,
				floor: 1,
				items: [],
				deck,
				discard: [],
				turns: 0,
				kills: [],
				startedAt: Date.now(),
			},
			battle: null,
			reward: null,
			savedAvailable: false,
		};
		startBattle();
		saveMeta({ runs: (loadMeta().runs || 0) + 1, lastHeroIds: heroIds });
	}

	function pickEnemy(floor) {
		const excluded = new Set(game.run.heroIds);
		const maxComplexity = floor <= 1 ? 2 : 3;
		const candidates = HEROES.filter(
			(hero) => !excluded.has(hero.id) && hero.complexity <= maxComplexity && hero.abilities?.length >= 3,
		);
		const hero = sample(candidates, 1)[0] || sample(HEROES.filter((item) => !excluded.has(item.id)), 1)[0];
		const baseHp = [66, 88, 112, 140, 182][floor - 1] || 190;
		const durable = hero.roles?.find((role) => role.label === "耐久")?.level || 0;
		const maxHp = baseHp + durable * 5;
		return {
			...hero,
			hp: maxHp,
			maxHp,
			cards: cardsForHero(hero),
		};
	}

	function createEnemyIntent(battle) {
		const abilities = battle.enemy.cards.filter((card) => card.kind !== "attack");
		const ultimate = (battle.enemy.silence || 0) <= 0 ? abilities.find((card) => card.kind === "ultimate") : null;
		const regular = abilities.filter((card) => card.kind !== "ultimate");
		const pick = battle.turn % 4 === 0 && ultimate ? ultimate : sample(regular, 1)[0] || abilities[0] || battle.enemy.cards[0];
		const effects = { ...pick.effects };
		const scale = 0.7 + game.run.floor * 0.08;
		const damage = Math.round((effects.damage || 0) * scale);
		const hasAction =
			damage > 0 ||
			(effects.heal || 0) > 0 ||
			(effects.silence || 0) > 0 ||
			(effects.weak || 0) > 0;
		const fallbackDamage = hasAction ? damage : 5 + game.run.floor * 2 + pick.cost * 2;
		return {
			cardId: pick.uid,
			name: pick.name,
			desc: pick.desc,
			kind: pick.kind,
			effects: {
				...effects,
				damage: fallbackDamage,
				block: 0,
				heal: Math.round((effects.heal || 0) * 0.55),
				draw: 0,
				stun: 0,
				weak: effects.weak ? 1 : 0,
				silence: effects.silence ? 1 : 0,
				energy: 0,
			},
		};
	}

	function startBattle() {
		const floor = game.run.floor;
		const enemy = pickEnemy(floor);
		game.phase = "battle";
		game.battle = {
			enemy,
			turn: 0,
			energy: 0,
			maxEnergy: 3,
			hand: [],
			drawPile: shuffle(game.run.deck),
			discardPile: [],
			block: 0,
			status: {
				stun: 0,
				weak: 0,
				silence: 0,
				slow: 0,
				firstUltimateUsed: false,
			},
			log: [{ text: `进入${FLOOR_NAMES[floor - 1]}，遭遇${enemy.name}`, tone: "hot" }],
			lastHeroId: null,
			comboAttrs: [],
			comboTriggered: false,
			firstDrawUsed: false,
			animating: false,
		};
		startPlayerTurn(true);
	}

	function drawCards(count) {
		const battle = game?.battle;
		if (!battle) return;
		for (let index = 0; index < count; index += 1) {
			if (battle.drawPile.length === 0) {
				if (battle.discardPile.length === 0) break;
				battle.drawPile = shuffle(battle.discardPile);
				battle.discardPile = [];
				battle.log.unshift({ text: "弃牌堆重新洗入牌库", tone: "" });
			}
			const card = battle.drawPile.pop();
			if (card) battle.hand.push(card);
		}
	}

	function startPlayerTurn(firstTurn = false) {
		const battle = game.battle;
		battle.turn += 1;
		battle.maxEnergy = game.run.floor >= 4 ? 4 : 3;
		battle.energy = battle.maxEnergy;
		if (firstTurn) battle.energy += game.run.mods.firstTurnEnergy || 0;
		if (battle.status.slow > 0) {
			battle.energy = Math.max(1, battle.energy - 1);
			battle.log.unshift({ text: "减速使本回合法力 -1", tone: "hot" });
		}
		battle.block = game.run.mods.firstBlock || 0;
		battle.comboAttrs = [];
		battle.comboTriggered = false;
		const drawCount = 5 + (!battle.firstDrawUsed ? game.run.mods.drawBonus || 0 : 0);
		battle.firstDrawUsed = true;
		drawCards(drawCount);
		battle.enemy.intent = createEnemyIntent(battle);
		battle.animating = false;
		battle.log.unshift({ text: `第 ${battle.turn} 回合，法力恢复至 ${battle.energy}`, tone: "good" });
		game.run.turns += 1;
		saveRun();
		render();
		flashTurn(firstTurn ? "远征开始" : `回合 ${battle.turn}`);
	}

	function flashTurn(text) {
		requestAnimationFrame(() => {
			const field = document.querySelector(".battlefield");
			if (!field) return;
			const flash = document.createElement("div");
			flash.className = "turn-flash show";
			flash.textContent = text;
			field.append(flash);
			setTimeout(() => flash.remove(), 950);
		});
	}

	function showCombatFloat(value, tone = "damage") {
		requestAnimationFrame(() => {
			const field = document.querySelector(".battlefield");
			if (!field) return;
			const float = document.createElement("div");
			float.className = "damage-float";
			float.textContent = `${tone === "heal" ? "+" : "-"}${Math.abs(value)}`;
			if (tone === "heal") float.style.color = "var(--radiant)";
			field.append(float);
			field.classList.add("enemy-hit");
			setTimeout(() => {
				float.remove();
				field.classList.remove("enemy-hit");
			}, 750);
		});
	}

	function effectiveCost(card) {
		if (card.kind !== "ultimate") return card.cost;
		const discount =
			!game.battle.status.firstUltimateUsed && game.run.mods.ultDiscount
				? game.run.mods.ultDiscount
				: 0;
		return Math.max(1, card.cost - discount);
	}

	function canPlayCard(card) {
		if (!game?.battle || game.battle.animating) return false;
		if (game.battle.energy < effectiveCost(card)) return false;
		if (card.kind === "ultimate" && game.battle.status.silence > 0) return false;
		return true;
	}

	function playCard(uid) {
		const battle = game?.battle;
		if (!battle || battle.animating || game.phase !== "battle") return;
		const index = battle.hand.findIndex((card) => card.uid === uid);
		if (index < 0) return;
		const card = battle.hand[index];
		if (card.kind === "ultimate" && battle.status.silence > 0) {
			showToast("被沉默时不能使用终极技能", "bad");
			return;
		}
		const cost = effectiveCost(card);
		if (battle.energy < cost) {
			showToast("法力不足", "bad");
			return;
		}

		battle.energy -= cost;
		if (card.kind === "ultimate" && !battle.status.firstUltimateUsed && game.run.mods.ultDiscount) {
			battle.status.firstUltimateUsed = true;
		}
		battle.hand.splice(index, 1);
		battle.discardPile.push(card);
		battle.lastHeroId = card.heroId;

		const spellBonus = ["ability", "ultimate"].includes(card.kind) ? game.run.mods.spellBonus || 0 : 0;
		const attackBonus = card.kind === "attack" ? game.run.mods.attackBonus || 0 : 0;
		const attrBonus =
			game.run.mods.attrBonus && game.run.mods.attrBonus === card.attr ? 1 : 0;
		const hitDamage = Math.max(
			0,
			Math.round((card.effects.damage || 0) + spellBonus + attackBonus + game.run.mods.abilityBonus + attrBonus),
		);
		const totalDamage = hitDamage * (card.effects.hits || 1);
		let dealt = 0;
		if (totalDamage > 0) {
			dealt = Math.min(battle.enemy.hp, totalDamage);
			battle.enemy.hp = Math.max(0, battle.enemy.hp - totalDamage);
		}
		if (card.effects.block) battle.block += card.effects.block;
		if (card.effects.energy) battle.energy = Math.min(battle.maxEnergy + 2, battle.energy + card.effects.energy);
		if (card.effects.heal) {
			game.run.hp = Math.min(game.run.maxHp, game.run.hp + card.effects.heal + (spellBonus || 0));
		}
		const lifesteal = (card.effects.lifesteal || 0) + (card.kind === "attack" ? game.run.mods.lifesteal || 0 : 0);
		if (lifesteal) game.run.hp = Math.min(game.run.maxHp, game.run.hp + lifesteal);
		if (card.effects.draw) drawCards(card.effects.draw);
		if (card.effects.stun) battle.enemy.stun = Math.max(battle.enemy.stun || 0, card.effects.stun);
		if (card.effects.silence) battle.enemy.silence = Math.max(battle.enemy.silence || 0, card.effects.silence);
		if (card.effects.weak) battle.enemy.weak = Math.max(battle.enemy.weak || 0, card.effects.weak);

		const verb = card.kind === "attack" ? "攻击" : "施放";
		const damageText = totalDamage > 0 ? `，造成 ${totalDamage} 点伤害` : "";
		battle.log.unshift({ text: `${card.heroName}${verb}${card.name}${damageText}`, tone: totalDamage > 0 ? "hot" : "good" });

		if (!battle.comboAttrs.includes(card.attr) && battle.comboAttrs.length < 3) {
			battle.comboAttrs.push(card.attr);
			if (battle.comboAttrs.length === 3 && !battle.comboTriggered) {
				battle.comboTriggered = true;
				battle.energy += 1;
				battle.log.unshift({ text: "三系联动：三种属性依次出牌，返还 1 点法力", tone: "good" });
				showToast("三系联动：法力 +1", "good");
			}
		}

		playTone(totalDamage > 0 ? "hit" : "card");
		if (battle.enemy.hp <= 0) {
			battle.animating = true;
		} else {
			saveRun();
		}
		render();
		if (totalDamage > 0) showCombatFloat(totalDamage);
		if (battle.enemy.hp <= 0) {
			clearTimeout(resolveTimer);
			resolveTimer = setTimeout(winBattle, 520);
		}
	}

	function endTurn() {
		const battle = game?.battle;
		if (!battle || battle.animating || game.phase !== "battle") return;
		battle.animating = true;
		battle.discardPile.push(...battle.hand);
		battle.hand = [];
		battle.status.silence = Math.max(0, battle.status.silence - 1);
		battle.status.slow = Math.max(0, battle.status.slow - 1);
		battle.log.unshift({ text: "结束回合，敌人开始行动", tone: "" });
		playTone("turn");
		render();
		clearTimeout(resolveTimer);
		resolveTimer = setTimeout(resolveEnemyTurn, 520);
	}

	function resolveEnemyTurn() {
		if (!game || game.phase !== "battle") return;
		const battle = game.battle;
		const enemy = battle.enemy;
		if ((enemy.stun || 0) > 0) {
			enemy.stun -= 1;
			battle.log.unshift({ text: `${enemy.name}被眩晕，行动中断`, tone: "good" });
			playTone("heal");
			afterEnemyTurn();
			return;
		}
		const intent = enemy.intent || createEnemyIntent(battle);
		const effects = intent.effects || {};
		const weakMultiplier = (enemy.weak || 0) > 0 ? 0.7 : 1;
		const incoming = Math.round((effects.damage || 0) * weakMultiplier);
		const blocked = Math.min(battle.block, incoming);
		const damage = Math.max(0, incoming - blocked);
		battle.block = Math.max(0, battle.block - blocked);
		if (damage > 0) game.run.hp = Math.max(0, game.run.hp - damage);
		if (effects.heal) enemy.hp = Math.min(enemy.maxHp, enemy.hp + effects.heal);
		if (effects.silence) battle.status.silence = Math.max(battle.status.silence, effects.silence);
		if (effects.weak) battle.status.slow = Math.max(battle.status.slow, effects.weak);
		enemy.weak = Math.max(0, (enemy.weak || 0) - 1);
		enemy.silence = Math.max(0, (enemy.silence || 0) - 1);
		const blockedText = blocked > 0 ? `，${blocked} 点被护甲抵消` : "";
		battle.log.unshift({
			text: `${enemy.name}使用${intent.name}，造成 ${damage} 点伤害${blockedText}`,
			tone: damage > 0 ? "hot" : "good",
		});
		playTone(damage > 0 ? "hit" : "heal");
		render();
		if (damage > 0) {
			const field = document.querySelector(".battlefield");
			field?.classList.add("shake");
			setTimeout(() => field?.classList.remove("shake"), 320);
		}
		clearTimeout(resolveTimer);
		resolveTimer = setTimeout(afterEnemyTurn, 680);
	}

	function afterEnemyTurn() {
		if (!game || game.phase !== "battle") return;
		if (game.run.hp <= 0) {
			loseRun();
			return;
		}
		game.battle.animating = false;
		startPlayerTurn(false);
	}

	function winBattle() {
		if (!game || game.phase !== "battle") return;
		const battle = game.battle;
		const floor = game.run.floor;
		const gold = 20 + floor * 5 + (game.run.mods.goldBonus || 0);
		game.run.gold += gold;
		game.run.hp = Math.min(game.run.maxHp, game.run.hp + 6 + floor);
		game.run.kills.push({
			id: battle.enemy.id,
			name: battle.enemy.name,
			img: heroArt(battle.enemy, false),
		});
		saveMeta({ highestFloor: Math.max(loadMeta().highestFloor || 0, floor) });
		if (floor >= MAX_FLOOR) {
			finishRun(true);
			return;
		}
		game.run.floor += 1;
		game.phase = "reward";
		game.battle = null;
		game.reward = {
			options: generateRewards(floor),
			rerolled: false,
			earnedGold: gold,
		};
		saveRun();
		render();
	}

	function loseRun() {
		const floor = game?.run?.floor || 1;
		saveMeta({
			highestFloor: Math.max(loadMeta().highestFloor || 0, floor),
			lastResult: "defeat",
		});
		clearSavedRun();
		game.phase = "gameover";
		game.battle = null;
		game.reward = null;
		render();
	}

	function finishRun(won) {
		const meta = loadMeta();
		saveMeta({
			highestFloor: MAX_FLOOR,
			victories: (meta.victories || 0) + (won ? 1 : 0),
			lastResult: won ? "victory" : "defeat",
		});
		clearSavedRun();
		game.phase = won ? "victory" : "gameover";
		game.battle = null;
		game.reward = null;
		render();
	}

	function deriveItemEffect(item) {
		const text = `${item.desc} ${item.attrib} ${item.notes}`;
		const active = /主动|使用：|开启：|施放：|激活：/.test(text);
		const mods = {};
		if (!active) {
			if (/攻击力|攻击速度|物理攻击/.test(text)) mods.attackBonus = 2;
			if (/护甲|护盾|格挡|伤害减免/.test(text)) mods.firstBlock = 3;
			if (/生命上限|最大生命|力量/.test(text)) mods.maxHp = 7;
			if (/法术|魔法伤害|技能伤害|施法/.test(text)) mods.abilityBonus = 1;
			if (/吸血|生命偷取/.test(text)) mods.lifesteal = 2;
			if (Object.keys(mods).length === 0) mods.firstBlock = 2;
		}

		let card = null;
		if (active) {
			const hasDamage = /伤害|攻击|冲击|爆裂/.test(text);
			const hasDefense = /护甲|护盾|免疫|无敌|减伤|抵挡|保护/.test(text);
			const hasHeal = /治疗|恢复|回复|生命/.test(text);
			const hasDraw = /闪烁|传送|位移|刷新|冷却/.test(text);
			const hasStun = /眩晕|击晕/.test(text);
			const hasSilence = /沉默|无法施法/.test(text);
			const hasWeak = /减速|降低.*攻击|虚弱/.test(text);
			const effects = {
				damage: hasDamage ? 10 + Math.round(item.cost / 800) : 0,
				block: hasDefense ? 10 + Math.round(item.cost / 900) : 0,
				heal: hasHeal ? 8 + Math.round(item.cost / 1000) : 0,
				draw: hasDraw ? 1 : 0,
				energy: /刷新|魔法恢复|恢复.*魔法/.test(text) ? 1 : 0,
				stun: hasStun ? 1 : 0,
				silence: hasSilence ? 1 : 0,
				weak: hasWeak ? 1 : 0,
				hits: 1,
				lifesteal: 0,
			};
			if (/龙卷风/.test(text)) {
				effects.damage = 12;
				effects.block = 0;
				effects.heal = 0;
				effects.stun = 1;
			} else if (/技能免疫|黑皇杖|天神下凡/.test(text)) {
				effects.damage = 0;
				effects.block = 14;
				effects.heal = 0;
				effects.draw = 1;
			} else if (/闪烁|传送/.test(text)) {
				effects.damage = 0;
				effects.block = 7;
				effects.heal = 0;
				effects.draw = 1;
			} else if (/治疗|恢复.*生命|梅肯/.test(text)) {
				effects.damage = 0;
				effects.block = 4;
				effects.heal = 11;
			} else if (/阻止|减速/.test(text)) {
				effects.damage = 9;
				effects.block = 0;
				effects.heal = 0;
				effects.weak = 2;
			} else if (/支配|控制/.test(text)) {
				effects.damage = 0;
				effects.block = 7;
				effects.heal = 0;
				effects.stun = 1;
			}
			if (!effects.damage && !effects.block && !effects.heal && !effects.draw && !effects.stun && !effects.silence && !effects.weak) {
				effects.block = 6;
				effects.draw = 1;
			}
			card = {
				uid: `item-${item.key}`,
				kind: "item",
				kindLabel: "装备",
				heroId: 0,
				heroName: item.name,
				name: item.name,
				source: "主动装备",
				desc: item.desc,
				img: itemArt(item),
				attr: "UNI",
				cost: clamp(Math.round((Number(item.cooldown) || 25) / 14), 1, 3),
				effects,
				summary: describeEffects(effects),
			};
		}

		const passiveParts = [];
		if (mods.attackBonus) passiveParts.push(`普通攻击 +${mods.attackBonus}`);
		if (mods.firstBlock) passiveParts.push(`每回合护甲 +${mods.firstBlock}`);
		if (mods.maxHp) passiveParts.push(`最大生命 +${mods.maxHp}`);
		if (mods.abilityBonus) passiveParts.push(`技能牌 +${mods.abilityBonus} 效果`);
		if (mods.lifesteal) passiveParts.push(`攻击吸血 +${mods.lifesteal}`);
		return {
			active,
			mods,
			card,
			label: active
				? `主动装备加入牌组：${card.summary}`
				: passiveParts.join(" · ") || "每回合获得 2 点护甲",
		};
	}

	function generateRewards(completedFloor) {
		const ranges = {
			1: [300, 2600],
			2: [900, 3600],
			3: [1600, 4600],
			4: [2400, 6500],
		};
		const [minCost, maxCost] = ranges[completedFloor] || [1000, 6000];
		const owned = new Set((game.run.items || []).map((item) => item.key));
		const all = ITEMS.filter(
			(item) =>
				item.img?.startsWith("./assets/") &&
				item.desc.length >= 10 &&
				item.cost >= minCost &&
				item.cost <= maxCost &&
				!owned.has(item.key),
		);
		const activeFirst = [...all].sort((a, b) => {
			const aActive = /主动|使用：|开启：/.test(a.desc) ? 1 : 0;
			const bActive = /主动|使用：|开启：/.test(b.desc) ? 1 : 0;
			return bActive - aActive || b.cost - a.cost;
		});
		const activeItems = activeFirst.filter((item) => /主动|使用：|开启：/.test(item.desc));
		const passiveItems = shuffle(all.filter((item) => !/主动|使用：|开启：/.test(item.desc)));
		const picks = [];
		if (activeItems[0]) picks.push(activeItems[0]);
		if (passiveItems[0]) picks.push(passiveItems[0]);
		for (const item of shuffle([...activeItems.slice(1), ...passiveItems.slice(1)])) {
			if (picks.length >= 3) break;
			if (!picks.some((entry) => entry.key === item.key)) picks.push(item);
		}
		return picks.map((item) => ({
			key: item.key,
			name: item.name,
			cost: item.cost,
			img: itemArt(item),
			desc: item.desc,
			category: item.group || item.sectionLabel || "中立装备",
			effect: deriveItemEffect(item),
		}));
	}

	function applyItemReward(key) {
		const option = game?.reward?.options?.find((entry) => entry.key === key);
		if (!option) return;
		const effect = option.effect;
		game.run.items.push({
			key: option.key,
			name: option.name,
			img: option.img,
			cost: option.cost,
			label: effect.label,
			active: effect.active,
		});
		for (const [key, value] of Object.entries(effect.mods)) {
			game.run.mods[key] = (game.run.mods[key] || 0) + value;
			if (key === "maxHp") {
				game.run.maxHp += value;
				game.run.hp += value;
			}
		}
		if (effect.card) {
			game.run.deck.push(effect.card);
			game.run.deck = shuffle(game.run.deck);
		}
		playTone("heal");
		showToast(`${option.name} 已装备`, "good");
		game.reward = null;
		startBattle();
	}

	function rerollRewards() {
		if (!game?.reward || game.reward.rerolled) return;
		if (game.run.gold < 8) {
			showToast("至少需要 8 金币才能重选", "bad");
			return;
		}
		game.run.gold -= 8;
		game.reward.options = generateRewards(game.run.floor - 1);
		game.reward.rerolled = true;
		playTone("click");
		saveRun();
		render();
	}

	function skipReward() {
		if (!game?.reward) return;
		game.run.gold += 12;
		game.run.hp = Math.min(game.run.maxHp, game.run.hp + 4);
		game.reward = null;
		startBattle();
	}

	function renderTopbar() {
		const inRun = game.run && !["draft"].includes(game.phase);
		const floor = inRun ? game.run.floor : 0;
		return `
			<header class="topbar">
				<div class="topbar-inner">
					<a class="brand" href="./index.html" aria-label="遗迹牌局首页">
						<span class="brand-mark">${icon("sword", 19)}</span>
						<span class="brand-name">遗迹牌局</span>
						<span class="brand-tag">三英雄战术构筑</span>
					</a>
					<span class="topbar-spacer"></span>
					${
						inRun
							? `<div class="run-hud" aria-label="远征状态">
									<div class="hud-stat"><strong>${Math.min(floor, MAX_FLOOR)}/${MAX_FLOOR}</strong><span>战区</span></div>
									<div class="hud-stat"><strong>${Math.ceil(game.run.hp)}</strong><span>生命</span></div>
									<div class="hud-stat"><strong class="gold-text">${game.run.gold}</strong><span>金币</span></div>
								</div>`
							: ""
					}
					<div class="top-actions">
						<button class="icon-btn desktop-action" type="button" data-action="open-library" title="英雄与装备资料馆" aria-label="打开英雄与装备资料馆">
							${icon("book")}
						</button>
						<button class="icon-btn" type="button" data-action="open-help" title="玩法说明" aria-label="打开玩法说明">
							${icon("help")}
						</button>
						<button class="icon-btn" type="button" data-action="toggle-audio" title="${audioEnabled ? "关闭音效" : "开启音效"}" aria-label="${audioEnabled ? "关闭音效" : "开启音效"}" aria-pressed="${audioEnabled}">
							${icon(audioEnabled ? "volume" : "mute")}
						</button>
						${
							game.phase !== "draft"
								? `<button class="icon-btn" type="button" data-action="new-run" title="开始新的远征" aria-label="开始新的远征">${icon("refresh")}</button>`
								: ""
						}
					</div>
				</div>
			</header>
		`;
	}

	function renderDraft() {
		const draft = game.draft;
		const offers = draft.offers.map((id) => HERO_BY_ID.get(id)).filter(Boolean);
		const selectedHeroes = draft.selected.map((id) => HERO_BY_ID.get(id)).filter(Boolean);
		const resonance = resonanceFor(selectedHeroes);
		const meta = loadMeta();
		return `
			<section class="screen draft-screen">
				<aside class="mission-brief">
					<p class="eyebrow">单人远征 · 第五战区</p>
					<h1 class="display-title">选三个人，<span class="accent">打一副牌。</span></h1>
					<p class="copy">
						每位英雄把真实技能带进牌组。普通攻击负责节奏，技能负责交换，终极技能负责一锤定音；战后真实装备会改写下一场战斗。
					</p>
					<div class="mission-route" aria-label="一局游戏流程">
						<div class="route-step">
							<strong>选择阵容</strong>
							<span>英雄决定技能池与队伍共鸣</span>
						</div>
						<div class="route-step">
							<strong>穿过五区</strong>
							<span>读敌方意图，安排费用与打断</span>
						</div>
						<div class="route-step">
							<strong>装备成势</strong>
							<span>每场胜利选一件真实装备</span>
						</div>
					</div>
					<div class="team-dock" aria-label="已选择英雄">
						${[0, 1, 2]
							.map((index) => {
								const hero = selectedHeroes[index];
								return hero
									? `<div class="team-slot">
											<img src="${esc(heroArt(hero))}" alt="${esc(hero.name)}" referrerpolicy="no-referrer" />
											<span class="slot-attr attr-${esc(hero.attr)}">${esc(ATTRS[hero.attr]?.short || "全")}</span>
										</div>`
									: '<div class="team-slot"><span class="slot-plus">+</span></div>';
							})
							.join("")}
					</div>
					<div class="resonance ${selectedHeroes.length === 3 ? "active" : ""}">
						<strong>${selectedHeroes.length === 3 ? resonance.title : "队伍共鸣"}</strong>
						<span>${selectedHeroes.length === 3 ? resonance.desc : "选择三名英雄后，根据属性组合获得一项开局优势。"}</span>
					</div>
					<div class="draft-actions">
						<button class="primary-btn" type="button" data-action="start-run" ${selectedHeroes.length === 3 ? "" : "disabled"}>
							${icon("sword")}
							带着 ${selectedHeroes.length}/3 位英雄进入遗迹
						</button>
						${
							game.savedAvailable
								? `<button class="secondary-btn" type="button" data-action="resume-run">${icon("arrow")}继续上次远征</button>`
								: `<button class="secondary-btn" type="button" data-action="new-draft">${icon("dice")}换一组候选</button>`
						}
					</div>
					${
						meta.highestFloor
							? `<p class="copy" style="margin-top:14px;color:var(--faint);font-size:11px">本地纪录：最远抵达第 ${meta.highestFloor} 战区${meta.victories ? ` · ${meta.victories} 次通关` : ""}</p>`
							: ""
					}
				</aside>
				<div class="draft-content">
					<div class="section-line">
						<h2>本次候选英雄</h2>
						<p>点选 3 位 · 数据来自当前版本</p>
					</div>
					<div class="hero-offers">
						${offers
							.map((hero) => {
								const selectedIndex = draft.selected.indexOf(hero.id);
								const passive = passiveForHero(hero);
								return `
									<article
										class="hero-offer ${selectedIndex >= 0 ? "selected" : ""}"
										data-action="select-hero"
										data-hero-id="${hero.id}"
										role="button"
										tabindex="0"
										aria-pressed="${selectedIndex >= 0}"
										aria-label="${selectedIndex >= 0 ? "取消选择" : "选择"}${esc(hero.name)}"
									>
										<div class="hero-portrait">
											<img src="${esc(heroArt(hero))}" alt="${esc(hero.name)}" loading="lazy" referrerpolicy="no-referrer" />
											${attrBadge(hero.attr)}
											<span class="select-marker">${selectedIndex >= 0 ? `已选 ${selectedIndex + 1}` : "选择"}</span>
										</div>
										<div class="hero-card-body">
											<div class="hero-name-row">
												<h3>${esc(hero.name)}</h3>
												<span>${esc(hero.nameEn)}</span>
											</div>
											<div class="role-chips">${roleTags(hero, 3)}</div>
											<div class="ability-mini-list">
												${(hero.abilities || [])
													.filter((ability) => !ability.isInnate)
													.slice(0, 4)
													.map(
														(ability) => `
															<div class="ability-mini" title="${esc(ability.name)}">
																<img src="${esc(abilityArt(ability))}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.src='./assets/placeholder.png';this.onerror=null" />
																<span>${esc(ability.name)}</span>
															</div>
														`,
													)
													.join("")}
											</div>
											<p class="card-effect" style="margin-top:9px;color:var(--faint)">${esc(passive.label)}</p>
										</div>
										<button class="icon-btn inline" type="button" data-action="inspect-hero" data-hero-id="${hero.id}" title="查看${esc(hero.name)}全部技能" aria-label="查看${esc(hero.name)}全部技能">
											${icon("eye", 14)}
										</button>
									</article>
								`;
							})
							.join("")}
					</div>
				</div>
			</section>
		`;
	}

	function renderStatusChips() {
		const battle = game.battle;
		const chips = [];
		if (battle.status.silence > 0) chips.push(`<span class="status-chip bad">沉默 ${battle.status.silence}</span>`);
		if (battle.status.slow > 0) chips.push(`<span class="status-chip bad">减速 ${battle.status.slow}</span>`);
		if (battle.block > 0) chips.push(`<span class="status-chip good">${icon("shield", 11)} 护甲 ${battle.block}</span>`);
		if (game.run.mods.attackBonus > 0) chips.push(`<span class="status-chip good">攻击 +${game.run.mods.attackBonus}</span>`);
		if (game.run.mods.abilityBonus > 0) chips.push(`<span class="status-chip good">技能 +${game.run.mods.abilityBonus}</span>`);
		if (chips.length === 0) chips.push('<span class="status-chip">状态正常</span>');
		return chips.join("");
	}

	function renderEnemyStatus() {
		const enemy = game.battle.enemy;
		const chips = [];
		if ((enemy.stun || 0) > 0) chips.push(`<span class="status-chip good">眩晕 ${enemy.stun}</span>`);
		if ((enemy.weak || 0) > 0) chips.push(`<span class="status-chip good">虚弱 ${enemy.weak}</span>`);
		if ((enemy.silence || 0) > 0) chips.push(`<span class="status-chip good">沉默 ${enemy.silence}</span>`);
		return chips.length ? `<div class="status-row">${chips.join("")}</div>` : "";
	}

	function renderIntent() {
		const battle = game.battle;
		const intent = battle.enemy.intent || createEnemyIntent(battle);
		if ((battle.enemy.stun || 0) > 0) {
			return `
				<div class="intent-card">
					<div class="intent-label">${icon("bolt", 13)} 行动中断</div>
					<h3 class="intent-title">眩晕 ${battle.enemy.stun} 回合</h3>
					<p class="intent-desc">敌人本回合无法行动。控制技能越晚交给关键招式越有效。</p>
					<div class="intent-value">本回合预计伤害：0</div>
				</div>
			`;
		}
		const summary = describeEffects(intent.effects);
		const damage = intent.effects.damage || 0;
		const isUltimate = intent.kind === "ultimate";
		return `
			<div class="intent-card" style="${isUltimate ? "border-color:rgba(242,103,77,.58)" : ""}">
				<div class="intent-label" style="${isUltimate ? "color:var(--dire)" : ""}">${icon(isUltimate ? "bolt" : "eye", 13)} ${isUltimate ? "敌方终极技能" : "敌方意图"}</div>
				<h3 class="intent-title">${esc(intent.name)}</h3>
				<p class="intent-desc">${esc(intent.desc)}</p>
				<div class="intent-value">${esc(summary)}${damage ? ` · 预计 ${damage} 伤害` : ""}</div>
			</div>
		`;
	}

	function renderFloorTrack() {
		return `
			<div class="panel">
				<div class="panel-head"><span>远征路线</span><span>${game.run.floor}/${MAX_FLOOR}</span></div>
				<div class="panel-body floor-track">
					${FLOOR_NAMES.map((name, index) => {
						const floor = index + 1;
						const state = floor < game.run.floor ? "done" : floor === game.run.floor ? "current" : "";
						return `
							<div class="floor-node ${state}">
								<span class="node-dot"><span>${floor < game.run.floor ? "✓" : floor}</span></span>
								<span>${esc(name)}</span>
							</div>
						`;
					}).join("")}
				</div>
			</div>
		`;
	}

	function renderTeamPanel() {
		const battle = game.battle;
		return `
			<div class="panel">
				<div class="panel-head"><span>远征队</span><span>${game.run.resonance.title}</span></div>
				<div class="team-panel">
					${game.run.heroes
						.map(
							(hero) => `
								<div class="team-mini ${battle.lastHeroId === hero.id ? "active" : ""}">
									<img src="${esc(hero.imgCrop)}" alt="" loading="lazy" referrerpolicy="no-referrer" />
									<div>
										<strong>${esc(hero.name)}</strong>
										<span>${esc(ATTRS[hero.attr]?.label || "全才")} · ${hero.id === game.run.heroIds[0] ? "先遣" : "后援"}</span>
									</div>
								</div>
							`,
						)
						.join("")}
				</div>
			</div>
		`;
	}

	function renderCard(card, index) {
		const cost = effectiveCost(card);
		const disabled = !canPlayCard(card);
		const costDiscount = cost < card.cost;
		const reason =
			card.kind === "ultimate" && game.battle.status.silence > 0
				? "被沉默"
				: game.battle.energy < cost
					? "法力不足"
					: "";
		const variant = card.kind === "item" ? "cg-item" : "cg-ability";
		const ultimate = card.kind === "ultimate" ? "cg-ultimate" : "";
		return `
			<button
				class="cg-card ${variant} ${ultimate} ${disabled ? "is-disabled" : ""}"
				type="button"
				data-action="play-card"
				data-card-id="${esc(card.uid)}"
				data-card-index="${index + 1}"
				aria-disabled="${disabled}"
				aria-label="${esc(card.name)}，消耗 ${cost} 点法力，${esc(card.summary)}"
				title="${reason || `${esc(card.name)} · ${esc(card.desc || card.summary)}`}"
			>
				<span class="cg-art">
					<img src="${esc(cardImage(card))}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.src='./assets/placeholder.png';this.onerror=null" />
				</span>
				<span class="cg-cost">${cost}${costDiscount ? "<small>↓</small>" : ""}</span>
				<span class="cg-type">${esc(card.kindLabel)}</span>
				<span class="cg-plate"><span class="cg-name">${esc(card.name)}</span></span>
				<span class="cg-text">${esc(card.summary)}</span>
				<span class="cg-foot">
					<span class="cg-attr attr-${esc(card.attr)}">${esc(ATTRS[card.attr]?.label || "全才")}</span>
					<span class="cg-source">${esc(reason || card.source)}</span>
				</span>
			</button>
		`;
	}

	function renderHand() {
		const battle = game.battle;
		return `
			<div class="hand-zone">
				<div class="hand-header">
					<strong>手牌</strong>
					<span>${battle.hand.length} 张 · 牌库 ${battle.drawPile.length} · 弃牌 ${battle.discardPile.length}</span>
					<span class="hand-hint">数字键 1–5 出牌 · E 结束回合</span>
				</div>
				<div class="hand">
					${battle.hand.map((card, index) => renderCard(card, index)).join("") || '<p class="copy" style="margin:35px auto">没有手牌，结束回合让牌库继续循环。</p>'}
				</div>
				<div class="hand-footer">
					<button class="ghost-btn" type="button" data-action="open-library">${icon("book", 15)}资料馆</button>
					<button class="ghost-btn" type="button" data-action="show-deck">${icon("eye", 15)}查看牌组</button>
					<button class="primary-btn end-turn" type="button" data-action="end-turn">${icon("arrow")}结束回合</button>
				</div>
			</div>
		`;
	}

	function renderBattle() {
		const battle = game.battle;
		const enemy = battle.enemy;
		const intent = enemy.intent || createEnemyIntent(battle);
		return `
			<section class="battle-screen">
				<div class="battle-layout">
					<aside class="battle-rail">
						${renderFloorTrack()}
						${renderTeamPanel()}
					</aside>
					<div class="battle-main">
						<div class="battlefield">
							<img class="battlefield-bg" src="${esc(heroArt(enemy))}" alt="" referrerpolicy="no-referrer" />
							<div class="field-grid">
								<div class="enemy-zone">
									<div class="enemy-identity">
										<div class="enemy-portrait">
											<img src="${esc(heroArt(enemy))}" alt="${esc(enemy.name)}" referrerpolicy="no-referrer" />
										</div>
										<div class="enemy-info">
											<div class="enemy-kicker"><span style="width:6px;height:6px;background:var(--dire);transform:rotate(45deg)"></span>第 ${game.run.floor} 战区 · 守关英雄</div>
											<h1 class="enemy-name">${esc(enemy.name)}</h1>
											<p class="enemy-subline">${esc(enemy.nameEn)} · ${esc((enemy.roles || []).slice(0, 3).map((role) => role.label).join(" / "))}</p>
											${healthMarkup(enemy.hp, enemy.maxHp)}
											${renderEnemyStatus()}
										</div>
									</div>
									${renderIntent()}
								</div>
								<div class="lane-divider" aria-hidden="true"><span></span></div>
								<div class="player-zone">
									<div class="player-profile">
										<div class="player-heading">
											<h2>远征队</h2>
											<span>${esc(game.run.resonance.title)}</span>
										</div>
										${healthMarkup(game.run.hp, game.run.maxHp, "player")}
										<div class="status-row">${renderStatusChips()}</div>
										<div class="player-formation">
											${game.run.heroes
												.map(
													(hero) => `
														<div class="formation-hero" title="${esc(hero.name)}">
															<img src="${esc(hero.imgCrop)}" alt="${esc(hero.name)}" referrerpolicy="no-referrer" />
															<span class="formation-attr attr-${esc(hero.attr)}">${esc(ATTRS[hero.attr]?.short || "全")}</span>
														</div>
													`,
												)
												.join("")}
										</div>
									</div>
									<div class="energy-cluster">
										<div class="energy-orb ${battle.energy === 0 ? "low" : ""}">
											<strong>${battle.energy}</strong>
											<span>法力</span>
										</div>
										<span>${battle.maxEnergy} 点上限</span>
									</div>
								</div>
							</div>
							${battle.comboAttrs.length > 0 ? `<div class="combo-banner">连携 ${battle.comboAttrs.map((attr) => esc(ATTRS[attr]?.short || "全")).join(" → ")}</div>` : ""}
						</div>
						${renderHand()}
					</div>
					<aside class="battle-side">
						<div class="panel">
							<div class="panel-head"><span>战斗记录</span><span>回合 ${battle.turn}</span></div>
							<div class="panel-body combat-log">
								${battle.log
									.slice(0, 7)
									.map((line) => `<div class="log-line ${esc(line.tone || "")}"><span>›</span><span>${esc(line.text)}</span></div>`)
									.join("")}
							</div>
						</div>
						<div class="panel">
							<div class="panel-head"><span>资源</span><span>${game.run.items.length} 件装备</span></div>
							<div class="panel-body">
								<div class="deck-summary">
									<div class="deck-stat"><strong>${battle.drawPile.length}</strong><span>牌库</span></div>
									<div class="deck-stat"><strong>${battle.discardPile.length}</strong><span>弃牌</span></div>
									<div class="deck-stat"><strong>${game.run.items.length}</strong><span>装备</span></div>
								</div>
								<p class="copy" style="margin-top:11px;font-size:10px;line-height:1.55">${esc(intent.effects?.damage ? `敌方本回合意图造成 ${intent.effects.damage} 点伤害。` : "敌方正在建立下一轮优势。")}</p>
							</div>
						</div>
						<div class="panel">
							<div class="panel-head"><span>队伍被动</span><span>${game.run.passives.length}</span></div>
							<div class="panel-body" style="display:grid;gap:7px">
								${game.run.passives
									.map(
										(passive) => `<div class="log-line"><span>+</span><span><strong style="color:var(--bone)">${esc(passive.heroName)}</strong> ${esc(passive.label)}</span></div>`,
									)
									.join("")}
							</div>
						</div>
					</aside>
				</div>
			</section>
		`;
	}

	function renderReward() {
		const reward = game.reward;
		if (!reward) return "";
		return `
			<section class="screen reward-screen">
				<div class="reward-shell">
					<div class="reward-head">
						<p class="eyebrow">战区肃清 · 获得 ${reward.earnedGold} 金币</p>
						<h1 class="display-title">选一件装备，<span class="accent">改写下一副牌。</span></h1>
						<p class="copy">被动装备会立即强化远征队；带有主动效果的装备会作为一张新牌加入牌组。</p>
					</div>
					<div class="reward-cards">
						${reward.options
							.map(
								(option) => `
									<button class="reward-card" type="button" data-action="choose-reward" data-item-key="${esc(option.key)}">
										<div class="reward-item-head">
											<img class="reward-item-icon" src="${esc(option.img)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.src='./assets/placeholder.png';this.onerror=null" />
											<div class="reward-item-title">
												<h3>${esc(option.name)}</h3>
												<span>${esc(option.category)} · ${option.cost.toLocaleString("zh-CN")} 金</span>
											</div>
										</div>
										<div class="reward-effect">${esc(option.effect.label)}</div>
										<p class="reward-desc">${esc(option.desc)}</p>
										<div class="reward-meta">
											<span>${option.effect.active ? "加入牌组" : "立即装备"}</span>
											<span>选择此装备</span>
										</div>
									</button>
								`,
							)
							.join("")}
					</div>
					<div class="reward-actions">
						<button class="secondary-btn" type="button" data-action="reroll-rewards" ${reward.rerolled || game.run.gold < 8 ? "disabled" : ""}>
							${icon("dice")}${reward.rerolled ? "本战已重选" : "花 8 金币重选"}
						</button>
						<button class="ghost-btn" type="button" data-action="skip-reward">${icon("coins")}跳过装备，获得 12 金币</button>
					</div>
				</div>
			</section>
		`;
	}

	function renderEnd() {
		const won = game.phase === "victory";
		const run = game.run;
		const items = run?.items || [];
		const cleared = won ? MAX_FLOOR : Math.max(0, (run?.floor || 1) - 1);
		return `
			<section class="screen end-screen">
				<div class="end-shell">
					<div class="end-sigil">${icon(won ? "trophy" : "sword", 42)}</div>
					<p class="eyebrow" style="${won ? "" : "color:var(--dire)"}">${won ? "王座已破" : "远征中止"}</p>
					<h1 class="display-title">${won ? "天辉刻下了你的名字。" : `止步于${FLOOR_NAMES[Math.max(0, (run?.floor || 1) - 1)]}。`}</h1>
					<p class="copy" style="margin-right:auto;margin-left:auto">${won ? "三英雄、五战区、一副不断生长的牌组。你已经走完这次远征。" : "阵容、费用与装备选择共同决定了终点。换一套组合，下一次会看到完全不同的牌路。"}</p>
					<div class="end-stats">
						<div class="end-stat"><strong>${cleared}/5</strong><span>已清理战区</span></div>
						<div class="end-stat"><strong>${run?.turns || 0}</strong><span>总回合</span></div>
						<div class="end-stat"><strong>${items.length}</strong><span>获得装备</span></div>
						<div class="end-stat"><strong>${run?.gold || 0}</strong><span>剩余金币</span></div>
					</div>
					${
						run?.heroes?.length
							? `<div class="lineup-summary" aria-label="本次远征阵容">
									${run.heroes.map((hero) => `<img src="${esc(hero.imgCrop)}" alt="${esc(hero.name)}" title="${esc(hero.name)}" referrerpolicy="no-referrer" />`).join("")}
								</div>`
							: ""
					}
					<div class="end-actions">
						<button class="primary-btn" type="button" data-action="new-run">${icon("refresh")}再开一局</button>
						<button class="secondary-btn" type="button" data-action="open-library">${icon("book")}浏览英雄与装备</button>
					</div>
				</div>
			</section>
		`;
	}

	function render() {
		if (!game) {
			startDraft();
			return;
		}
		document.title =
			game.phase === "battle"
				? `第 ${game.run.floor} 战区 · 遗迹牌局`
				: game.phase === "draft"
					? "选择阵容 · 遗迹牌局"
					: "遗迹牌局";
		ROOT.innerHTML = `
			${renderTopbar()}
			${game.phase === "draft" ? renderDraft() : ""}
			${game.phase === "battle" ? renderBattle() : ""}
			${game.phase === "reward" ? renderReward() : ""}
			${["victory", "gameover"].includes(game.phase) ? renderEnd() : ""}
		`;
	}

	function openLibrary(tab = "heroes", options = {}) {
		library = {
			tab,
			query: "",
			heroId: options.heroId || null,
			itemKey: options.itemKey || null,
		};
		renderCollection();
		if (!COLLECTION.open) COLLECTION.showModal();
	}

	function renderCollection() {
		const canShowDeck = Boolean(game?.run?.deck);
		const query = library.query.trim().toLowerCase();
		const heroes = HEROES.filter((hero) =>
			`${hero.name} ${hero.nameEn} ${(hero.roles || []).map((role) => role.label).join(" ")} ${ATTRS[hero.attr]?.label || ""}`
				.toLowerCase()
				.includes(query),
		);
		const items = ITEMS.filter((item) =>
			`${item.name} ${item.nameEn} ${item.desc} ${item.attrib} ${item.group}`.toLowerCase().includes(query),
		);
		let body = "";
		if (library.tab === "heroes" && library.heroId) {
			body = renderHeroDetail(HERO_BY_ID.get(library.heroId));
		} else if (library.tab === "items" && library.itemKey) {
			body = renderItemDetail(ITEM_BY_KEY.get(library.itemKey));
		} else if (library.tab === "deck") {
			body = renderDeckLibrary();
		} else if (library.tab === "items") {
			body = `
				<div class="library-grid">
					${items
						.map(
							(item) => `
								<button class="library-item" type="button" data-action="library-item" data-item-key="${esc(item.key)}">
									<img src="${esc(itemArt(item))}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.src='./assets/placeholder.png';this.onerror=null" />
									<span>
										<strong>${esc(item.name)}</strong>
										<span>${esc(item.group || item.sectionLabel || "装备")} · ${item.cost.toLocaleString("zh-CN")} 金</span>
									</span>
								</button>
							`,
						)
						.join("") || '<p class="copy">没有匹配的装备。</p>'}
				</div>
			`;
		} else {
			body = `
				<div class="library-grid">
					${heroes
						.map(
							(hero) => `
								<button class="library-hero" type="button" data-action="library-hero" data-hero-id="${hero.id}">
									<img src="${esc(heroArt(hero))}" alt="" loading="lazy" referrerpolicy="no-referrer" />
									<span>
										<strong>${esc(hero.name)}</strong>
										<span>${esc(hero.nameEn)} · ${esc(ATTRS[hero.attr]?.label || "全才")}</span>
									</span>
								</button>
							`,
						)
						.join("") || '<p class="copy">没有匹配的英雄。</p>'}
				</div>
			`;
		}
		const inDetail =
			(library.tab === "heroes" && library.heroId) || (library.tab === "items" && library.itemKey);
		COLLECTION.innerHTML = `
			<div class="modal-head">
				${
					inDetail
						? `<button class="icon-btn" type="button" data-action="library-back" aria-label="返回列表" title="返回列表">${icon("arrow").replace('class="icon"', 'class="icon" style="transform:rotate(180deg)"')}</button>`
						: ""
				}
				<h2 id="collection-title">${library.tab === "deck" ? "当前牌组" : "英雄与装备资料馆"}</h2>
				<div class="library-tabs" role="tablist" aria-label="资料分类">
					<button class="library-tab ${library.tab === "heroes" ? "active" : ""}" type="button" role="tab" aria-selected="${library.tab === "heroes"}" data-action="library-tab" data-tab="heroes">英雄 ${HEROES.length}</button>
					<button class="library-tab ${library.tab === "items" ? "active" : ""}" type="button" role="tab" aria-selected="${library.tab === "items"}" data-action="library-tab" data-tab="items">装备 ${ITEMS.length}</button>
					${
						canShowDeck
							? `<button class="library-tab ${library.tab === "deck" ? "active" : ""}" type="button" role="tab" aria-selected="${library.tab === "deck"}" data-action="library-tab" data-tab="deck">我的牌组 ${game.run.deck.length}</button>`
							: ""
					}
				</div>
				<button class="icon-btn" type="button" data-action="close-library" aria-label="关闭资料馆" title="关闭">${icon("x")}</button>
			</div>
			${
				library.tab !== "deck" && !inDetail
					? `<div class="library-toolbar">
							<label class="search-box">
								<span class="sr-only">搜索${library.tab === "heroes" ? "英雄" : "装备"}</span>
								${icon("search", 17)}
								<input type="search" data-library-search value="${esc(library.query)}" placeholder="${library.tab === "heroes" ? "搜索英雄、英文名或定位" : "搜索装备、效果或分类"}" autocomplete="off" />
							</label>
						</div>`
					: ""
			}
			<div class="library-content">${body}</div>
		`;
	}

	function renderHeroDetail(hero) {
		if (!hero) return '<p class="copy">没有找到这位英雄。</p>';
		const passive = passiveForHero(hero);
		return `
			<div class="detail-view">
				<aside class="detail-portrait">
					<img src="${esc(heroArt(hero))}" alt="${esc(hero.name)}" referrerpolicy="no-referrer" />
					<div class="role-chips" style="margin-top:12px">${attrBadge(hero.attr)}${roleTags(hero, 4)}</div>
					<h3>${esc(hero.name)}</h3>
					<p>${esc(hero.nameEn)} · 复杂度 ${hero.complexity}</p>
					<div class="item-stat-grid">
						<div><strong>${hero.stats.damageMin}–${hero.stats.damageMax}</strong><span>攻击力</span></div>
						<div><strong>${hero.stats.armor.toFixed(1)}</strong><span>护甲</span></div>
						<div><strong>${hero.stats.moveSpeed}</strong><span>移动速度</span></div>
						<div><strong>${hero.stats.attackRange}</strong><span>攻击距离</span></div>
					</div>
				</aside>
				<div>
					<section class="detail-section">
						<h4>游戏内队伍被动</h4>
						<div class="reward-effect">${esc(passive.label)}</div>
						<p class="prose-block" style="margin-top:9px">${esc(hero.passive?.desc || "根据英雄主属性获得一项队伍共鸣加成。")}</p>
					</section>
					<section class="detail-section">
						<h4>全部技能 · ${(hero.abilities || []).length}</h4>
						${(hero.abilities || [])
							.map(
								(ability) => `
									<div class="ability-detail">
										<img src="${esc(abilityArt(ability))}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.src='./assets/placeholder.png';this.onerror=null" />
										<div>
											<h5>${esc(ability.name)} ${ability.isUltimate ? '<span class="tag hot">终极</span>' : ability.isInnate ? '<span class="tag">先天</span>' : ""}</h5>
											<p>${esc(ability.desc)}</p>
										</div>
									</div>
								`,
							)
							.join("")}
					</section>
				</div>
			</div>
		`;
	}

	function renderItemDetail(item) {
		if (!item) return '<p class="copy">没有找到这件装备。</p>';
		const effect = deriveItemEffect(item);
		return `
			<div class="item-detail-layout">
				<aside>
					<img class="item-detail-icon" src="${esc(itemArt(item))}" alt="${esc(item.name)}" referrerpolicy="no-referrer" onerror="this.src='./assets/placeholder.png';this.onerror=null" />
				</aside>
				<div>
					<div class="section-line">
						<div>
							<h2>${esc(item.name)}</h2>
							<p>${esc(item.nameEn)} · ${esc(item.group || item.sectionLabel || "装备")}</p>
						</div>
						<span class="tag" style="color:var(--gold)">${item.cost.toLocaleString("zh-CN")} 金</span>
					</div>
					<section class="detail-section">
						<h4>在牌局中</h4>
						<div class="reward-effect">${esc(effect.label)}</div>
					</section>
					<section class="detail-section">
						<h4>装备效果</h4>
						<p class="prose-block">${esc(item.desc || item.attrib || "这件装备没有额外说明。")}</p>
						${item.attrib ? `<p class="prose-block" style="margin-top:10px">${esc(item.attrib)}</p>` : ""}
						${item.notes ? `<p class="prose-block" style="margin-top:10px;color:var(--faint)">${esc(item.notes)}</p>` : ""}
					</section>
					${
						item.lore
							? `<section class="detail-section"><h4>背景</h4><p class="prose-block" style="font-style:italic">${esc(item.lore)}</p></section>`
							: ""
					}
				</div>
			</div>
		`;
	}

	function renderDeckLibrary() {
		if (!game?.run?.deck?.length) return '<p class="copy">当前没有牌组。</p>';
		const counts = new Map();
		for (const card of game.run.deck) {
			const current = counts.get(card.name) || { card, count: 0 };
			current.count += 1;
			counts.set(card.name, current);
		}
		return `
			<div class="library-grid">
				${[...counts.values()]
					.map(
						({ card, count }) => `
							<div class="library-item" style="cursor:default">
								<img src="${esc(cardImage(card))}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.src='./assets/placeholder.png';this.onerror=null" />
								<span>
									<strong>${esc(card.name)}${count > 1 ? ` ×${count}` : ""}</strong>
									<span>${esc(card.kindLabel)} · ${esc(card.summary)}</span>
								</span>
							</div>
						`,
					)
					.join("")}
			</div>
		`;
	}

	function renderHelp() {
		HELP.innerHTML = `
			<div class="modal-head">
				<h2 id="help-title">怎么玩</h2>
				<button class="icon-btn" type="button" data-action="close-help" aria-label="关闭玩法说明" title="关闭">${icon("x")}</button>
			</div>
			<div class="help-content">
				<h3>一局游戏</h3>
				<p>选择 3 位英雄，带着他们真实的 DOTA2 技能进入 5 个战区。战斗胜利后从真实装备中选一件，装备会永久强化这次远征。</p>
				<h3>每回合</h3>
				<ol>
					<li>查看敌人的招式与预计伤害。</li>
					<li>消耗法力打出手牌。技能可以造成伤害、获得护甲、治疗、抽牌或施加控制。</li>
					<li>结束回合后，敌人按预告行动。你的护甲会先抵消伤害。</li>
				</ol>
				<h3>关键决策</h3>
				<p><strong>费用：</strong>普通攻击便宜，终极技能昂贵。每回合只有 3 到 4 点法力。</p>
				<p><strong>控制：</strong>眩晕会让敌人跳过整次行动，沉默会让敌人无法使用终极技能，虚弱会压低它下一次伤害。</p>
				<p><strong>连携：</strong>同一回合依次打出三种不同属性的牌，会返还 1 点法力。</p>
				<p><strong>阵容：</strong>同属性或三相属性会触发队伍共鸣，开局的牌路因此不同。</p>
				<h3>快捷键</h3>
				<p>数字键 1–5 打出手牌，E 结束回合。所有按钮都可以用 Tab 与 Enter 操作。</p>
				<p style="color:var(--faint);margin-top:22px">数据来自 DOTA2 官方英雄与装备接口。卡牌效果为牌局规则转化，并非游戏内数值一比一复刻。</p>
			</div>
		`;
		if (!HELP.open) HELP.showModal();
	}

	function selectedHeroIds() {
		return game?.draft?.selected || [];
	}

	function selectDraftHero(heroId) {
		const selected = game.draft.selected;
		const existing = selected.indexOf(heroId);
		if (existing >= 0) {
			selected.splice(existing, 1);
		} else if (selected.length >= 3) {
			showToast("一支远征队只能带 3 位英雄", "bad");
			return;
		} else {
			selected.push(heroId);
		}
		playTone("click");
		render();
	}

	function confirmNewRun() {
		if (game?.run && ["battle", "reward"].includes(game.phase)) {
			if (!window.confirm("当前远征尚未结束，确定放弃并重新选人吗？")) return;
		}
		if (resolveTimer) clearTimeout(resolveTimer);
		startDraft();
	}

	ROOT.addEventListener("click", (event) => {
		const target = event.target.closest("[data-action]");
		if (!target) return;
		const action = target.dataset.action;
		switch (action) {
			case "select-hero": {
				const heroId = Number(target.dataset.heroId);
				if (heroId) selectDraftHero(heroId);
				break;
			}
			case "inspect-hero":
				openLibrary("heroes", { heroId: Number(target.dataset.heroId) });
				break;
			case "start-run":
				startRun(selectedHeroIds());
				break;
			case "new-draft":
				startDraft();
				break;
			case "resume-run":
				resumeSavedRun();
				break;
			case "new-run":
				confirmNewRun();
				break;
			case "open-library":
				openLibrary(game?.phase === "battle" ? "heroes" : "heroes");
				break;
			case "open-help":
				renderHelp();
				break;
			case "show-deck":
				openLibrary("deck");
				break;
			case "toggle-audio": {
				audioEnabled = !audioEnabled;
				saveMeta({ audioEnabled });
				if (audioEnabled) playTone("click");
				render();
				break;
			}
			case "play-card":
				playCard(target.dataset.cardId);
				break;
			case "end-turn":
				endTurn();
				break;
			case "choose-reward":
				applyItemReward(target.dataset.itemKey);
				break;
			case "reroll-rewards":
				rerollRewards();
				break;
			case "skip-reward":
				skipReward();
				break;
			default:
				break;
		}
	});

	COLLECTION.addEventListener("click", (event) => {
		if (event.target === COLLECTION) {
			COLLECTION.close();
			return;
		}
		const target = event.target.closest("[data-action]");
		if (!target) return;
		const action = target.dataset.action;
		if (action === "close-library") {
			COLLECTION.close();
			return;
		}
		if (action === "library-tab") {
			library.tab = target.dataset.tab;
			library.heroId = null;
			library.itemKey = null;
			library.query = "";
			renderCollection();
			return;
		}
		if (action === "library-hero") {
			library.heroId = Number(target.dataset.heroId);
			renderCollection();
			COLLECTION.querySelector(".library-content")?.scrollTo(0, 0);
			return;
		}
		if (action === "library-item") {
			library.itemKey = target.dataset.itemKey;
			renderCollection();
			COLLECTION.querySelector(".library-content")?.scrollTo(0, 0);
			return;
		}
		if (action === "library-back") {
			library.heroId = null;
			library.itemKey = null;
			renderCollection();
		}
	});

	COLLECTION.addEventListener("input", (event) => {
		const input = event.target.closest("[data-library-search]");
		if (!input) return;
		library.query = input.value;
		const cursor = input.selectionStart;
		renderCollection();
		const next = COLLECTION.querySelector("[data-library-search]");
		if (next) {
			next.focus();
			next.setSelectionRange(cursor, cursor);
		}
	});

	HELP.addEventListener("click", (event) => {
		if (event.target === HELP) {
			HELP.close();
			return;
		}
		const target = event.target.closest("[data-action]");
		if (target?.dataset.action === "close-help") HELP.close();
	});

	document.addEventListener("keydown", (event) => {
		if (COLLECTION.open || HELP.open) return;
		const tag = event.target?.tagName?.toLowerCase();
		if (["input", "textarea", "select"].includes(tag)) return;
		if (game?.phase === "draft") {
			if ((event.key === "Enter" || event.key === " ") && event.target.matches?.(".hero-offer")) {
				event.preventDefault();
				selectDraftHero(Number(event.target.dataset.heroId));
			}
			return;
		}
		if (game?.phase !== "battle" || !game.battle || game.battle.animating) return;
		if (/^[1-5]$/.test(event.key)) {
			const card = game.battle.hand[Number(event.key) - 1];
			if (card) {
				event.preventDefault();
				playCard(card.uid);
			}
		} else if (event.key.toLowerCase() === "e") {
			event.preventDefault();
			endTurn();
		} else if (event.key.toLowerCase() === "l") {
			event.preventDefault();
			openLibrary("heroes");
		}
	});

	const saved = loadSavedRun();
	if (saved) {
		game = saved;
		render();
	} else {
		startDraft();
	}
})();
