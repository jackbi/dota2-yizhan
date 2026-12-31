import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { MILI_ITEM_CATALOG } from '../src/data/miliItemCatalog.ts';
import type { RawHandbook } from './miliGuideFixtures.ts';

/**
 * 从 2026-12-30 图鉴快照生成页面消费的详细资料。
 *
 * 运行：node --experimental-strip-types scripts/buildMiliAtlasData.ts
 *
 * 固定规则：
 * - 所有装备必须能在 miliItemCatalog 找到图标，否则直接失败。
 * - 装备按快照顺序（古董 → 商店 → 组件，组内价格降序）输出，不改写来源顺序。
 * - 英雄技能、关卡、齿轮路线与技巧保持快照顺序；检查脚本会独立核对数量和首尾项。
 */

const handbook = JSON.parse(
	readFileSync(new URL('./fixtures/midway-handbook-2026-12-30.json', import.meta.url), 'utf8'),
) as RawHandbook;

const catalog = MILI_ITEM_CATALOG as Record<string, { name: string; img: string }>;

const equipment = handbook.equipment.map((item) => {
	const entry = catalog[item.key];
	if (!entry) throw new Error(`装备目录缺少 ${item.key}（${item.name}）`);
	if (!item.name.trim()) throw new Error(`装备缺少中文名：${item.key}`);
	if (!entry.img.trim()) throw new Error(`装备缺少图标：${item.key}`);
	for (const group of item.recipe?.components ?? []) {
		for (const component of group) {
			if (!catalog[component]) {
				throw new Error(`${item.name} 的合成组件 ${component} 未登记在装备目录`);
			}
		}
	}
	for (const target of item.buildsInto) {
		if (!catalog[target]) {
			throw new Error(`${item.name} 的升级目标 ${target} 未登记在装备目录`);
		}
	}
	return { ...item, img: entry.img };
});

if (equipment.length !== 183) throw new Error(`装备数量异常：${equipment.length}`);
if (handbook.souvenirs.length !== 186) throw new Error(`纪念品数量异常：${handbook.souvenirs.length}`);
if (handbook.heroes.length !== 31) throw new Error(`英雄数量异常：${handbook.heroes.length}`);
if (handbook.stages.bosses.length !== 9) throw new Error(`首领数量异常：${handbook.stages.bosses.length}`);
if (handbook.stages.monsters.length !== 33) throw new Error(`怪物数量异常：${handbook.stages.monsters.length}`);
if (handbook.stages.npcs.length !== 16) throw new Error(`NPC 数量异常：${handbook.stages.npcs.length}`);
if (handbook.stages.rounds.length !== 15) throw new Error(`关卡数量异常：${handbook.stages.rounds.length}`);
if (handbook.cogs.routes.length !== 8 || handbook.cogs.nodeCount !== 64) {
	throw new Error('齿轮升级树数量异常');
}
const skillCount = handbook.heroes.reduce((sum, hero) => sum + hero.abilities.length, 0);
if (skillCount !== 153) throw new Error(`改版技能数量异常：${skillCount}`);

const meta = {
	...handbook.meta,
	equipmentCount: equipment.length,
	antiqueCount: equipment.filter((item) => item.kind === 'antique').length,
	shopCount: equipment.filter((item) => item.kind === 'shop').length,
	componentCount: equipment.filter((item) => item.kind === 'component').length,
	bossCount: handbook.stages.bosses.length,
	monsterCount: handbook.stages.monsters.length,
	npcCount: handbook.stages.npcs.length,
	roundCount: handbook.stages.rounds.length,
	skillCount,
	cogRouteCount: handbook.cogs.routes.length,
	cogNodeCount: handbook.cogs.nodeCount,
	tipCount: handbook.tips.length,
};

const json = (value: unknown): string => JSON.stringify(value, null, '\t');

