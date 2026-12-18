import {
	GRID_SIZE,
	LANE_PATHS,
	MAP_BUILDINGS,
	PLAYFIELD,
	RIVER_PATH,
	ROSHAN_PITS,
	toCanvas,
	type MapBuilding,
} from '../lib/dotaMap';
import {
	resolveReplayPlayerColor,
	type ReplayPalette,
	type ReplayPlayerColorToken,
} from '../lib/replayPalette';

/**
 * 地图回放的 Canvas 渲染层。
 *
 * 坐标固定为 1024×1024，底图只画一次并缓存到离屏 canvas；每帧只重绘建筑、眼位、
 * 肉山、尾迹与英雄头像。DOM 接线、网络请求、播放控制与命中测试留在 matchPlayback.ts。
 */

export const REPLAY_SIZE = 1024;
export const REPLAY_VIEW_PAD = 28;
export const REPLAY_UNIT = (REPLAY_SIZE - REPLAY_VIEW_PAD * 2) / (PLAYFIELD.x1 - PLAYFIELD.x0);
export const REPLAY_TRAIL_SECONDS = 40;

const FONT = 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

/**
 * 底图专用美术色：只描述地形、河道、树林与材质层次，不用于按钮、状态或阵营语义。
 * 天辉/夜魇、眼位、文字与控件等语义色统一来自 global.css 的 CSS 变量。
 */
const MAP_ART = {
	terrain: ['#172820', '#11191e', '#28181b'],
	treesRadiant: ['rgba(84,151,116,.22)', 'rgba(63,122,96,.20)', 'rgba(112,170,132,.16)'],
	treesDire: ['rgba(112,116,113,.18)', 'rgba(132,96,101,.15)', 'rgba(154,128,117,.12)'],
	treeRim: 'rgba(229,243,233,.04)',
	riverShadow: 'rgba(4,10,14,.82)',
	riverDeep: 'rgba(22,56,72,.88)',
	riverShallow: 'rgba(83,155,184,.24)',
	riverSpark: 'rgba(180,230,248,.25)',
	pitGlowInner: 'rgba(46,112,139,.34)',
	pitGlowOuter: 'rgba(22,66,85,.18)',
	pitRing: 'rgba(125,211,252,.32)',
	pitRingSoft: 'rgba(125,211,252,.16)',
	laneUnderlay: 'rgba(4,7,10,.76)',
	laneBed: 'rgba(176,160,137,.19)',
	laneDust: 'rgba(236,222,198,.30)',
	vignetteEdge: 'rgba(0,0,0,.28)',
	roshanBody: 'rgba(39,28,20,.94)',
	shadow: 'rgba(0,0,0,.85)',
} as const;

export interface ReplayMetaPlayer {
	heroId: number;
	name: string;
	img: string;
	accountName: string;
	isRadiant: boolean;
	kills: number;
	deaths: number;
	assists: number;
	observer: number;
	sentry: number;
	taken: number;
	colorToken: ReplayPlayerColorToken;
}

export interface ReplayMeta {
	matchId: number;
	duration: number;
	players: ReplayMetaPlayer[];
}

export interface ReplayPlaybackPlayer {
	heroId: number;
	isRadiant: boolean;
	/** 扁平三元组 `[t, x, y, …]`。 */
	points: number[];
}

export interface ReplayPlaybackWard {
	t: number;
	x: number;
	y: number;
	kind: string;
	side: 0 | 1 | null;
	end: number | null;
}

export interface ReplayPlayback {
	matchId: number;
	durationSeconds: number;
	players: ReplayPlaybackPlayer[];
	wards: ReplayPlaybackWard[];
	roshan: number[];
	falls: { t: number; npcId: number; side: number }[];
}

export interface ReplayTokenBounds {
	heroId: number;
	x: number;
	y: number;
	radius: number;
}

interface ReplayActor {
	info: ReplayMetaPlayer;
	image: HTMLImageElement | null;
	rawX: number;
	rawY: number;
	tokenX: number;
	tokenY: number;
	radius: number;
	trail: [number, number][];
	isFocus: boolean;
	isSelected: boolean;
}

export interface ReplayFrameInput {
	fieldCanvas: HTMLCanvasElement;
	playback: ReplayPlayback | null;
	time: number;
	metaByHero: ReadonlyMap<number, ReplayMetaPlayer>;
	tokenImages: ReadonlyMap<number, HTMLImageElement>;
	fallTime: ReadonlyMap<number, number>;
	showWards: boolean;
	selectedHero: number | null;
	focusHero: number | null;
	palette: ReplayPalette;
}

function project(x: number, y: number): [number, number] {
	const [cx, cy] = toCanvas(x, y);
	return [
		(cx - PLAYFIELD.x0) * REPLAY_UNIT + REPLAY_VIEW_PAD,
		(cy - (GRID_SIZE - PLAYFIELD.y1)) * REPLAY_UNIT + REPLAY_VIEW_PAD,
	];
}

function sideColor(palette: ReplayPalette, side: boolean | number): string {
	if (typeof side === 'boolean') return side ? palette.radiant : palette.dire;
	return side === 1 ? palette.dire : palette.radiant;
}

function withAlpha(color: string, alpha: number): string {
	const hex = color.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
	if (hex) {
		const value = Number.parseInt(hex[1]!.length === 3 ? hex[1]!.replace(/(.)/g, '$1$1') : hex[1]!, 16);
		return `rgba(${(value >> 16) & 255},${(value >> 8) & 255},${value & 255},${alpha})`;
	}
	const rgb = color.trim().match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);
	if (rgb) return `rgba(${rgb[1]},${rgb[2]},${rgb[3]},${alpha})`;
	return color;
}

