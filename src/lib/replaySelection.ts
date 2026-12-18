/**
 * 地图回放的选中与瞬态悬停状态。
 *
 * pointer hover 只由真实指针触发，键盘 focus 不写入；点击切换选中时清掉 hover，
 * 这样触屏/鼠标再次点击取消后，即使按钮仍保留焦点也不会继续高亮。
 */
export interface ReplaySelectionState {
	readonly selectedHero: number | null;
	readonly hoverHero: number | null;
}

export const EMPTY_REPLAY_SELECTION: ReplaySelectionState = {
	selectedHero: null,
	hoverHero: null,
};

export function toggleReplaySelection(state: ReplaySelectionState, heroId: number): ReplaySelectionState {
	return {
		selectedHero: state.selectedHero === heroId ? null : heroId,
		hoverHero: null,
	};
}

export function updateReplayHover(state: ReplaySelectionState, heroId: number | null): ReplaySelectionState {
	if (state.hoverHero === heroId) return state;
	return { ...state, hoverHero: heroId };
}

export function clearReplaySelection(): ReplaySelectionState {
	return EMPTY_REPLAY_SELECTION;
}

export function replayFocusHero(state: ReplaySelectionState): number | null {
	return state.hoverHero ?? state.selectedHero;
}