const output = `/**
 * 迷乱奇境详细图鉴快照（生成文件，勿手改）。
 *
 * 运行 \`node --experimental-strip-types scripts/buildMiliAtlasData.ts\` 重建。
 *
 * 来源：https://miluantujian.com/ 公开游戏资料，图鉴日期 ${handbook.meta.built}，客户端版本 ${handbook.meta.gameVersion}。
 * 页面对数值、效果与机制只做站内重组展示，具体以游戏内为准；
 * 关卡首领技能说明为本站基于结构化数值重新整理，不搬运来源页面的叙述文案。
 */
export type MiliEquipmentKind = 'antique' | 'shop' | 'component';

export type MiliEquipmentValue = {
	label: string;
	value: string;
};

export type MiliEquipmentRecipe = {
	cost: number;
	components: string[][];
};

export type MiliEquipment = {
	key: string;
	name: string;
	nameEn: string;
	img: string;
	kind: MiliEquipmentKind;
	cost: number;
	totalCost: number;
	slots: number;
	dc: boolean;
	npcReward: boolean;
	effect: string;
	values: MiliEquipmentValue[];
	notes: string[];
	recipe: MiliEquipmentRecipe | null;
	buildsInto: string[];
	heroes: string[];
};

export type MiliHeroSkill = {
	id: string;
	name: string;
	desc: string;
	cooldown: string | null;
	manacost: string | null;
	values: MiliEquipmentValue[];
};

export type MiliUnlockGroup = 'initial' | 'cogs' | 'story' | 'new';

export type MiliHeroHandbook = {
	npc: string;
	name: string;
	attrName: string;
	unlock: { cost: number; requires: string[] } | null;
	unlockGroup: MiliUnlockGroup;
	abilities: MiliHeroSkill[];
};

export type MiliStageEncounter = {
	lane: string | null;
	name: string;
	sec: number | null;
};

export type MiliStageRound = {
	n: number;
	name: string;
	kind: string;
	gold: number;
	shopMax: number | null;
	reroll: number | null;
	after: string[];
	encounters: MiliStageEncounter[];
	bosses: Array<{ name: string; lane: string }>;
	chicken: number | null;
};

export type MiliBossAbility = {
	name: string;
	cd: string | null;
	type: string | null;
	note: string;
	scale: string[];
};

export type MiliBoss = {
	key: string;
	name: string;
	act: string;
	lane: string;
	title: string;
	hp: number;
	armor: number;
	mr: number;
	ms: number;
	range: number;
	melee: boolean;
	dmg: [number, number] | null;
	minAsc: number | null;
	abilities: MiliBossAbility[];
};

export type MiliMonster = {
	key: string;
	name: string;
	hp: number;
	armor: number;
	mr: number;
	ms: number;
	range: number;
	melee: boolean;
	dmg: [number, number] | null;
	appears: string[];
};

export type MiliNpc = {
	id: string;
	name: string;
	where: {
		type: string;
		rounds?: number[];
		chance?: number;
		minAsc?: number;
		pick?: number;
		back?: number;
		hid?: number;
	};
	line: string;
	options: Array<{ name: string; desc: string }>;
};

export type MiliCogsNode = {
	id: string;
	title: string;
	desc: string;
	cost: number;
	value: string | number | null;
};

export type MiliCogsRoute = {
	key: string;
	name: string;
	totalCost: number;
	nodes: MiliCogsNode[];
};

export type MiliTip = {
	kind: '秘闻' | '奇技';
	highlight: string;
	title: string;
	body: string;
};

export const MILI_ATLAS_META = ${json(meta)} as const;

export const MILI_EQUIPMENT: readonly MiliEquipment[] = ${json(equipment)};

export const MILI_HERO_HANDBOOK: readonly MiliHeroHandbook[] = ${json(handbook.heroes)};

export const MILI_STAGES = ${json(handbook.stages)} as const;

export const MILI_COGS = ${json(handbook.cogs)} as const;

export const MILI_TIPS: readonly MiliTip[] = ${json(handbook.tips)};
`;

const target = fileURLToPath(new URL('../src/data/miliAtlasData.ts', import.meta.url));
writeFileSync(target, output);
console.log(
	`miliAtlasData.ts 已生成：${equipment.length} 件装备、${handbook.heroes.length} 位英雄 ${skillCount} 个改版技能、${handbook.stages.bosses.length} 个首领、${handbook.stages.monsters.length} 种怪物、${handbook.stages.npcs.length} 位 NPC、${handbook.stages.rounds.length} 关、${handbook.cogs.nodeCount} 个齿轮节点、${handbook.tips.length} 条技巧`,
);