export function createReplayField(palette: ReplayPalette): HTMLCanvasElement | null {
	const fieldCanvas = document.createElement('canvas');
	fieldCanvas.width = REPLAY_SIZE;
	fieldCanvas.height = REPLAY_SIZE;
	const fieldContext = fieldCanvas.getContext('2d');
	if (!fieldContext) return null;
	renderField(fieldContext, palette);
	return fieldCanvas;
}

export function renderFallbackBackground(ctx: CanvasRenderingContext2D, palette: ReplayPalette): void {
	ctx.fillStyle = palette.mapVoid;
	ctx.fillRect(0, 0, REPLAY_SIZE, REPLAY_SIZE);
}

export function renderReplayFrame(ctx: CanvasRenderingContext2D, input: ReplayFrameInput): ReplayTokenBounds[] {
	ctx.clearRect(0, 0, REPLAY_SIZE, REPLAY_SIZE);
	ctx.drawImage(input.fieldCanvas, 0, 0);
	renderStaticLayer(ctx, input.time, input.fallTime, input.palette);
	return renderActors(ctx, input);
}

function renderActors(ctx: CanvasRenderingContext2D, input: ReplayFrameInput): ReplayTokenBounds[] {
	const { playback, time, palette } = input;
	if (!playback) return [];

	if (input.showWards) {
		for (const ward of playback.wards) {
			if (time < ward.t) continue;
			if (ward.end !== null && time >= ward.end) continue;
			const [x, y] = project(ward.x, ward.y);
			const fill = ward.kind === 'SENTRY' ? palette.wardSentry : palette.radiant;
			const stroke = ward.side === null ? withAlpha(palette.ink, 0.85) : sideColor(palette, ward.side);
			drawWard(ctx, x, y, fill, stroke, palette);
		}
	}

	const roshan = positionAt(playback.roshan, time);
	if (roshan) {
		const [rx, ry] = project(roshan[0], roshan[1]);
		drawRoshanMarker(ctx, rx, ry, palette);
	}

	const actors: ReplayActor[] = [];
	for (const player of playback.players) {
		const info = input.metaByHero.get(player.heroId) ?? fallbackPlayer(player);
		const position = positionAt(player.points, time);
		if (!position) continue;
		const [rawX, rawY] = project(position[0], position[1]);
		const start = Math.max(0, indexAtOrBefore(player.points, time - REPLAY_TRAIL_SECONDS));
		const end = indexAtOrBefore(player.points, time);
		const trail: [number, number][] = [];
		for (let index = start; index <= end; index += 1) {
			const x = player.points[index * 3 + 1];
			const y = player.points[index * 3 + 2];
			if (typeof x !== 'number' || typeof y !== 'number') continue;
			trail.push(project(x, y));
		}
		const isSelected = input.selectedHero === player.heroId;
		actors.push({
			info,
			image: input.tokenImages.get(player.heroId) ?? null,
			rawX,
			rawY,
			tokenX: rawX,
			tokenY: rawY,
			radius: (isSelected ? 2.55 : 2.15) * REPLAY_UNIT,
			trail,
			isFocus: input.focusHero === player.heroId,
			isSelected,
		});
	}

	for (const actor of actors) {
		const dim = input.focusHero !== null && !actor.isFocus;
		drawTrail(
			ctx,
			actor.trail,
			resolveReplayPlayerColor(palette, actor.info.colorToken),
			dim ? 0.14 : actor.isFocus ? 0.88 : 0.42,
			actor.isFocus ? 1.05 * REPLAY_UNIT : 0.68 * REPLAY_UNIT,
			actor.isFocus,
			palette,
		);
	}

	resolveTokenOverlap(actors);
	const ordered = [...actors].sort((left, right) => Number(left.isFocus) - Number(right.isFocus));
	const tokens: ReplayTokenBounds[] = [];
	for (const actor of ordered) {
		const dim = input.focusHero !== null && !actor.isFocus;
		const actorColor = resolveReplayPlayerColor(palette, actor.info.colorToken);
		if (Math.hypot(actor.tokenX - actor.rawX, actor.tokenY - actor.rawY) > 1.5) {
			ctx.save();
			ctx.globalAlpha = dim ? 0.15 : 0.35;
			ctx.strokeStyle = actorColor;
			ctx.lineWidth = 1.2;
			ctx.beginPath();
			ctx.moveTo(actor.rawX, actor.rawY);
			ctx.lineTo(actor.tokenX, actor.tokenY);
			ctx.stroke();
			ctx.restore();
		}
		drawHeroToken(ctx, actor, dim, palette);
		tokens.push({ heroId: actor.info.heroId, x: actor.tokenX, y: actor.tokenY, radius: actor.radius });
	}
	return tokens;
}

