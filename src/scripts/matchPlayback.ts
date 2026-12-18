import {
	GRID_SIZE,
	LANE_PATHS,
	MAP_BUILDINGS,
	PLAYFIELD,
	RIVER_PATH,
	ROSHAN_PITS,
	SIDE_COLOR,
	toCanvas,
	wardKindColor,
	type MapBuilding,
} from '../lib/dotaMap';
import { formatElapsed } from '../lib/format';
import { buildReplayMoments } from '../lib/replayMoments';

/**
 * 地图回放的客户端渲染。
 *
 * 坐标固定为 1024×1024：底图缓存在离屏 canvas，每帧只叠建筑、眼位、肉山、尾迹与英雄头像。
 * 数据坐标仍是 Valve 的 0–255 网格，所有点位经 `project()` 统一换算。
 */

const SIZE = 1024;
const VIEW_PAD = 28;
const FIELD_SPAN = PLAYFIELD.x1 - PLAYFIELD.x0;
const UNIT = (SIZE - VIEW_PAD * 2) / FIELD_SPAN;
const TRAIL_SECONDS = 40;
const FONT = 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

function project(x: number, y: number): [number, number] {
	const [cx, cy] = toCanvas(x, y);
	return [(cx - PLAYFIELD.x0) * UNIT + VIEW_PAD, (cy - (GRID_SIZE - PLAYFIELD.y1)) * UNIT + VIEW_PAD];
}

interface MetaPlayer {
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
	color: string;
}

interface Meta {
	matchId: number;
	duration: number;
	players: MetaPlayer[];
}

interface PlaybackPlayer {
	heroId: number;
	isRadiant: boolean;
	/** 扁平三元组 `[t, x, y, …]`。 */
	points: number[];
}

interface PlaybackWard {
	t: number;
	x: number;
	y: number;
	kind: string;
	side: 0 | 1 | null;
	end: number | null;
}

interface Playback {
	matchId: number;
	durationSeconds: number;
	players: PlaybackPlayer[];
	wards: PlaybackWard[];
	roshan: number[];
	falls: { t: number; npcId: number; side: number }[];
}

