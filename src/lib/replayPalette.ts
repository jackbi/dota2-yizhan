/**
 * 回放画布与名单共用的语义色 token。
 *
 * 色值只在 `src/styles/global.css` 的 `@theme` 中维护；组件传 token 名，
 * 浏览器里的 Canvas 在启动时读取一次计算后的 CSS 变量。
 */
export const RADIANT_PLAYER_TOKENS = [
	'--color-radiant',
	'--color-radiant-alt',
	'--color-radiant-lime',
	'--color-radiant-cyan',
	'--color-radiant-soft',
] as const;

export const DIRE_PLAYER_TOKENS = [
	'--color-dire',
	'--color-dire-orange',
	'--color-dire-pink',
	'--color-dire-purple',
	'--color-dire-soft',
] as const;

export type ReplayPlayerColorToken = (typeof RADIANT_PLAYER_TOKENS)[number] | (typeof DIRE_PLAYER_TOKENS)[number];

export interface ReplayPalette {
	radiant: string;
	radiantAlt: string;
	radiantLime: string;
	radiantCyan: string;
	dire: string;
	direOrange: string;
	direPink: string;
	direPurple: string;
	radiantSoft: string;
	direSoft: string;
	wardSentry: string;
	gold: string;
	goldSoft: string;
	cream: string;
	ink: string;
	ink2: string;
	surface: string;
	surface2: string;
	line: string;
	mapVoid: string;
}

const TOKEN_NAMES: Record<keyof ReplayPalette, string> = {
	radiant: '--color-radiant',
	radiantAlt: '--color-radiant-alt',
	radiantLime: '--color-radiant-lime',
	radiantCyan: '--color-radiant-cyan',
	dire: '--color-dire',
	direOrange: '--color-dire-orange',
	direPink: '--color-dire-pink',
	direPurple: '--color-dire-purple',
	radiantSoft: '--color-radiant-soft',
	direSoft: '--color-dire-soft',
	wardSentry: '--color-ward-sentry',
	gold: '--color-gold',
	goldSoft: '--color-gold-soft',
	cream: '--color-cream',
	ink: '--color-ink',
	ink2: '--color-ink-2',
	surface: '--color-surface',
	surface2: '--color-surface-2',
	line: '--color-line',
	mapVoid: '--color-map-void',
};

export function replayPlayerColorToken(isRadiant: boolean, index: number): ReplayPlayerColorToken {
	const tokens = isRadiant ? RADIANT_PLAYER_TOKENS : DIRE_PLAYER_TOKENS;
	return tokens[index % tokens.length] ?? tokens[0]!;
}

export function readReplayPalette(element: Element = document.documentElement): ReplayPalette {
	const styles = getComputedStyle(element);
	const read = (token: string): string => {
		const value = styles.getPropertyValue(token).trim();
		if (!value) throw new Error(`回放主题缺少 CSS 变量 ${token}`);
		return value;
	};
	return {
		radiant: read(TOKEN_NAMES.radiant),
		radiantAlt: read(TOKEN_NAMES.radiantAlt),
		radiantLime: read(TOKEN_NAMES.radiantLime),
		radiantCyan: read(TOKEN_NAMES.radiantCyan),
		dire: read(TOKEN_NAMES.dire),
		direOrange: read(TOKEN_NAMES.direOrange),
		direPink: read(TOKEN_NAMES.direPink),
		direPurple: read(TOKEN_NAMES.direPurple),
		radiantSoft: read(TOKEN_NAMES.radiantSoft),
		direSoft: read(TOKEN_NAMES.direSoft),
		wardSentry: read(TOKEN_NAMES.wardSentry),
		gold: read(TOKEN_NAMES.gold),
		goldSoft: read(TOKEN_NAMES.goldSoft),
		cream: read(TOKEN_NAMES.cream),
		ink: read(TOKEN_NAMES.ink),
		ink2: read(TOKEN_NAMES.ink2),
		surface: read(TOKEN_NAMES.surface),
		surface2: read(TOKEN_NAMES.surface2),
		line: read(TOKEN_NAMES.line),
		mapVoid: read(TOKEN_NAMES.mapVoid),
	};
}

const PLAYER_COLOR_FIELDS: Record<ReplayPlayerColorToken, keyof ReplayPalette> = {
	'--color-radiant': 'radiant',
	'--color-radiant-alt': 'radiantAlt',
	'--color-radiant-lime': 'radiantLime',
	'--color-radiant-cyan': 'radiantCyan',
	'--color-radiant-soft': 'radiantSoft',
	'--color-dire': 'dire',
	'--color-dire-orange': 'direOrange',
	'--color-dire-pink': 'direPink',
	'--color-dire-purple': 'direPurple',
	'--color-dire-soft': 'direSoft',
};

export function resolveReplayPlayerColor(palette: ReplayPalette, token: ReplayPlayerColorToken): string {
	return palette[PLAYER_COLOR_FIELDS[token]];
}