function resolveTokenOverlap(actors: ReplayActor[]): void {
	const minGap = 3.4 * REPLAY_UNIT;
	for (let iteration = 0; iteration < 3; iteration += 1) {
		for (let i = 0; i < actors.length; i += 1) {
			for (let j = i + 1; j < actors.length; j += 1) {
				const left = actors[i]!;
				const right = actors[j]!;
				let dx = right.tokenX - left.tokenX;
				let dy = right.tokenY - left.tokenY;
				let distance = Math.hypot(dx, dy);
				if (distance >= minGap) continue;
				if (distance < 0.001) {
					const angle = ((i * 5 + j * 3) % 8) * (Math.PI / 4);
					dx = Math.cos(angle);
					dy = Math.sin(angle);
					distance = 1;
				}
				const push = (minGap - Math.hypot(right.tokenX - left.tokenX, right.tokenY - left.tokenY)) / 2;
				const nx = dx / distance;
				const ny = dy / distance;
				left.tokenX -= nx * push;
				left.tokenY -= ny * push;
				right.tokenX += nx * push;
				right.tokenY += ny * push;
			}
		}
		for (const actor of actors) {
			actor.tokenX = clamp(actor.tokenX, REPLAY_VIEW_PAD + 2.6 * REPLAY_UNIT, REPLAY_SIZE - REPLAY_VIEW_PAD - 2.6 * REPLAY_UNIT);
			actor.tokenY = clamp(actor.tokenY, REPLAY_VIEW_PAD + 2.6 * REPLAY_UNIT, REPLAY_SIZE - REPLAY_VIEW_PAD - 2.6 * REPLAY_UNIT);
		}
	}
}

function fallbackPlayer(player: ReplayPlaybackPlayer): ReplayMetaPlayer {
	return {
		heroId: player.heroId,
		name: `英雄 #${player.heroId}`,
		img: '',
		accountName: '',
		isRadiant: player.isRadiant,
		kills: 0,
		deaths: 0,
		assists: 0,
		observer: 0,
		sentry: 0,
		taken: 0,
		colorToken: player.isRadiant ? '--color-radiant' : '--color-dire',
	};
}

// ---------------------------------------------------------------- 底图

function renderField(ctx: CanvasRenderingContext2D, palette: ReplayPalette): void {
	ctx.clearRect(0, 0, REPLAY_SIZE, REPLAY_SIZE);
	const { x0, y0, x1, y1, radius } = PLAYFIELD;
	const [left, top] = project(x0, y1);
	const [right, bottom] = project(x1, y0);
	const width = right - left;
	const height = bottom - top;

	ctx.save();
	roundedRect(ctx, left, top, width, height, radius * REPLAY_UNIT);
	ctx.shadowColor = MAP_ART.shadow;
	ctx.shadowBlur = 32;
	ctx.shadowOffsetY = 10;
	ctx.fillStyle = palette.mapVoid;
	ctx.fill();
	ctx.shadowColor = 'transparent';
	ctx.shadowBlur = 0;
	ctx.shadowOffsetY = 0;

	roundedRect(ctx, left, top, width, height, radius * REPLAY_UNIT);
	ctx.clip();

	const fieldGradient = ctx.createLinearGradient(left, bottom, right, top);
	fieldGradient.addColorStop(0, MAP_ART.terrain[0]);
	fieldGradient.addColorStop(0.48, MAP_ART.terrain[1]);
	fieldGradient.addColorStop(1, MAP_ART.terrain[2]);
	ctx.fillStyle = fieldGradient;
	ctx.fillRect(left, top, width, height);

	drawRadialGlow(ctx, project(80, 86), 86 * REPLAY_UNIT, withAlpha(palette.radiant, 0.11));
	drawRadialGlow(ctx, project(170, 166), 86 * REPLAY_UNIT, withAlpha(palette.dire, 0.1));

	drawHighGround(ctx, project(80, 86), 31 * REPLAY_UNIT, palette.radiant);
	drawHighGround(ctx, project(170, 166), 31 * REPLAY_UNIT, palette.dire);

	drawJungle(ctx, left, top, width, height);
	drawRiver(ctx);
	drawLanes(ctx);

	const vignette = ctx.createRadialGradient(
		REPLAY_SIZE / 2,
		REPLAY_SIZE / 2,
		REPLAY_SIZE * 0.28,
		REPLAY_SIZE / 2,
		REPLAY_SIZE / 2,
		REPLAY_SIZE * 0.74,
	);
	vignette.addColorStop(0, 'transparent');
	vignette.addColorStop(1, MAP_ART.vignetteEdge);
	ctx.fillStyle = vignette;
	ctx.fillRect(left, top, width, height);

	drawMapLabel(ctx, '天辉', project(69, 72)[0], project(69, 72)[1], withAlpha(palette.radiantSoft, 0.9), palette.radiant, palette);
	drawMapLabel(ctx, '夜魇', project(185, 184)[0], project(185, 184)[1], withAlpha(palette.direSoft, 0.9), palette.dire, palette);
	drawMapLabel(ctx, '上路', project(126, 186)[0], project(126, 186)[1], withAlpha(palette.cream, 0.58), undefined, palette);
	drawMapLabel(ctx, '中路', project(109, 139)[0], project(109, 139)[1], withAlpha(palette.cream, 0.58), undefined, palette);
	drawMapLabel(ctx, '下路', project(190, 84)[0], project(190, 84)[1], withAlpha(palette.cream, 0.58), undefined, palette);

	ctx.restore();

	roundedRect(ctx, left, top, width, height, radius * REPLAY_UNIT);
	ctx.strokeStyle = withAlpha(palette.cream, 0.16);
	ctx.lineWidth = 2;
	ctx.stroke();

	roundedRect(ctx, left + 5, top + 5, width - 10, height - 10, radius * REPLAY_UNIT - 5);
	ctx.strokeStyle = withAlpha(palette.gold, 0.06);
	ctx.lineWidth = 1;
	ctx.stroke();
}

function drawRadialGlow(
	ctx: CanvasRenderingContext2D,
	[x, y]: [number, number],
	radius: number,
	color: string,
): void {
	const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
	gradient.addColorStop(0, color);
	gradient.addColorStop(1, 'transparent');
	ctx.fillStyle = gradient;
	ctx.beginPath();
	ctx.arc(x, y, radius, 0, Math.PI * 2);
	ctx.fill();
}