interface Actor {
	info: MetaPlayer;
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

const meta = readMeta();
const root = document.getElementById('replay-root');
const canvas = document.getElementById('replay-canvas') as HTMLCanvasElement | null;

if (meta && root && canvas) setup(meta, root, canvas);

function readMeta(): Meta | null {
	const element = document.getElementById('replay-meta');
	if (!element?.textContent) return null;
	try {
		return JSON.parse(element.textContent) as Meta;
	} catch {
		return null;
	}
}

function setup(meta: Meta, root: HTMLElement, canvas: HTMLCanvasElement): void {
	const context = canvas.getContext('2d');
	if (!context) return;
	const ctx: CanvasRenderingContext2D = context;

	const gate = document.getElementById('replay-gate');
	const hint = document.getElementById('replay-hint');
	const controls = document.getElementById('replay-controls');
	const loadButton = document.getElementById('replay-load') as HTMLButtonElement | null;
	const loadLabel = document.getElementById('replay-load-label');
	const loadSpinner = document.getElementById('replay-load-spinner');
	const toggle = document.getElementById('replay-toggle') as HTMLButtonElement | null;
	const iconPlay = document.getElementById('replay-icon-play');
	const iconPause = document.getElementById('replay-icon-pause');
	const resetButton = document.getElementById('replay-reset') as HTMLButtonElement | null;
	const range = document.getElementById('replay-range') as HTMLInputElement | null;
	const timeLabel = document.getElementById('replay-time');
	const phaseLabel = document.getElementById('replay-phase');
	const clock = document.getElementById('replay-clock');
	const speeds = [...document.querySelectorAll<HTMLButtonElement>('#replay-speeds [data-speed]')];
	const playerButtons = [...root.querySelectorAll<HTMLButtonElement>('[data-replay-player]')];
	const wardToggle = document.getElementById('replay-wards') as HTMLInputElement | null;
	const momentsPanel = document.getElementById('replay-moments');
	const momentsList = document.getElementById('replay-moments-list');

	let fieldCanvas = document.createElement('canvas');
	fieldCanvas.width = SIZE;
	fieldCanvas.height = SIZE;
	const fieldContext = fieldCanvas.getContext('2d');
	if (!fieldContext) {
		renderFallbackBackground(ctx);
		return;
	}
	renderField(fieldContext);

	const metaByHero = new Map(meta.players.map((player) => [player.heroId, player]));
	const tokenImages = new Map<number, HTMLImageElement>();
	const fallTime = new Map<number, number>();

	let playback: Playback | null = null;
	let duration = Math.max(1, meta.duration);
	let time = 0;
	let playing = false;
	let speed = 1;
	let selectedHero: number | null = null;
	let hoverHero: number | null = null;
	let showWards = wardToggle?.checked ?? true;
	let frame = 0;
	let lastFrameAt = 0;
	let lastTokens: { heroId: number; x: number; y: number; radius: number }[] = [];
	let momentButtons: HTMLButtonElement[] = [];

	preloadTokenImages();
	applyDuration();
	render();
	syncRoster();

	loadButton?.addEventListener('click', () => {
		if (!loadButton) return;
		loadButton.disabled = true;
		loadButton.classList.add('opacity-70');
		if (loadLabel) loadLabel.textContent = '正在载入轨迹…';
		if (loadSpinner) loadSpinner.hidden = false;
		if (hint) hint.textContent = '正在向 STRATZ 取逐秒位置，通常需要几秒。';
		void load();
	});

	for (const button of playerButtons) {
		const heroId = Number(button.dataset.hero);
		if (!Number.isFinite(heroId)) continue;
		button.addEventListener('click', () => selectHero(heroId));
		button.addEventListener('mouseenter', () => setHover(heroId));
		button.addEventListener('mouseleave', () => {
			if (hoverHero === heroId) setHover(null);
		});
		button.addEventListener('focus', () => setHover(heroId));
		button.addEventListener('blur', () => {
			if (hoverHero === heroId) setHover(null);
		});
	}

	range?.addEventListener('input', () => {
		time = Math.min(duration, Math.max(0, Number(range.value)));
		render();
	});

	toggle?.addEventListener('click', () => setPlaying(!playing));

	for (const button of speeds) {
		button.addEventListener('click', () => {
			speed = Number(button.dataset.speed) || 1;
			for (const other of speeds) other.setAttribute('aria-pressed', String(other === button));
		});
	}

	wardToggle?.addEventListener('change', () => {
		showWards = wardToggle.checked;
		render();
	});

	resetButton?.addEventListener('click', () => {
		pause();
		time = 0;
		render();
	});

	canvas.addEventListener('click', (event) => {
		const hit = tokenAtEvent(event);
		if (hit) selectHero(hit.heroId);
		else {
			selectedHero = null;
			syncRoster();
			render();
		}
	});

	canvas.addEventListener('mousemove', (event) => {
		const hit = tokenAtEvent(event);
		canvas.style.cursor = hit ? 'pointer' : 'crosshair';
		const next = hit?.heroId ?? null;
		if (next !== hoverHero) {
			hoverHero = next;
			syncRoster();
			render();
		}
	});

	canvas.addEventListener('mouseleave', () => {
		if (hoverHero !== null) {
			hoverHero = null;
			syncRoster();
			render();
		}
	});

	function preloadTokenImages(): void {
		for (const player of meta.players) {
			if (!player.img) continue;
			const image = new Image();
			image.decoding = 'async';
			image.referrerPolicy = 'no-referrer';
			image.addEventListener('load', () => {
				tokenImages.set(player.heroId, image);
				if (playback) render();
			});
			image.src = player.img;
		}
	}

	function applyDuration(): void {
		if (range) {
			range.max = String(Math.max(1, Math.floor(duration)));
			range.value = String(Math.min(Math.floor(time), Math.floor(duration)));
		}
	}

	async function load(): Promise<void> {
		try {
			const response = await fetch(root.dataset.api ?? '');
			const body = (await response.json()) as { ok: boolean; playback?: Playback; reason?: string };
			if (!body.ok || !body.playback) {
				if (hint) hint.textContent = body.reason ?? '取轨迹失败';
				restoreLoadButton();
				return;
			}
			playback = body.playback;
			duration = Math.max(1, playback.durationSeconds || meta.duration);
			time = Math.min(time, duration);
			for (const fall of playback.falls) fallTime.set(fall.npcId, fall.t);
			applyDuration();
			populateMoments();
			gate?.remove();
			if (controls) controls.hidden = false;
			render();
		} catch {
			if (hint) hint.textContent = '网络请求失败，稍后再试。';
			restoreLoadButton();
		}
	}

	function restoreLoadButton(): void {
		if (loadButton) {
			loadButton.disabled = false;
			loadButton.classList.remove('opacity-70');
		}
		if (loadLabel) loadLabel.textContent = '重试载入英雄轨迹';
		if (loadSpinner) loadSpinner.hidden = true;
	}

	function populateMoments(): void {
		if (!playback || !momentsList || !momentsPanel) return;
		const moments = buildReplayMoments(playback);
		momentButtons = [];
		momentsList.replaceChildren();
		if (moments.length === 0) {
			momentsPanel.hidden = true;
			return;
		}
		momentsPanel.hidden = false;
		for (const moment of moments) {
			const item = document.createElement('li');
			const button = document.createElement('button');
			button.type = 'button';
			button.dataset.time = String(moment.time);
			button.title = moment.detail;
			button.className =
				'replay-moment flex w-full items-center gap-2 rounded-md border border-transparent px-2 py-1.5 text-left text-[11px] text-muted transition hover:border-line hover:bg-surface';

			const dot = document.createElement('span');
			dot.className = 'h-2 w-2 shrink-0 rounded-full';
			dot.style.background =
				moment.kind === 'roshan'
					? '#ecc080'
					: (SIDE_COLOR[moment.side === 1 ? 1 : 0] ?? SIDE_COLOR[0]);

			const timeText = document.createElement('span');
			timeText.className = 'w-9 shrink-0 tabular-nums text-faint';
			timeText.textContent = formatElapsed(moment.time);

			const label = document.createElement('span');
			label.className = 'min-w-0 flex-1 truncate';
			label.textContent = moment.label;

			button.append(dot, timeText, label);
			button.addEventListener('click', () => {
				pause();
				time = Math.min(duration, Math.max(0, moment.time));
				render();
			});
			item.append(button);
			momentsList.append(item);
			momentButtons.push(button);
		}
	}

	function render(): void {
		ctx.clearRect(0, 0, SIZE, SIZE);
		ctx.drawImage(fieldCanvas, 0, 0);
		renderStaticLayer(ctx, time, fallTime);
		renderActors(ctx);
		renderTime();
	}

	function renderTime(): void {
		const clamped = Math.min(duration, Math.max(0, time));
		const ratio = duration > 0 ? clamped / duration : 0;
		if (range) {
			range.value = String(Math.floor(clamped));
			range.style.setProperty('--replay-progress', `${(ratio * 100).toFixed(2)}%`);
		}
		const formatted = formatElapsed(clamped);
		if (timeLabel) timeLabel.textContent = `${formatted} / ${formatElapsed(duration)}`;
		if (clock) clock.textContent = formatted;
		if (phaseLabel) phaseLabel.textContent = playback ? phaseOf(clamped) : '等待载入';
		for (const button of momentButtons) {
			const eventTime = Number(button.dataset.time);
			const active = Number.isFinite(eventTime) && eventTime <= clamped && clamped - eventTime < 15;
			button.style.borderColor = active ? 'rgba(236,192,128,.28)' : 'transparent';
			button.style.background = active ? 'rgba(236,192,128,.07)' : 'transparent';
			if (active) button.setAttribute('aria-current', 'true');
			else button.removeAttribute('aria-current');
		}
	}

	function renderActors(ctx: CanvasRenderingContext2D): void {
		if (!playback) {
			lastTokens = [];
			return;
		}

		const focusHero = hoverHero ?? selectedHero;

		if (showWards) {
			for (const ward of playback.wards) {
				if (time < ward.t) continue;
				if (ward.end !== null && time >= ward.end) continue;
				const [x, y] = project(ward.x, ward.y);
				drawWard(ctx, x, y, wardKindColor(ward.kind), ward.side === null ? 'rgba(21,8,6,.85)' : SIDE_COLOR[ward.side]);
			}
		}

		const roshan = positionAt(playback.roshan, time);
		if (roshan) {
			const [rx, ry] = project(roshan[0], roshan[1]);
			drawRoshanMarker(ctx, rx, ry);
		}

		const actors: Actor[] = [];
		for (const player of playback.players) {
			const info = metaByHero.get(player.heroId) ?? fallbackPlayer(player);
			const position = positionAt(player.points, time);
			if (!position) continue;
			const [rawX, rawY] = project(position[0], position[1]);
			const start = Math.max(0, indexAtOrBefore(player.points, time - TRAIL_SECONDS));
			const end = indexAtOrBefore(player.points, time);
			const trail: [number, number][] = [];
			for (let index = start; index <= end; index += 1) {
				const x = player.points[index * 3 + 1];
				const y = player.points[index * 3 + 2];
				if (typeof x !== 'number' || typeof y !== 'number') continue;
				trail.push(project(x, y));
			}
			const isSelected = selectedHero === player.heroId;
			actors.push({
				info,
				image: tokenImages.get(player.heroId) ?? null,
				rawX,
				rawY,
				tokenX: rawX,
				tokenY: rawY,
				radius: (isSelected ? 2.55 : 2.15) * UNIT,
				trail,
				isFocus: focusHero === player.heroId,
				isSelected,
			});
		}

		for (const actor of actors) {
			const dim = focusHero !== null && !actor.isFocus;
			drawTrail(
				ctx,
				actor.trail,
				actor.info.color,
				dim ? 0.14 : actor.isFocus ? 0.88 : 0.42,
				actor.isFocus ? 1.05 * UNIT : 0.68 * UNIT,
				actor.isFocus,
			);
		}

		resolveTokenOverlap(actors);
		const ordered = [...actors].sort((left, right) => Number(left.isFocus) - Number(right.isFocus));
		lastTokens = [];
		for (const actor of ordered) {
			const dim = focusHero !== null && !actor.isFocus;
			if (Math.hypot(actor.tokenX - actor.rawX, actor.tokenY - actor.rawY) > 1.5) {
				ctx.save();
				ctx.globalAlpha = dim ? 0.15 : 0.35;
				ctx.strokeStyle = actor.info.color;
				ctx.lineWidth = 1.2;
				ctx.beginPath();
				ctx.moveTo(actor.rawX, actor.rawY);
				ctx.lineTo(actor.tokenX, actor.tokenY);
				ctx.stroke();
				ctx.restore();
			}
			drawHeroToken(ctx, actor, dim);
			lastTokens.push({ heroId: actor.info.heroId, x: actor.tokenX, y: actor.tokenY, radius: actor.radius });
		}
	}

	function resolveTokenOverlap(actors: Actor[]): void {
		const minGap = 3.4 * UNIT;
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
				actor.tokenX = clamp(actor.tokenX, VIEW_PAD + 2.6 * UNIT, SIZE - VIEW_PAD - 2.6 * UNIT);
				actor.tokenY = clamp(actor.tokenY, VIEW_PAD + 2.6 * UNIT, SIZE - VIEW_PAD - 2.6 * UNIT);
			}
		}
	}

	function selectHero(heroId: number): void {
		selectedHero = selectedHero === heroId ? null : heroId;
		syncRoster();
		render();
	}

	function setHover(heroId: number | null): void {
		if (hoverHero === heroId) return;
		hoverHero = heroId;
		syncRoster();
		render();
	}

	function syncRoster(): void {
		for (const button of playerButtons) {
			const heroId = Number(button.dataset.hero);
			button.setAttribute('aria-pressed', String(selectedHero === heroId));
			button.dataset.hover = String(hoverHero === heroId);
		}
	}

	function setPlaying(next: boolean): void {
		if (next && !playback) return;
		if (playing === next) return;
		playing = next;
		if (toggle) toggle.setAttribute('aria-label', playing ? '暂停回放' : '播放回放');
		if (iconPlay) iconPlay.toggleAttribute('hidden', playing);
		if (iconPause) iconPause.toggleAttribute('hidden', !playing);
		if (playing) {
			if (time >= duration - 0.4) time = 0;
			lastFrameAt = 0;
			frame = requestAnimationFrame(advance);
		} else {
			cancelAnimationFrame(frame);
		}
	}

	function pause(): void {
		if (playing) setPlaying(false);
	}

	function advance(now: number): void {
		const elapsed = lastFrameAt === 0 ? 0 : (now - lastFrameAt) / 1000;
		lastFrameAt = now;
		time = Math.min(duration, time + elapsed * speed);
		render();
		if (time >= duration) {
			setPlaying(false);
			return;
		}
		frame = requestAnimationFrame(advance);
	}

	function tokenAtEvent(event: MouseEvent): { heroId: number } | null {
		const rect = canvas.getBoundingClientRect();
		if (rect.width <= 0 || rect.height <= 0) return null;
		const x = ((event.clientX - rect.left) / rect.width) * SIZE;
		const y = ((event.clientY - rect.top) / rect.height) * SIZE;
		let best: { heroId: number; distance: number } | null = null;
		for (const token of lastTokens) {
			const distance = Math.hypot(x - token.x, y - token.y);
			if (distance <= Math.max(token.radius * 1.35, 3.1 * UNIT) && (!best || distance < best.distance)) {
				best = { heroId: token.heroId, distance };
			}
		}
		return best;
	}

	function fallbackPlayer(player: PlaybackPlayer): MetaPlayer {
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
			color: SIDE_COLOR[player.isRadiant ? 0 : 1] ?? '#f1f3f5',
		};
	}
}

