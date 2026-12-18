import assert from 'node:assert/strict';
import {
	HISTORY_DAYS,
	HISTORY_PAGE_LIMIT,
	HISTORY_PAGE_SIZE,
	HISTORY_VERSION,
	historyBackfillReady,
	historyPageFinished,
	historyPriorCoversStart,
	mergeHistoryRows,
	type HistoryMatch,
} from '../src/lib/matchHistory.ts';

const DAY = 24 * 3600;
const NOW = 1_800_000_000;
const SINCE = NOW - HISTORY_DAYS * DAY;
const row = (id: number, at: number, name = `队${id}`): HistoryMatch => ({
	match_id: id,
	start_time: at,
	radiant_team_id: id,
	dire_team_id: id + 1,
	radiant_name: name,
	dire_name: `队${id + 1}`,
	leagueid: 1,
});

const old = row(1, SINCE - 1);
const early = row(2, SINCE + DAY);
const middle = row(3, NOW - 10 * DAY);
const latest = row(4, NOW - 3600);

const merged = mergeHistoryRows([old, early], [latest, { ...middle, radiant_name: '更新后的队名' }], SINCE);
assert.equal(merged.changed, true);
assert.deepEqual(merged.rows.map((item) => item.match_id), [4, 3, 2], '淘汰窗口外旧行、合并新行并按时间倒序');
assert.equal(merged.rows.find((item) => item.match_id === 3)?.radiant_name, '更新后的队名', '同一比赛以当前页为准');

const second = mergeHistoryRows(merged.rows, [latest], SINCE);
assert.equal(second.changed, false, '没有新增或淘汰时不应重复写盘');

const meta = { version: HISTORY_VERSION, complete: true, since: SINCE - DAY };
assert.equal(historyBackfillReady(merged.rows, meta, SINCE, NOW), true, '窗口头尾都有数据且上次回补已跨界，可以跳过联网翻页');
assert.equal(historyBackfillReady(merged.rows, { complete: false, since: SINCE }, SINCE, NOW), false, '未完成标记不能跳过');
assert.equal(historyBackfillReady([latest], meta, SINCE, NOW), false, '站点长期停更导致窗口头缺失时必须重新回补');
assert.equal(historyPriorCoversStart(merged.rows, meta, SINCE), true, '新版缓存覆盖了窗口起点，就能作为向前翻页的接续边界');
assert.equal(historyPriorCoversStart(merged.rows, { complete: true, since: SINCE - DAY }, SINCE), false, '升级前的 complete 标记不能跳过新版的连续翻页验证');
assert.equal(historyPriorCoversStart([latest], meta, SINCE), false, '旧缓存缺窗口起点时不能假装完整');
assert.equal(historyBackfillReady(merged.rows, { version: HISTORY_VERSION, complete: true, since: SINCE + DAY }, SINCE, NOW), false, '旧标记晚于当前窗口起点时必须重新回补');
const older = [row(20, SINCE + DAY), row(21, SINCE + 30 * DAY)];
assert.equal(historyPriorCoversStart(older, meta, SINCE), true);
assert.equal(historyBackfillReady(older, meta, SINCE, NOW), false, '旧缓存尾部已过时，必须由最新页向前接上；只看旧缓存首尾会漏掉中间缺口');

const fullPage = Array.from({ length: HISTORY_PAGE_SIZE }, (_, index) => row(index + 10, NOW - index * 60));
assert.equal(historyPageFinished(fullPage, SINCE), false, '满页且仍在窗口内应继续往前翻');
assert.equal(historyPageFinished(fullPage.slice(0, -1), SINCE), true, '不满一页说明上游已到底');
assert.equal(historyPageFinished([...fullPage.slice(0, -1), row(999, SINCE - 1)], SINCE), true, '出现窗口外比赛说明已经跨过 90 天边界');
assert.ok(HISTORY_PAGE_LIMIT >= 20, '每轮至少允许回补 20 页');

console.log('matchHistory 断言通过');