function drawHighGround(
	ctx: CanvasRenderingContext2D,
	[x, y]: [number, number],
	radius: number,
	color: string,
): void {
	const gradient = ctx.createRadialGradient(x, y, radius * 0.25, x, y, radius);
	gradient.addColorStop(0, withAlpha(color, 0.1));
	gradient.addColorStop(0.7, withAlpha(color, 0.04));
	gradient.addColorStop(1, 'transparent');
	ctx.fillStyle = gradient;
	ctx.beginPath();
	ctx.arc(x, y, radius, 0, Math.PI * 2);
	ctx.fill();

	ctx.save();
	ctx.strokeStyle = withAlpha(color, 0.16);
	ctx.lineWidth = 0.3 * REPLAY_UNIT;
	ctx.setLineDash([1.6 * REPLAY_UNIT, 2.2 * REPLAY_UNIT]);
	ctx.beginPath();
	ctx.arc(x, y, radius * 0.72, 0, Math.PI * 2);
	ctx.stroke();
	ctx.setLineDash([]);
	ctx.strokeStyle = withAlpha(color, 0.08);
	ctx.beginPath();
	ctx.arc(x, y, radius, 0, Math.PI * 2);
	ctx.stroke();
	ctx.restore();
}

function drawJungle(
	ctx: CanvasRenderingContext2D,
	left: number,
	top: number,
	width: number,
	height: number,
): void {
	const rng = mulberry32(20261218);
	const { x0, y0, x1, y1, radius } = PLAYFIELD;
	for (let gx = x0 + 6; gx <= x1 - 6; gx += 12.5) {
		for (let gy = y0 + 6; gy <= y1 - 6; gy += 12.5) {
			const x = gx + (rng() - 0.5) * 7.5;
			const y = gy + (rng() - 0.5) * 7.5;
			const nearLane = Object.values(LANE_PATHS).some((path) => distanceToPath(x, y, path) < 13);
			const nearRiver = Math.abs(x + y - 250) / Math.SQRT2 < 12.5;
			const nearBase = Math.hypot(x - 80, y - 86) < 29 || Math.hypot(x - 170, y - 166) < 29;
			const nearBuilding = MAP_BUILDINGS.some((building) => Math.hypot(building.x - x, building.y - y) < 7);
			if (nearLane || nearRiver || nearBase || nearBuilding) continue;

			const [px, py] = project(x, y);
			if (
				!insideRoundedRect(
					px,
					py,
					left + 16,
					top + 16,
					width - 32,
					height - 32,
					Math.max(8, radius * REPLAY_UNIT - 10),
				)
			) {
				continue;
			}
			drawTreeCluster(ctx, px, py, rng, x + y < 250);
		}
	}
}

function drawTreeCluster(
	ctx: CanvasRenderingContext2D,
	x: number,
	y: number,
	rng: () => number,
	radiant: boolean,
): void {
	const palette = radiant ? MAP_ART.treesRadiant : MAP_ART.treesDire;
	for (let index = 0; index < 3; index += 1) {
		const angle = rng() * Math.PI * 2;
		const distance = index === 0 ? 0 : (0.8 + rng() * 1.2) * REPLAY_UNIT;
		const radius = (1.35 + rng() * 0.65) * REPLAY_UNIT;
		ctx.beginPath();
		ctx.arc(x + Math.cos(angle) * distance, y + Math.sin(angle) * distance, radius, 0, Math.PI * 2);
		ctx.fillStyle = palette[index] ?? palette[0]!;
		ctx.fill();
		ctx.strokeStyle = MAP_ART.treeRim;
		ctx.lineWidth = 0.18 * REPLAY_UNIT;
		ctx.stroke();
	}
}

function drawRiver(ctx: CanvasRenderingContext2D): void {
	const path = RIVER_PATH.map(([x, y]) => project(x, y));
	strokeCanvasPath(ctx, path, MAP_ART.riverShadow, 6.8 * REPLAY_UNIT);
	strokeCanvasPath(ctx, path, MAP_ART.riverDeep, 5.5 * REPLAY_UNIT);
	strokeCanvasPath(ctx, path, MAP_ART.riverShallow, 2.8 * REPLAY_UNIT);
	strokeCanvasPath(ctx, path, MAP_ART.riverSpark, 0.42 * REPLAY_UNIT, [1.4 * REPLAY_UNIT, 3.2 * REPLAY_UNIT]);

	for (const [x, y] of ROSHAN_PITS) {
		const [px, py] = project(x, y);
		const glow = ctx.createRadialGradient(px, py, 0, px, py, 9.5 * REPLAY_UNIT);
		glow.addColorStop(0, MAP_ART.pitGlowInner);
		glow.addColorStop(0.65, MAP_ART.pitGlowOuter);
		glow.addColorStop(1, 'transparent');
		ctx.fillStyle = glow;
		ctx.beginPath();
		ctx.arc(px, py, 9.5 * REPLAY_UNIT, 0, Math.PI * 2);
		ctx.fill();

		ctx.save();
		ctx.strokeStyle = MAP_ART.pitRing;
		ctx.lineWidth = 0.42 * REPLAY_UNIT;
		ctx.beginPath();
		ctx.arc(px, py, 5.1 * REPLAY_UNIT, 0, Math.PI * 2);
		ctx.stroke();
		ctx.strokeStyle = MAP_ART.pitRingSoft;
		ctx.setLineDash([0.8 * REPLAY_UNIT, 1.3 * REPLAY_UNIT]);
		ctx.beginPath();
		ctx.arc(px, py, 3.4 * REPLAY_UNIT, 0, Math.PI * 2);
		ctx.stroke();
		ctx.restore();
	}
}