function phaseOf(seconds: number): string {
	if (seconds < 600) return '对线期';
	if (seconds < 1200) return '前中期';
	if (seconds < 1800) return '中期';
	if (seconds < 2400) return '中后期';
	return '后期';
}

// ---------------------------------------------------------------- 底图

function renderFallbackBackground(ctx: CanvasRenderingContext2D): void {
	ctx.fillStyle = '#0b1014';
	ctx.fillRect(0, 0, SIZE, SIZE);
}

function renderField(ctx: CanvasRenderingContext2D): void {
	ctx.clearRect(0, 0, SIZE, SIZE);
	const { x0, y0, x1, y1, radius } = PLAYFIELD;
	const [left, top] = project(x0, y1);
	const [right, bottom] = project(x1, y0);
	const width = right - left;
	const height = bottom - top;

	ctx.save();
	roundedRect(ctx, left, top, width, height, radius * UNIT);
	ctx.shadowColor = 'rgba(0,0,0,.85)';
	ctx.shadowBlur = 32;
	ctx.shadowOffsetY = 10;
	ctx.fillStyle = '#0b1014';
	ctx.fill();
	ctx.shadowColor = 'transparent';
	ctx.shadowBlur = 0;
	ctx.shadowOffsetY = 0;

	roundedRect(ctx, left, top, width, height, radius * UNIT);
	ctx.clip();

	const fieldGradient = ctx.createLinearGradient(left, bottom, right, top);
	fieldGradient.addColorStop(0, '#172820');
	fieldGradient.addColorStop(0.48, '#11191e');
	fieldGradient.addColorStop(1, '#28181b');
	ctx.fillStyle = fieldGradient;
	ctx.fillRect(left, top, width, height);

	drawRadialGlow(ctx, project(80, 86), 86 * UNIT, 'rgba(74,222,128,.11)');
	drawRadialGlow(ctx, project(170, 166), 86 * UNIT, 'rgba(248,113,113,.10)');

	drawHighGround(ctx, project(80, 86), 31 * UNIT, SIDE_COLOR[0]);
	drawHighGround(ctx, project(170, 166), 31 * UNIT, SIDE_COLOR[1]);

	drawJungle(ctx, left, top, width, height);
	drawRiver(ctx);
	drawLanes(ctx);

	const vignette = ctx.createRadialGradient(SIZE / 2, SIZE / 2, SIZE * 0.28, SIZE / 2, SIZE / 2, SIZE * 0.74);
	vignette.addColorStop(0, 'rgba(0,0,0,0)');
	vignette.addColorStop(1, 'rgba(0,0,0,.28)');
	ctx.fillStyle = vignette;
	ctx.fillRect(left, top, width, height);

	drawMapLabel(ctx, '天辉', project(69, 72)[0], project(69, 72)[1], 'rgba(134,239,172,.9)', SIDE_COLOR[0]);
	drawMapLabel(ctx, '夜魇', project(185, 184)[0], project(185, 184)[1], 'rgba(252,165,165,.9)', SIDE_COLOR[1]);
	drawMapLabel(ctx, '上路', project(126, 186)[0], project(126, 186)[1], 'rgba(241,243,245,.58)');
	drawMapLabel(ctx, '中路', project(109, 139)[0], project(109, 139)[1], 'rgba(241,243,245,.58)');
	drawMapLabel(ctx, '下路', project(190, 84)[0], project(190, 84)[1], 'rgba(241,243,245,.58)');

	ctx.restore();

	roundedRect(ctx, left, top, width, height, radius * UNIT);
	ctx.strokeStyle = 'rgba(241,243,245,.16)';
	ctx.lineWidth = 2;
	ctx.stroke();

	roundedRect(ctx, left + 5, top + 5, width - 10, height - 10, radius * UNIT - 5);
	ctx.strokeStyle = 'rgba(236,192,128,.06)';
	ctx.lineWidth = 1;
	ctx.stroke();
}

