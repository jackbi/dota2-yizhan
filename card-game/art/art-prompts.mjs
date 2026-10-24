/**
 * 美术提示词与素材清单
 *
 * 把 data/heroes.js 与 data/items.js 变成三类可生成素材：
 *   hero     768×512  半身像，锚点表见 hero-anchors.mjs
 *   ability  512×512  技能图标，母题由技能名与描述推出
 *   item     512×512  装备图标，物件以英文 key 为准
 *
 * 提示词模板与 style-system.md §3 一一对应，改模板时同步改文档。
 */

import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import vm from "node:vm";

// ---------------------------------------------------------------- 内容数据

/** slug 只从英文名派生，绝不使用数字 ID——内容表重建会让 ID 漂移 */
export function slugOf(nameEn) {
	return String(nameEn)
		.replace(/([a-z0-9])([A-Z])/g, "$1-$2")
		.replace(/[\s_]+/g, "-")
		.replace(/[^a-zA-Z0-9-]/g, "")
		.replace(/-+/g, "-")
		.replace(/^-|-$/g, "")
		.toLowerCase();
}

/** 装备 key 直接用，只做安全字符收敛 */
export function itemSlug(key) {
	return String(key)
		.replace(/[^a-zA-Z0-9]+/g, "-")
		.replace(/^-|-$/g, "")
		.toLowerCase();
}

/**
 * 官方素材里有一部分图标其实是一张统一的占位图（DOTA2 logo）。
 * 拿它当垫图，模型会把 logo 重画一遍，还顺手编出伪中文——这类资产必须走文生图。
 *
 * @returns {(imgPath: string) => boolean} 传入数据里的 img 路径，判断是否为占位图
 */