function drawLanes(ctx: CanvasRenderingContext2D): void {
	for (const path of Object.values(LANE_PATHS)) {
		const points = path.map(([x, y]) => project(x, y));
		strokeCanvasPath(ctx, points, MAP_ART.laneUnderlay, 4.9 * REPLAY_UNIT);
		strokeCanvasPath(ctx, points, MAP_ART.laneBed, 3.6 * REPLAY_UNIT);
		strokeCanvasPath(ctx, points, MAP_ART.laneDust, 0.36 * REPLAY_UNIT, [1.6 * REPLAY_UNIT, 1.8 * REPLAY_UNIT]);
	}
}

function drawMapLabel(
	ctx: CanvasRenderingContext2D,
	text: string,
	x: number,
	y: number,
	color: string,
	dotColor: string | undefined,
	palette: ReplayPalette,
): void {
	ctx.save();
	const fontSize = Math.round(2.25 * REPLAY_UNIT);
	ctx.font = `700 ${fontSize}px ${FONT}`;
	const paddingX = 1.25 * REPLAY_UNIT;
	const dotSpace = dotColor ? 1.5 * REPLAY_UNIT : 0;
	const textWidth = ctx.measureText(text).width;
	const width = textWidth + paddingX * 2 + dotSpace;
	const height = 3.6 * REPLAY_UNIT;
	const left = clamp(x - width / 2, REPLAY_VIEW_PAD + 3, REPLAY_SIZE - REPLAY_VIEW_PAD - width - 3);
	const top = clamp(y - height / 2, REPLAY_VIEW_PAD + 3, REPLAY_SIZE - REPLAY_VIEW_PAD - height - 3);
	roundedRect(ctx, left, top, width, height, height / 2);
	ctx.fillStyle = withAlpha(palette.ink, 0.72);
	ctx.fill();
	ctx.strokeStyle = withAlpha(palette.cream, 0.08);
	ctx.lineWidth = 1;
	ctx.stroke();
	if (dotColor) {
		ctx.beginPath();
		ctx.arc(left + paddingX + 0.45 * REPLAY_UNIT, top + height / 2, 0.55 * REPLAY_UNIT, 0, Math.PI * 2);
		ctx.fillStyle = dotColor;
		ctx.fill();
	}
	ctx.fillStyle = color;
	ctx.textAlign = 'left';
	ctx.textBaseline = 'middle';
	ctx.fillText(text, left + paddingX + dotSpace, top + height / 2 + 0.1 * REPLAY_UNIT);
	ctx.restore();
}

// ---------------------------------------------------------------- 建筑

function renderStaticLayer(
	ctx: CanvasRenderingContext2D,
	time: number,
	fallTime: ReadonlyMap<number, number>,
	palette: ReplayPalette,
): void {
	const ordered = [...MAP_BUILDINGS].sort((left, right) => {
		const rank = (building: MapBuilding): number =>
			building.kind === 'fort' ? 2 : building.kind === 'barracks' ? 0 : 1;
		return rank(left) - rank(right);
	});
	for (const building of ordered) {
		const [x, y] = project(building.x, building.y);
		const fallAt = fallTime.get(building.npcId);
		const fallen = fallAt !== undefined && fallAt <= time;
		drawBuilding(ctx, building, x, y, fallen, palette);
		if (fallAt !== undefined && Math.abs(time - fallAt) < 0.9) {
			ctx.save();
			ctx.strokeStyle = withAlpha(sideColor(palette, building.side), 0.55);
			ctx.lineWidth = 0.45 * REPLAY_UNIT;
			ctx.beginPath();
			ctx.arc(
				x,
				y,
				(4.5 + (1 - Math.abs(time - fallAt) / 0.9) * 3.4) * REPLAY_UNIT,
				0,
				Math.PI * 2,
			);
			ctx.stroke();
			ctx.restore();
		}
	}
}