function drawRadialGlow(ctx: CanvasRenderingContext2D, [x, y]: [number, number], radius: number, color: string): void {
	const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
	gradient.addColorStop(0, color);
	gradient.addColorStop(1, 'rgba(0,0,0,0)');
	ctx.fillStyle = gradient;
	ctx.beginPath();
	ctx.arc(x, y, radius, 0, Math.PI * 2);
	ctx.fill();
}

function drawHighGround(ctx: CanvasRenderingContext2D, [x, y]: [number, number], radius: number, color: string): void {
	const gradient = ctx.createRadialGradient(x, y, radius * 0.25, x, y, radius);
	gradient.addColorStop(0, hexRgba(color, 0.1));
	gradient.addColorStop(0.7, hexRgba(color, 0.04));
	gradient.addColorStop(1, 'rgba(0,0,0,0)');
	ctx.fillStyle = gradient;
	ctx.beginPath();
	ctx.arc(x, y, radius, 0, Math.PI * 2);
	ctx.fill();

	ctx.save();
	ctx.strokeStyle = hexRgba(color, 0.16);
	ctx.lineWidth = 0.3 * UNIT;
	ctx.setLineDash([1.6 * UNIT, 2.2 * UNIT]);
	ctx.beginPath();
	ctx.arc(x, y, radius * 0.72, 0, Math.PI * 2);
	ctx.stroke();
	ctx.setLineDash([]);
	ctx.strokeStyle = hexRgba(color, 0.08);
	ctx.beginPath();
	ctx.arc(x, y, radius, 0, Math.PI * 2);
	ctx.stroke();
	ctx.restore();
}