export function createPlaceholderProbe(root) {
	const hashOf = (path) => createHash("sha256").update(readFileSync(path)).digest("hex");
	const placeholderPath = resolve(root, "assets/placeholder.png");
	if (!existsSync(placeholderPath)) return () => false;
	const placeholderHash = hashOf(placeholderPath);
	const cache = new Map();
	return (imgPath) => {
		if (!imgPath || /^https?:/.test(imgPath)) return true;
		const local = resolve(root, imgPath.replace(/^\.\//, ""));
		if (!existsSync(local)) return true;
		if (!cache.has(local)) cache.set(local, hashOf(local) === placeholderHash);
		return cache.get(local);
	};
}

export function loadContent(root = resolve(import.meta.dirname, "..")) {
	const ctx = { window: {} };
	vm.createContext(ctx);
	for (const file of ["data/heroes.js", "data/items.js"]) {
		vm.runInContext(readFileSync(resolve(root, file), "utf8"), ctx);
	}
	const heroes = ctx.window.DOTA_HEROES?.heroes;
	const items = ctx.window.DOTA_ITEMS?.items;
	if (!Array.isArray(heroes) || !Array.isArray(items)) {
		throw new Error("data/heroes.js 或 data/items.js 结构不对：找不到 heroes / items 数组");
	}
	return { heroes, items };
}

// ---------------------------------------------------------------- 文本清洗

function clean(text, limit = 110) {
	const flat = String(text || "")
		.replace(/\r?\n+/g, " ")
		.replace(/%%/g, "%")
		.replace(/\s+/g, " ")
		.trim();
	const clipped = flat.length > limit ? `${flat.slice(0, limit)}……` : flat;
	// 原文常自带句号，拼进模板就会变成"。。"
	return clipped.replace(/[。；;,.、]+$/, "");
}

// ---------------------------------------------------------------- 英雄

export function heroPrompt(hero) {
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
硬性要求：大色块、低细节密度、剪影清晰、标志物是认真画出来的立体物件而不是扁平贴纸，主体居中并留出安全边距，头部不被裁切，缩小到 148 像素宽仍能认出是谁。`;
}

// ---------------------------------------------------------------- 技能

/**
 * 材质词典。
 *
 * 只决定"这东西是什么做的、什么颜色"，不决定形状——形状由技能名负责。
 * 先匹配先赢，顺序即优先级：具体的（火焰、寒冰）排在抽象的（奥术）前面。
 */
const MATERIALS = [
	[/火焰|燃烧|点燃|烈焰|火球|灼烧|炎|爆炸|爆裂|熔岩/, "火焰"],
	[/寒冰|冰霜|冻结|冰冻|霜|寒|雪|冰封|冰晶|极寒/, "寒冰与霜晶"],
	[/闪电|雷电|雷|电击|电场|电弧|雷击|静电/, "电弧"],
	[/剧毒|毒素|中毒|瘴气|腐蚀|酸|瘟疫|腐化|枯萎/, "毒液"],
	[/护盾|护甲|壁垒|格挡|减伤|免疫|抵挡/, "凝固的光"],
	[/沉默|禁言|缄默|封印|禁制|禁锢/, "发光的符文"],
	[/眩晕|昏迷|晕眩|击晕|震慑|束缚|缠绕|定身/, "铁链与星光"],
	[/吸血|生命偷取|吸取生命|汲取|献祭生命/, "血"],
	[/传送|闪烁|跃迁|瞬移|位移|跃击/, "空间裂隙的紫光"],
	[/时间|时光|回溯|倒流|静止/, "琥珀色的时间光"],
	[/灵魂|魂魄|亡魂|死灵|鬼|幽灵|骷髅/, "幽绿色的魂火"],
	[/大地|岩石|碎石|土壤|山脉|地裂|陷地/, "粗糙的岩石"],
	[/风暴|狂风|气流|飓风|旋风|疾风|风/, "流动的气流"],
	[/水|潮汐|海浪|洪流|河流|水波|深海/, "海水"],
	[/月光|月|星辰|星空|星辉/, "月光"],
	[/幻象|分身|残影|镜像|影/, "半透明的影"],
	[/召唤|契约|召唤物|仆从|生物|群/, "召唤阵的绿光"],
	[/陷阱|地雷|炸弹|爆炸物|爆破/, "火药与火星"],
	[/治疗|治愈|恢复|回复|复苏|生机|再生|回春/, "翠绿的治愈光"],
	[/祝福|圣光|神圣|光辉|守护/, "暖白色的圣光"],
	[/诅咒|厄运|灾难|毁灭|末日/, "暗红的凶光"],
	[/箭|射击|箭矢|弩|狙击|齐射/, "箭簇的冷光"],
	[/剑|刃|斩|劈|刀|刺击|挥砍/, "打磨过的钢"],
	[/斧|劈砍|重击|锤|棍/, "厚重的铁"],
	[/拳|爪|撕咬|撕扯/, "兽爪的光痕"],
	[/血|鲜血|放血|血祭/, "血"],
	[/魔法|法力|奥术|秘法|法术|能量|充能/, "内部分层的魔法能量"],
	[/驱散|净化|解除|反制/, "向外扩散的清净光"],
	[/移动|速度|加速|疾行|奔跑|冲撞/, "速度的残光"],
	[/金币|金钱|财富|贪婪|赏金/, "金币的金光"],
	[/变身|形体|形态|化身|野性/, "变形的轮廓光"],
	[/迷雾|雾|隐蔽|潜行|隐身/, "淡雾"],
];

const DEFAULT_MATERIAL = "发光的法术能量";


/**
 * 只取"材质"，不取"形状"。
 *
 * 早期版本让元素词决定整个母题，结果同一英雄的六张技能卡全是火焰，
 * 摆在牌组里分不出是哪个技能。现在形状一律由技能名决定，
 * 元素词只用来定材质与配色。
 */
function materialOf(text) {
	for (const [pattern, material] of MATERIALS) {
		if (pattern.test(text)) return material;
	}
	return DEFAULT_MATERIAL;
}

/** 技能配色沿用英雄主色，牌桌上才能一眼归到同一个英雄 */
function heroTint(palette) {
	const parts = String(palette || "")
		.split("+")
		.map((s) => s.trim())
		.filter(Boolean);
	if (!parts.length) return "深色为主，最多四个颜色";
	const picked = parts.slice(0, 2).join("与");
	return `${picked}为主色，最多四个颜色`;
}

export function abilityPrompt(entry) {
	const material = materialOf(`${entry.name} ${entry.desc}`);
	return `卡牌游戏技能图标，正方形，画面里只有一个符号。
这个符号是 ${entry.heroName} 的技能 ${entry.name} 的意象，用${material}做成的单一图形。
只画这个图形本身：不要在画面上写出技能名，不要出现任何文字、数字或字符。
不要画人物、施法者、场景或边框。
配色：${heroTint(entry.palette)}。
画风：1980-90 年代日本手绘奇幻动画，水彩与水粉，干净深棕墨线，柔和赛璐璐阴影。
硬性要求：符号居中，占画面约 70%，粗轮廓、大色块、低细节密度，缩到 40 像素仍能辨认；背景是极简的深色渐变。`;
}

// ---------------------------------------------------------------- 装备

/** 装备要具体到"这是什么器物"，英文 key 本身就是物件名，比中文译名更准 */
function itemObject(entry) {
	const words = String(entry.nameEn || entry.key || "")
		.replace(/[_-]+/g, " ")
		.trim();
	return words;
}

export function itemPrompt(entry) {
	const object = itemObject(entry);
	// desc 是数值说明（"+10 攻击力"），对画面没有信息量；lore 才有材质与气质
	const lore = clean(entry.lore, 60);
	const lines = [
		"卡牌游戏装备图标，正方形，画面里只有一个物件。",
		`物件：${entry.name}${object && object !== entry.name ? `（${object}）` : ""}。`,
		"画出这个物件本身：结构、材质、做旧程度都要符合它的名字，不要把名字写成文字。",
	];
	if (lore) lines.push(`气质：${lore}。`);
	lines.push(
		"画风：1980-90 年代日本手绘奇幻动画的道具设定稿，水彩与水粉，干净深棕墨线，柔和赛璐璐阴影，纸面颗粒。",
		"硬性要求：物件居中，略微俯视的四分之三角度，占画面约 70%，厚实立体、材质明确（金属要有暗部，布料要有褶皱），四个主色以内，缩到 48 像素仍能看清是什么；背景是极简的深色渐变，不要手、不要人物、不要场景、不要边框、不要文字。",
	);
	return lines.join("\n");
}

/**
 * 合成图纸共用一张图。
 *
 * 官方素材里 105 件「图纸（xxx）」用的是同一张 logo 占位图，它们本身不是装备，
 * 而是一张卷轴的合成说明。逐张生成没有意义，统一画一卷羊皮纸图纸即可。
 */
export function recipeScrollPrompt() {
	return [
		"卡牌游戏道具图标，正方形，画面里只有一个物件。",
		"物件：一卷展开一半的旧羊皮纸图纸，纸面泛黄、有折痕和破损的毛边，两端卷起。",
		"纸面上用褪色的褐色墨迹画着简单的结构示意线，只有线条与箭形标记，没有任何文字、字母或数字。",
		"画风：1980-90 年代日本手绘奇幻动画的道具设定稿，水彩与水粉，干净深棕墨线，柔和赛璐璐阴影，纸面颗粒。",
		"硬性要求：物件居中，略微俯视的四分之三角度，占画面约 70%，厚实立体，四个主色以内，缩到 48 像素仍能看出是卷轴；背景是极简的深色渐变，不要手、不要人物、不要场景、不要边框、不要文字。",
	].join("\n");
}

export const NEGATIVE_ICON =
	"文字，汉字，中文，字符，招牌，数字，字母，logo，水印，签名，边框，UI，原版游戏图标，" +
	"照片写实，3D渲染，塑料高光，镜面反射，人物，小人，施法者，角色剪影，全身像，手，" +
	"多余物体，场景，背景风景，杂乱背景，低清晰度，模糊，抠图白底";