function drawBuilding(
	ctx: CanvasRenderingContext2D,
	building: MapBuilding,
	x: number,
	y: number,
	fallen: boolean,
	palette: ReplayPalette,
): void {
	const color = sideColor(palette, building.side);
	const darkStroke = withAlpha(palette.ink, 0.9);
	ctx.save();
	if (fallen) ctx.globalAlpha = 0.24;
	if (!fallen && building.kind === 'fort') {
		ctx.shadowColor = color;
		ctx.shadowBlur = 18;
	}

	if (building.kind === 'tower') {
		drawPolygon(ctx, x, y, 2.65 * REPLAY_UNIT, 6, Math.PI / 6);
		ctx.fillStyle = color;
		ctx.fill();
		ctx.strokeStyle = darkStroke;
		ctx.lineWidth = 0.5 * REPLAY_UNIT;
		ctx.stroke();
		drawPolygon(ctx, x, y, 1.05 * REPLAY_UNIT, 4, Math.PI / 4);
		ctx.fillStyle = withAlpha(palette.ink, 0.6);
		ctx.fill();
	} else if (building.kind === 'barracks') {
		for (const offset of [-0.92, 0.92]) {
			roundedRect(
				ctx,
				x + offset * REPLAY_UNIT - 0.58 * REPLAY_UNIT,
				y - 1.15 * REPLAY_UNIT,
				1.16 * REPLAY_UNIT,
				2.3 * REPLAY_UNIT,
				0.35 * REPLAY_UNIT,
			);
			ctx.fillStyle = color;
			ctx.fill();
			ctx.strokeStyle = withAlpha(palette.ink, 0.85);
			ctx.lineWidth = 0.38 * REPLAY_UNIT;
			ctx.stroke();
		}
	} else {
		ctx.save();
		ctx.strokeStyle = withAlpha(color, 0.26);
		ctx.lineWidth = 0.35 * REPLAY_UNIT;
		ctx.setLineDash([REPLAY_UNIT, 1.8 * REPLAY_UNIT]);
		ctx.beginPath();
		ctx.arc(x, y, 5.5 * REPLAY_UNIT, 0, Math.PI * 2);
		ctx.stroke();
		ctx.restore();
		drawPolygon(ctx, x, y, 4.1 * REPLAY_UNIT, 8, Math.PI / 8);
		ctx.fillStyle = color;
		ctx.fill();
		ctx.strokeStyle = withAlpha(palette.ink, 0.92);
		ctx.lineWidth = 0.7 * REPLAY_UNIT;
		ctx.stroke();
		drawPolygon(ctx, x, y, 2.3 * REPLAY_UNIT, 8, Math.PI / 8);
		ctx.fillStyle = withAlpha(palette.ink, 0.8);
		ctx.fill();
		drawPolygon(ctx, x, y, 1.15 * REPLAY_UNIT, 4, Math.PI / 4);
		ctx.fillStyle = withAlpha(color, 0.85);
		ctx.fill();
	}
	ctx.restore();

	if (fallen) {
		ctx.save();
		const size = (building.kind === 'fort' ? 2.8 : 2.05) * REPLAY_UNIT;
		ctx.strokeStyle = withAlpha(palette.cream, 0.82);
		ctx.lineWidth = 0.44 * REPLAY_UNIT;
		ctx.beginPath();
		ctx.moveTo(x - size, y - size);
		ctx.lineTo(x + size, y + size);
		ctx.moveTo(x + size, y - size);
		ctx.lineTo(x - size, y + size);
		ctx.stroke();
		ctx.restore();
	}
}

function drawPolygon(
	ctx: CanvasRenderingContext2D,
	x: number,
	y: number,
	radius: number,
	sides: number,
	rotation: number,
): void {
	ctx.beginPath();
	for (let index = 0; index < sides; index += 1) {
		const angle = rotation + (index / sides) * Math.PI * 2;
		const px = x + Math.cos(angle) * radius;
		const py = y + Math.sin(angle) * radius;
		if (index === 0) ctx.moveTo(px, py);
		else ctx.lineTo(px, py);
	}
	ctx.closePath();
}

// ---------------------------------------------------------------- 动态层

function drawTrail(
	ctx: CanvasRenderingContext2D,
	points: [number, number][],
	color: string,
	alpha: number,
	width: number,
	focused: boolean,
	palette: ReplayPalette,
): void {
	if (points.length < 2) return;
	ctx.save();
	ctx.lineJoin = 'round';
	ctx.lineCap = 'round';

	ctx.beginPath();
	points.forEach(([x, y], index) => {
		if (index === 0) ctx.moveTo(x, y);
		else ctx.lineTo(x, y);
	});
	ctx.globalAlpha = Math.min(0.5, alpha + 0.08);
	ctx.strokeStyle = withAlpha(palette.ink, 0.9);
	ctx.lineWidth = width + 0.72 * REPLAY_UNIT;
	ctx.stroke();

	ctx.globalAlpha = alpha;
	ctx.strokeStyle = color;
	ctx.lineWidth = width;
	if (focused) {
		ctx.shadowColor = color;
		ctx.shadowBlur = 12;
	}
	ctx.stroke();
	ctx.restore();
}

export function drawHeroToken(
	ctx: CanvasRenderingContext2D,
	actor: ReplayActor,
	dimmed: boolean,
	palette: ReplayPalette,
): void {
	const { info, image, tokenX: x, tokenY: y, radius, isFocus, isSelected } = actor;
	const playerColor = sideColor(palette, info.isRadiant);

	ctx.save();
	ctx.globalAlpha = dimmed ? 0.34 : 1;
	ctx.shadowColor = withAlpha(palette.ink, 0.6);
	ctx.shadowBlur = isFocus ? 18 : 8;
	ctx.beginPath();
	ctx.arc(x, y, radius + 0.55 * REPLAY_UNIT, 0, Math.PI * 2);
	ctx.fillStyle = withAlpha(palette.mapVoid, 0.82);
	ctx.fill();
	ctx.shadowColor = 'transparent';
	ctx.shadowBlur = 0;

	if (isSelected) {
		ctx.beginPath();
		ctx.arc(x, y, radius + 1.18 * REPLAY_UNIT, 0, Math.PI * 2);
		ctx.strokeStyle = withAlpha(palette.cream, 0.78);
		ctx.lineWidth = 0.28 * REPLAY_UNIT;
		ctx.stroke();
	}

	ctx.beginPath();
	ctx.arc(x, y, radius + 0.38 * REPLAY_UNIT, 0, Math.PI * 2);
	ctx.fillStyle = palette.mapVoid;
	ctx.fill();
	ctx.strokeStyle = playerColor;
	ctx.lineWidth = 0.52 * REPLAY_UNIT;
	ctx.stroke();

	ctx.save();
	ctx.beginPath();
	ctx.arc(x, y, radius, 0, Math.PI * 2);
	ctx.clip();
	if (image && image.complete && image.naturalWidth > 0) {
		const sourceSize = Math.min(image.naturalWidth, image.naturalHeight);
		const sx = (image.naturalWidth - sourceSize) / 2;
		const sy = Math.max(0, (image.naturalHeight - sourceSize) * 0.08);
		ctx.drawImage(image, sx, sy, sourceSize, sourceSize, x - radius, y - radius, radius * 2, radius * 2);
	} else {
		ctx.fillStyle = resolveReplayPlayerColor(palette, info.colorToken);
		ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
		ctx.fillStyle = withAlpha(palette.ink, 0.85);
		ctx.font = `700 ${Math.round(radius * 1.1)}px ${FONT}`;
		ctx.textAlign = 'center';
		ctx.textBaseline = 'middle';
		ctx.fillText(info.name.trim().slice(0, 1) || '?', x, y + 0.1 * REPLAY_UNIT);
	}
	ctx.restore();

	ctx.beginPath();
	ctx.arc(x, y, radius, 0, Math.PI * 2);
	ctx.strokeStyle = withAlpha(palette.mapVoid, 0.56);
	ctx.lineWidth = 0.26 * REPLAY_UNIT;
	ctx.stroke();
	ctx.restore();

	if (isFocus) drawNamePill(ctx, x, y - radius - 2.2 * REPLAY_UNIT, info.name, playerColor, palette);
}