function drawJungle(ctx: CanvasRenderingContext2D, left: number, top: number, width: number, height: number): void {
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
					Math.max(8, radius * UNIT - 10),
				)
			) {
				continue;
			}
			drawTreeCluster(ctx, px, py, rng, x + y < 250);
		}
	}
}

function drawTreeCluster(ctx: CanvasRenderingContext2D, x: number, y: number, rng: () => number, radiant: boolean): void {
	const palette = radiant
		? ['rgba(84,151,116,.22)', 'rgba(63,122,96,.20)', 'rgba(112,170,132,.16)']
		: ['rgba(112,116,113,.18)', 'rgba(132,96,101,.15)', 'rgba(154,128,117,.12)'];
	const count = 3;
	for (let index = 0; index < count; index += 1) {
		const angle = rng() * Math.PI * 2;
		const distance = index === 0 ? 0 : (0.8 + rng() * 1.2) * UNIT;
		const radius = (1.35 + rng() * 0.65) * UNIT;
		ctx.beginPath();
		ctx.arc(x + Math.cos(angle) * distance, y + Math.sin(angle) * distance, radius, 0, Math.PI * 2);
		ctx.fillStyle = palette[index] ?? palette[0]!;
		ctx.fill();
		ctx.strokeStyle = 'rgba(229,243,233,.04)';
		ctx.lineWidth = 0.18 * UNIT;
		ctx.stroke();
	}
}

