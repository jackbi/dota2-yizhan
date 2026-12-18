import assert from 'node:assert/strict';
import {
	clearReplaySelection,
	EMPTY_REPLAY_SELECTION,
	replayFocusHero,
	toggleReplaySelection,
	updateReplayHover,
} from '../src/lib/replaySelection.ts';

let cases = 0;
const ok = (label: string): void => {
	cases += 1;
	console.log(`  ✓ ${label}`);
};

{
	const selected = toggleReplaySelection(EMPTY_REPLAY_SELECTION, 5);
	assert.deepEqual(selected, { selectedHero: 5, hoverHero: null });
	assert.equal(replayFocusHero(selected), 5);
}
ok('点击英雄后锁定选中，并清掉瞬态 hover');

{
	const hovered = updateReplayHover({ selectedHero: 5, hoverHero: null }, 7);
	assert.deepEqual(hovered, { selectedHero: 5, hoverHero: 7 });
	assert.equal(replayFocusHero(hovered), 7, '悬停另一个英雄时焦点跟随指针');

	const clicked = toggleReplaySelection(hovered, 7);
	assert.deepEqual(clicked, { selectedHero: 7, hoverHero: null }, '点击后用选中项接管焦点');

	const cancelled = toggleReplaySelection(clicked, 7);
	assert.deepEqual(cancelled, { selectedHero: null, hoverHero: null }, '再次点击必须彻底取消高亮');
	assert.equal(replayFocusHero(cancelled), null, '按钮即使仍有焦点，画布也不应继续高亮');
}
ok('指针悬停后点击、再次点击取消不会残留 hover 高亮');

{
	const hovered = updateReplayHover(EMPTY_REPLAY_SELECTION, 3);
	assert.strictEqual(updateReplayHover(hovered, 3), hovered, '同一 hover 状态应复用对象，避免重复重绘');
	assert.deepEqual(clearReplaySelection(), { selectedHero: null, hoverHero: null });
}
ok('重复 hover 去重，点击地图空白清除全部选择状态');

console.log(`replaySelection 全部断言通过（${cases} 组）`);