function drawNamePill(
	ctx: CanvasRenderingContext2D,
	x: number,
	y: number,
	text: string,
	borderColor: string,
	palette: ReplayPalette,
): void {
	ctx.save();
	ctx.font = `700 ${Math.round(2.4 * REPLAY_UNIT)}px ${FONT}`;
	const paddingX = 1.2 * REPLAY_UNIT;
	const height = 3.35 * REPLAY_UNIT;
	const width = ctx.measureText(text).width + paddingX * 2;
	const left = clamp(x - width / 2, REPLAY_VIEW_PAD + 3, REPLAY_SIZE - REPLAY_VIEW_PAD - width - 3);
	const top = clamp(y - height / 2, REPLAY_VIEW_PAD + 3, REPLAY_SIZE - REPLAY_VIEW_PAD - height - 3);
	roundedRect(ctx, left, top, width, height, height / 2);
	ctx.fillStyle = withAlpha(palette.ink, 0.92);
	ctx.fill();
	ctx.strokeStyle = borderColor;
	ctx.globalAlpha = 0.5;
	ctx.lineWidth = 0.25 * REPLAY_UNIT;
	ctx.stroke();
	ctx.globalAlpha = 1;
	ctx.fillStyle = palette.cream;
	ctx.textAlign = 'center';
	ctx.textBaseline = 'middle';
	ctx.fillText(text, left + width / 2, top + height / 2 + 0.1 * REPLAY_UNIT);
	ctx.restore();
}

function drawWard(
	ctx: CanvasRenderingContext2D,
	x: number,
	y: number,
	fill: string,
	stroke: string,
	palette: ReplayPalette,
): void {
	const width = 3.2 * REPLAY_UNIT;
	const lid = 1.28 * REPLAY_UNIT;
	ctx.save();
	ctx.globalAlpha = 0.94;
	ctx.beginPath();
	ctx.moveTo(x - width / 2, y);
	ctx.quadraticCurveTo(x, y - lid * 2, x + width / 2, y);
	ctx.quadraticCurveTo(x, y + lid * 2, x - width / 2, y);
	ctx.closePath();
	ctx.fillStyle = fill;
	ctx.fill();
	ctx.lineWidth = 0.55 * REPLAY_UNIT;
	ctx.strokeStyle = stroke;
	ctx.stroke();
	ctx.beginPath();
	ctx.arc(x, y, 0.62 * REPLAY_UNIT, 0, Math.PI * 2);
	ctx.fillStyle = withAlpha(palette.ink, 0.92);
	ctx.fill();
	ctx.restore();
}

export function drawRoshanMarker(
	ctx: CanvasRenderingContext2D,
	x: number,
	y: number,
	palette: ReplayPalette,
): void {
	const radius = 3.9 * REPLAY_UNIT;
	ctx.save();
	ctx.shadowColor = withAlpha(palette.gold, 0.55);
	ctx.shadowBlur = 18;
	ctx.beginPath();
	ctx.arc(x, y, radius, 0, Math.PI * 2);
	ctx.fillStyle = MAP_ART.roshanBody;
	ctx.fill();
	ctx.strokeStyle = palette.gold;
	ctx.lineWidth = 0.55 * REPLAY_UNIT;
	ctx.stroke();
	ctx.shadowColor = 'transparent';
	ctx.shadowBlur = 0;

	ctx.strokeStyle = palette.goldSoft;
	ctx.lineWidth = 0.42 * REPLAY_UNIT;
	ctx.lineCap = 'round';
	ctx.beginPath();
	ctx.moveTo(x - radius * 0.62, y - radius * 0.25);
	ctx.quadraticCurveTo(x - radius * 1.05, y - radius * 0.95, x - radius * 0.32, y - radius * 0.72);
	ctx.moveTo(x + radius * 0.62, y - radius * 0.25);
	ctx.quadraticCurveTo(x + radius * 1.05, y - radius * 0.95, x + radius * 0.32, y - radius * 0.72);
	ctx.stroke();

	ctx.fillStyle = palette.goldSoft;
	for (const direction of [-1, 1]) {
		ctx.beginPath();
		ctx.arc(x + direction * radius * 0.32, y + radius * 0.05, radius * 0.11, 0, Math.PI * 2);
		ctx.fill();
	}
	ctx.restore();

	drawCanvasPill(
		ctx,
		'肉山',
		x,
		y + radius + 2.5 * REPLAY_UNIT,
		palette.goldSoft,
		withAlpha(palette.gold, 0.45),
		palette,
	);
}