function drawRiver(ctx: CanvasRenderingContext2D): void {
	const path = RIVER_PATH.map(([x, y]) => project(x, y));
	strokeCanvasPath(ctx, path, 'rgba(4,10,14,.82)', 6.8 * UNIT);
	strokeCanvasPath(ctx, path, 'rgba(22,56,72,.88)', 5.5 * UNIT);
	strokeCanvasPath(ctx, path, 'rgba(83,155,184,.24)', 2.8 * UNIT);
	strokeCanvasPath(ctx, path, 'rgba(180,230,248,.25)', 0.42 * UNIT, [1.4 * UNIT, 3.2 * UNIT]);

	for (const [x, y] of ROSHAN_PITS) {
		const [px, py] = project(x, y);
		const glow = ctx.createRadialGradient(px, py, 0, px, py, 9.5 * UNIT);
		glow.addColorStop(0, 'rgba(46,112,139,.34)');
		glow.addColorStop(0.65, 'rgba(22,66,85,.18)');
		glow.addColorStop(1, 'rgba(0,0,0,0)');
		ctx.fillStyle = glow;
		ctx.beginPath();
		ctx.arc(px, py, 9.5 * UNIT, 0, Math.PI * 2);
		ctx.fill();

		ctx.save();
		ctx.strokeStyle = 'rgba(125,211,252,.32)';
		ctx.lineWidth = 0.42 * UNIT;
		ctx.beginPath();
		ctx.arc(px, py, 5.1 * UNIT, 0, Math.PI * 2);
		ctx.stroke();
		ctx.strokeStyle = 'rgba(125,211,252,.16)';
		ctx.setLineDash([0.8 * UNIT, 1.3 * UNIT]);
		ctx.beginPath();
		ctx.arc(px, py, 3.4 * UNIT, 0, Math.PI * 2);
		ctx.stroke();
		ctx.restore();
	}
}

function drawLanes(ctx: CanvasRenderingContext2D): void {
	for (const path of Object.values(LANE_PATHS)) {
		const points = path.map(([x, y]) => project(x, y));
		strokeCanvasPath(ctx, points, 'rgba(4,7,10,.76)', 4.9 * UNIT);
		strokeCanvasPath(ctx, points, 'rgba(176,160,137,.19)', 3.6 * UNIT);
		strokeCanvasPath(ctx, points, 'rgba(236,222,198,.30)', 0.36 * UNIT, [1.6 * UNIT, 1.8 * UNIT]);
	}
}

function drawMapLabel(
	ctx: CanvasRenderingContext2D,
	text: string,
	x: number,
	y: number,
	color: string,
	dotColor?: string,
): void {
	ctx.save();
	const fontSize = Math.round(2.25 * UNIT);
	ctx.font = `700 ${fontSize}px ${FONT}`;
	const paddingX = 1.25 * UNIT;
	const dotSpace = dotColor ? 1.5 * UNIT : 0;
	const textWidth = ctx.measureText(text).width;
	const width = textWidth + paddingX * 2 + dotSpace;
	const height = 3.6 * UNIT;
	const left = clamp(x - width / 2, VIEW_PAD + 3, SIZE - VIEW_PAD - width - 3);
	const top = clamp(y - height / 2, VIEW_PAD + 3, SIZE - VIEW_PAD - height - 3);
	roundedRect(ctx, left, top, width, height, height / 2);
	ctx.fillStyle = 'rgba(9,13,17,.72)';
	ctx.fill();
	ctx.strokeStyle = 'rgba(241,243,245,.08)';
	ctx.lineWidth = 1;
	ctx.stroke();
	if (dotColor) {
		ctx.beginPath();
		ctx.arc(left + paddingX + 0.45 * UNIT, top + height / 2, 0.55 * UNIT, 0, Math.PI * 2);
		ctx.fillStyle = dotColor;
		ctx.fill();
	}
	ctx.fillStyle = color;
	ctx.textAlign = 'left';
	ctx.textBaseline = 'middle';
	ctx.fillText(text, left + paddingX + dotSpace, top + height / 2 + 0.1 * UNIT);
	ctx.restore();
}

// ---------------------------------------------------------------- 建筑

function renderStaticLayer(ctx: CanvasRenderingContext2D, time: number, fallTime: Map<number, number>): void {
	const ordered = [...MAP_BUILDINGS].sort((left, right) => {
		const rank = (building: MapBuilding): number => (building.kind === 'fort' ? 2 : building.kind === 'barracks' ? 0 : 1);
		return rank(left) - rank(right);
	});
	for (const building of ordered) {
		const [x, y] = project(building.x, building.y);
		const fallAt = fallTime.get(building.npcId);
		const fallen = fallAt !== undefined && fallAt <= time;
		drawBuilding(ctx, building, x, y, fallen);
		if (fallAt !== undefined && Math.abs(time - fallAt) < 0.9) {
			ctx.save();
			ctx.strokeStyle = hexRgba(SIDE_COLOR[building.side] ?? SIDE_COLOR[0], 0.55);
			ctx.lineWidth = 0.45 * UNIT;
			ctx.beginPath();
			ctx.arc(x, y, (4.5 + (1 - Math.abs(time - fallAt) / 0.9) * 3.4) * UNIT, 0, Math.PI * 2);
			ctx.stroke();
			ctx.restore();
		}
	}
}

