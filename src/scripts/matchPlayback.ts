import { formatElapsed } from '../lib/format';
import { readReplayPalette, type ReplayPalette } from '../lib/replayPalette';
import { buildReplayMoments } from '../lib/replayMoments';
import {
	clearReplaySelection,
	EMPTY_REPLAY_SELECTION,
	replayFocusHero,
	toggleReplaySelection,
	updateReplayHover,
	type ReplaySelectionState,
} from '../lib/replaySelection';
import {
	createReplayField,
	renderFallbackBackground,
	renderReplayFrame,
	REPLAY_SIZE,
	REPLAY_UNIT,
	type ReplayMeta,
	type ReplayPlayback,
	type ReplayTokenBounds,
} from './replayRenderer';

/**
 * 地图回放控制器：DOM 接线、轨迹请求、播放控制、选择状态与时间轴。
 *
 * 底图、建筑、眼位、肉山、尾迹与英雄 token 的 Canvas 绘制全部在 replayRenderer.ts。
 */

const meta = readMeta();
const root = document.getElementById('replay-root');
const canvas = document.getElementById('replay-canvas') as HTMLCanvasElement | null;

if (meta && root && canvas) setup(meta, root, canvas);

function readMeta(): ReplayMeta | null {
	const element = document.getElementById('replay-meta');
	if (!element?.textContent) return null;
	try {
		return JSON.parse(element.textContent) as ReplayMeta;
	} catch {
		return null;
	}
}

function setup(meta: ReplayMeta, root: HTMLElement, canvas: HTMLCanvasElement): void {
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

	let palette: ReplayPalette;
	try {
		palette = readReplayPalette();
	} catch {
		return;
	}

	const fieldCanvas = createReplayField(palette);
	if (!fieldCanvas) {
		renderFallbackBackground(ctx, palette);
		return;
	}

	const metaByHero = new Map(meta.players.map((player) => [player.heroId, player]));
	const tokenImages = new Map<number, HTMLImageElement>();
	const fallTime = new Map<number, number>();

	let playback: ReplayPlayback | null = null;
	let duration = Math.max(1, meta.duration);
	let time = 0;
	let playing = false;
	let speed = 1;
	let selection: ReplaySelectionState = EMPTY_REPLAY_SELECTION;
	let showWards = wardToggle?.checked ?? true;
	let frame = 0;
	let lastFrameAt = 0;
	let lastTokens: ReplayTokenBounds[] = [];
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
		button.addEventListener('pointerenter', (event) => {
			if (event.pointerType !== 'touch') setHover(heroId);
		});
		button.addEventListener('pointerleave', () => clearHover(heroId));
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
			selection = clearReplaySelection();
			syncRoster();
			render();
		}
	});

	canvas.addEventListener('pointermove', (event) => {
		if (event.pointerType === 'touch') return;
		const hit = tokenAtEvent(event);
		canvas.style.cursor = hit ? 'pointer' : 'crosshair';
		setHover(hit?.heroId ?? null);
	});

	canvas.addEventListener('pointerleave', () => {
		setHover(null);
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
			const body = (await response.json()) as { ok: boolean; playback?: ReplayPlayback; reason?: string };
			if (!body.ok || !body.playback) {
				if (hint) hint.textContent = body.reason ?? '取轨迹失败';
				restoreLoadButton();
				return;
			}
			playback = body.playback;
			duration = Math.max(1, playback.durationSeconds || meta.duration);
			time = Math.min(time, duration);
			fallTime.clear();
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
			dot.className = 'replay-moment-dot h-2 w-2 shrink-0 rounded-full';
			if (moment.kind === 'roshan') dot.dataset.kind = 'roshan';
			else dot.dataset.side = moment.side === 1 ? 'dire' : 'radiant';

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
		lastTokens = renderReplayFrame(ctx, {
			fieldCanvas,
			playback,
			time,
			metaByHero,
			tokenImages,
			fallTime,
			showWards,
			selectedHero: selection.selectedHero,
			focusHero: replayFocusHero(selection),
			palette,
		});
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
			if (active) button.setAttribute('aria-current', 'true');
			else button.removeAttribute('aria-current');
		}
	}

	function selectHero(heroId: number): void {
		selection = toggleReplaySelection(selection, heroId);
		syncRoster();
		render();
	}

	function setHover(heroId: number | null): void {
		const next = updateReplayHover(selection, heroId);
		if (next === selection) return;
		selection = next;
		syncRoster();
		render();
	}

	function clearHover(heroId: number): void {
		if (selection.hoverHero === heroId) setHover(null);
	}

	function syncRoster(): void {
		for (const button of playerButtons) {
			const heroId = Number(button.dataset.hero);
			button.setAttribute('aria-pressed', String(selection.selectedHero === heroId));
			button.dataset.hover = String(selection.hoverHero === heroId);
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
		const x = ((event.clientX - rect.left) / rect.width) * REPLAY_SIZE;
		const y = ((event.clientY - rect.top) / rect.height) * REPLAY_SIZE;
		let best: { heroId: number; distance: number } | null = null;
		for (const token of lastTokens) {
			const distance = Math.hypot(x - token.x, y - token.y);
			if (
				distance <= Math.max(token.radius * 1.35, 3.1 * REPLAY_UNIT) &&
				(!best || distance < best.distance)
			) {
				best = { heroId: token.heroId, distance };
			}
		}
		return best;
	}
}

function phaseOf(seconds: number): string {
	if (seconds < 600) return '对线期';
	if (seconds < 1200) return '前中期';
	if (seconds < 1800) return '中期';
	if (seconds < 2400) return '中后期';
	return '后期';
}