function drawCanvasPill(
	ctx: CanvasRenderingContext2D,
	text: string,
	x: number,
	y: number,
	color: string,
	borderColor: string,
	palette: ReplayPalette,
): void {
	ctx.save();
	ctx.font = `700 ${Math.round(2.05 * REPLAY_UNIT)}px ${FONT}`;
	const paddingX = REPLAY_UNIT;
	const height = 3 * REPLAY_UNIT;
	const width = ctx.measureText(text).width + paddingX * 2;
	const left = clamp(x - width / 2, REPLAY_VIEW_PAD + 3, REPLAY_SIZE - REPLAY_VIEW_PAD - width - 3);
	const top = clamp(y - height / 2, REPLAY_VIEW_PAD + 3, REPLAY_SIZE - REPLAY_VIEW_PAD - height - 3);
	roundedRect(ctx, left, top, width, height, height / 2);
	ctx.fillStyle = withAlpha(palette.ink, 0.86);
	ctx.fill();
	ctx.strokeStyle = borderColor;
	ctx.lineWidth = 0.2 * REPLAY_UNIT;
	ctx.stroke();
	ctx.fillStyle = color;
	ctx.textAlign = 'center';
	ctx.textBaseline = 'middle';
	ctx.fillText(text, left + width / 2, top + height / 2 + 0.1 * REPLAY_UNIT);
	ctx.restore();
}

// ---------------------------------------------------------------- 通用工具

function strokeCanvasPath(
	ctx: CanvasRenderingContext2D,
	points: [number, number][],
	color: string,
	width: number,
	dash: number[] = [],
): void {
	if (points.length < 2) return;
	ctx.save();
	ctx.beginPath();
	points.forEach(([x, y], index) => {
		if (index === 0) ctx.moveTo(x, y);
		else ctx.lineTo(x, y);
	});
	ctx.strokeStyle = color;
	ctx.lineWidth = width;
	ctx.lineJoin = 'round';
	ctx.lineCap = 'round';
	ctx.setLineDash(dash);
	ctx.stroke();
	ctx.restore();
}

function roundedRect(
	ctx: CanvasRenderingContext2D,
	x: number,
	y: number,
	width: number,
	height: number,
	radius: number,
): void {
	const r = Math.min(radius, width / 2, height / 2);
	ctx.beginPath();
	ctx.moveTo(x + r, y);
	ctx.lineTo(x + width - r, y);
	ctx.quadraticCurveTo(x + width, y, x + width, y + r);
	ctx.lineTo(x + width, y + height - r);
	ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
	ctx.lineTo(x + r, y + height);
	ctx.quadraticCurveTo(x, y + height, x, y + height - r);
	ctx.lineTo(x, y + r);
	ctx.quadraticCurveTo(x, y, x + r, y);
	ctx.closePath();
}

function insideRoundedRect(
	x: number,
	y: number,
	left: number,
	top: number,
	width: number,
	height: number,
	radius: number,
): boolean {
	if (x < left || x > left + width || y < top || y > top + height) return false;
	if ((x >= left + radius && x <= left + width - radius) || (y >= top + radius && y <= top + height - radius)) {
		return true;
	}
	const cx = x < left + radius ? left + radius : left + width - radius;
	const cy = y < top + radius ? top + radius : top + height - radius;
	return Math.hypot(x - cx, y - cy) <= radius;
}

function distanceToPath(x: number, y: number, path: [number, number][]): number {
	let best = Number.POSITIVE_INFINITY;
	for (let index = 1; index < path.length; index += 1) {
		const from = path[index - 1];
		const to = path[index];
		if (!from || !to) continue;
		best = Math.min(best, pointToSegment(x, y, from[0], from[1], to[0], to[1]));
	}
	return best;
}

function pointToSegment(
	x: number,
	y: number,
	x1: number,
	y1: number,
	x2: number,
	y2: number,
): number {
	const dx = x2 - x1;
	const dy = y2 - y1;
	const lengthSquared = dx * dx + dy * dy;
	if (lengthSquared === 0) return Math.hypot(x - x1, y - y1);
	const t = clamp(((x - x1) * dx + (y - y1) * dy) / lengthSquared, 0, 1);
	return Math.hypot(x - (x1 + t * dx), y - (y1 + t * dy));
}

function indexAtOrBefore(points: number[], t: number): number {
	let low = 0;
	let high = points.length / 3 - 1;
	let found = -1;
	while (low <= high) {
		const mid = (low + high) >> 1;
		if ((points[mid * 3] ?? 0) <= t) {
			found = mid;
			low = mid + 1;
		} else {
			high = mid - 1;
		}
	}
	return found;
}

function positionAt(points: number[], t: number): [number, number] | null {
	const index = indexAtOrBefore(points, t);
	if (index < 0) return null;
	return [points[index * 3 + 1] ?? 0, points[index * 3 + 2] ?? 0];
}

function clamp(value: number, min: number, max: number): number {
	return Math.min(max, Math.max(min, value));
}

function mulberry32(seed: number): () => number {
	let state = seed >>> 0;
	return () => {
		state |= 0;
		state = (state + 0x6d2b79f5) | 0;
		let value = Math.imul(state ^ (state >>> 15), 1 | state);
		value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
		return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
	};
}