function drawBuilding(ctx: CanvasRenderingContext2D, building: MapBuilding, x: number, y: number, fallen: boolean): void {
	const color = SIDE_COLOR[building.side] ?? SIDE_COLOR[0];
	ctx.save();
	if (fallen) ctx.globalAlpha = 0.24;
	if (!fallen && building.kind === 'fort') {
		ctx.shadowColor = color;
		ctx.shadowBlur = 18;
	}

	if (building.kind === 'tower') {
		drawPolygon(ctx, x, y, 2.65 * UNIT, 6, Math.PI / 6);
		ctx.fillStyle = color;
		ctx.fill();
		ctx.strokeStyle = 'rgba(8,12,16,.9)';
		ctx.lineWidth = 0.5 * UNIT;
		ctx.stroke();
		drawPolygon(ctx, x, y, 1.05 * UNIT, 4, Math.PI / 4);
		ctx.fillStyle = 'rgba(10,15,19,.6)';
		ctx.fill();
	} else if (building.kind === 'barracks') {
		for (const offset of [-0.92, 0.92]) {
			roundedRect(ctx, x + offset * UNIT - 0.58 * UNIT, y - 1.15 * UNIT, 1.16 * UNIT, 2.3 * UNIT, 0.35 * UNIT);
			ctx.fillStyle = color;
			ctx.fill();
			ctx.strokeStyle = 'rgba(8,12,16,.85)';
			ctx.lineWidth = 0.38 * UNIT;
			ctx.stroke();
		}
	} else {
		ctx.save();
		ctx.strokeStyle = hexRgba(color, 0.26);
		ctx.lineWidth = 0.35 * UNIT;
		ctx.setLineDash([1 * UNIT, 1.8 * UNIT]);
		ctx.beginPath();
		ctx.arc(x, y, 5.5 * UNIT, 0, Math.PI * 2);
		ctx.stroke();
		ctx.restore();
		drawPolygon(ctx, x, y, 4.1 * UNIT, 8, Math.PI / 8);
		ctx.fillStyle = color;
		ctx.fill();
		ctx.strokeStyle = 'rgba(8,12,16,.92)';
		ctx.lineWidth = 0.7 * UNIT;
		ctx.stroke();
		drawPolygon(ctx, x, y, 2.3 * UNIT, 8, Math.PI / 8);
		ctx.fillStyle = 'rgba(10,15,19,.8)';
		ctx.fill();
		drawPolygon(ctx, x, y, 1.15 * UNIT, 4, Math.PI / 4);
		ctx.fillStyle = hexRgba(color, 0.85);
		ctx.fill();
	}
	ctx.restore();

	if (fallen) {
		ctx.save();
		const size = (building.kind === 'fort' ? 2.8 : 2.05) * UNIT;
		ctx.strokeStyle = 'rgba(241,243,245,.82)';
		ctx.lineWidth = 0.44 * UNIT;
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
	ctx.strokeStyle = 'rgba(5,8,11,.9)';
	ctx.lineWidth = width + 0.72 * UNIT;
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

function drawHeroToken(ctx: CanvasRenderingContext2D, actor: Actor, dimmed: boolean): void {
	const { info, image, tokenX: x, tokenY: y, radius, isFocus, isSelected } = actor;
	const sideColor = SIDE_COLOR[info.isRadiant ? 0 : 1] ?? '#f1f3f5';

	ctx.save();
	ctx.globalAlpha = dimmed ? 0.34 : 1;
	ctx.shadowColor = 'rgba(0,0,0,.6)';
	ctx.shadowBlur = isFocus ? 18 : 8;
	ctx.beginPath();
	ctx.arc(x, y, radius + 0.55 * UNIT, 0, Math.PI * 2);
	ctx.fillStyle = 'rgba(5,8,11,.82)';
	ctx.fill();
	ctx.shadowColor = 'transparent';
	ctx.shadowBlur = 0;

	if (isSelected) {
		ctx.beginPath();
		ctx.arc(x, y, radius + 1.18 * UNIT, 0, Math.PI * 2);
		ctx.strokeStyle = 'rgba(241,243,245,.78)';
		ctx.lineWidth = 0.28 * UNIT;
		ctx.stroke();
	}

	ctx.beginPath();
	ctx.arc(x, y, radius + 0.38 * UNIT, 0, Math.PI * 2);
	ctx.fillStyle = '#0c1116';
	ctx.fill();
	ctx.strokeStyle = sideColor;
	ctx.lineWidth = 0.52 * UNIT;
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
		ctx.fillStyle = info.color;
		ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
		ctx.fillStyle = 'rgba(10,14,18,.85)';
		ctx.font = `700 ${Math.round(radius * 1.1)}px ${FONT}`;
		ctx.textAlign = 'center';
		ctx.textBaseline = 'middle';
		ctx.fillText(info.name.trim().slice(0, 1) || '?', x, y + 0.1 * UNIT);
	}
	ctx.restore();

	ctx.beginPath();
	ctx.arc(x, y, radius, 0, Math.PI * 2);
	ctx.strokeStyle = 'rgba(5,8,11,.56)';
	ctx.lineWidth = 0.26 * UNIT;
	ctx.stroke();
	ctx.restore();

	if (isFocus) drawNamePill(ctx, x, y - radius - 2.2 * UNIT, info.name, sideColor);
}

function drawNamePill(ctx: CanvasRenderingContext2D, x: number, y: number, text: string, borderColor: string): void {
	ctx.save();
	ctx.font = `700 ${Math.round(2.4 * UNIT)}px ${FONT}`;
	const paddingX = 1.2 * UNIT;
	const height = 3.35 * UNIT;
	const width = ctx.measureText(text).width + paddingX * 2;
	const left = clamp(x - width / 2, VIEW_PAD + 3, SIZE - VIEW_PAD - width - 3);
	const top = clamp(y - height / 2, VIEW_PAD + 3, SIZE - VIEW_PAD - height - 3);
	roundedRect(ctx, left, top, width, height, height / 2);
	ctx.fillStyle = 'rgba(8,11,15,.92)';
	ctx.fill();
	ctx.strokeStyle = borderColor;
	ctx.globalAlpha = 0.5;
	ctx.lineWidth = 0.25 * UNIT;
	ctx.stroke();
	ctx.globalAlpha = 1;
	ctx.fillStyle = '#f1f3f5';
	ctx.textAlign = 'center';
	ctx.textBaseline = 'middle';
	ctx.fillText(text, left + width / 2, top + height / 2 + 0.1 * UNIT);
	ctx.restore();
}

function drawWard(ctx: CanvasRenderingContext2D, x: number, y: number, fill: string, stroke: string): void {
	const width = 3.2 * UNIT;
	const lid = 1.28 * UNIT;
	ctx.save();
	ctx.globalAlpha = 0.94;
	ctx.beginPath();
	ctx.moveTo(x - width / 2, y);
	ctx.quadraticCurveTo(x, y - lid * 2, x + width / 2, y);
	ctx.quadraticCurveTo(x, y + lid * 2, x - width / 2, y);
	ctx.closePath();
	ctx.fillStyle = fill;
	ctx.fill();
	ctx.lineWidth = 0.55 * UNIT;
	ctx.strokeStyle = stroke;
	ctx.stroke();
	ctx.beginPath();
	ctx.arc(x, y, 0.62 * UNIT, 0, Math.PI * 2);
	ctx.fillStyle = 'rgba(11,16,20,.92)';
	ctx.fill();
	ctx.restore();
}

function drawRoshanMarker(ctx: CanvasRenderingContext2D, x: number, y: number): void {
	const radius = 3.9 * UNIT;
	ctx.save();
	ctx.shadowColor = 'rgba(236,192,128,.55)';
	ctx.shadowBlur = 18;
	ctx.beginPath();
	ctx.arc(x, y, radius, 0, Math.PI * 2);
	ctx.fillStyle = 'rgba(39,28,20,.94)';
	ctx.fill();
	ctx.strokeStyle = '#ecc080';
	ctx.lineWidth = 0.55 * UNIT;
	ctx.stroke();
	ctx.shadowColor = 'transparent';
	ctx.shadowBlur = 0;

	// 两只向上弯的角，避免肉山只剩一个无特征的圆点。
	ctx.strokeStyle = '#f5d6a6';
	ctx.lineWidth = 0.42 * UNIT;
	ctx.lineCap = 'round';
	ctx.beginPath();
	ctx.moveTo(x - radius * 0.62, y - radius * 0.25);
	ctx.quadraticCurveTo(x - radius * 1.05, y - radius * 0.95, x - radius * 0.32, y - radius * 0.72);
	ctx.moveTo(x + radius * 0.62, y - radius * 0.25);
	ctx.quadraticCurveTo(x + radius * 1.05, y - radius * 0.95, x + radius * 0.32, y - radius * 0.72);
	ctx.stroke();

	ctx.fillStyle = '#f5d6a6';
	for (const direction of [-1, 1]) {
		ctx.beginPath();
		ctx.arc(x + direction * radius * 0.32, y + radius * 0.05, radius * 0.11, 0, Math.PI * 2);
		ctx.fill();
	}
	ctx.restore();

	drawCanvasPill(ctx, '肉山', x, y + radius + 2.5 * UNIT, '#f5d6a6', 'rgba(236,192,128,.45)');
}

function drawCanvasPill(
	ctx: CanvasRenderingContext2D,
	text: string,
	x: number,
	y: number,
	color: string,
	borderColor: string,
): void {
	ctx.save();
	ctx.font = `700 ${Math.round(2.05 * UNIT)}px ${FONT}`;
	const paddingX = 1 * UNIT;
	const height = 3 * UNIT;
	const width = ctx.measureText(text).width + paddingX * 2;
	const left = clamp(x - width / 2, VIEW_PAD + 3, SIZE - VIEW_PAD - width - 3);
	const top = clamp(y - height / 2, VIEW_PAD + 3, SIZE - VIEW_PAD - height - 3);
	roundedRect(ctx, left, top, width, height, height / 2);
	ctx.fillStyle = 'rgba(8,11,15,.86)';
	ctx.fill();
	ctx.strokeStyle = borderColor;
	ctx.lineWidth = 0.2 * UNIT;
	ctx.stroke();
	ctx.fillStyle = color;
	ctx.textAlign = 'center';
	ctx.textBaseline = 'middle';
	ctx.fillText(text, left + width / 2, top + height / 2 + 0.1 * UNIT);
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

function hexRgba(hex: string, alpha: number): string {
	const normalized = hex.replace('#', '');
	const value = Number.parseInt(normalized.length === 3 ? normalized.replace(/(.)/g, '$1$1') : normalized, 16);
	if (!Number.isFinite(value)) return `rgba(241,243,245,${alpha})`;
	const red = (value >> 16) & 255;
	const green = (value >> 8) & 255;
	const blue = value & 255;
	return `rgba(${red},${green},${blue},${alpha})`;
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
