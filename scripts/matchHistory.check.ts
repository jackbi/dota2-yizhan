import assert from 'node:assert/strict';
import {
	backfillHistory,
	HISTORY_DAYS,
	HISTORY_PAGE_LIMIT,
	HISTORY_PAGE_SIZE,
	HISTORY_SEGMENT_VERSION,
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

// 已有完整索引与最新页有交集时，一轮就接上，不需要再翻分页。
{
	const prior = [row(160, NOW - 3600), row(150, NOW - 50 * DAY), row(120, SINCE + DAY)];
	const result = await backfillHistory({
		since: SINCE,
		head: [row(161, NOW - 1800), row(160, NOW - 3600)],
		previous: prior,
		priorComplete: true,
		limit: 20,
		loadPage: async () => {
			throw new Error('已经接上旧索引时不应再翻页');
		},
	});
	assert.equal(result.status.complete, true, '最新页命中旧完整索引时立即完成');
	assert.equal(result.status.pagesFetched, 0, '不需要额外分页请求');
	assert.equal(result.segment, null, '完成时不保留续传片段');
	assert.deepEqual(result.rows.map(item => item.match_id), [161, 160, 150, 120], '合并后保留新旧窗口内的全部比赛');
}

// 90 天窗口超过 2000 条时，第一轮到页数上限后必须从游标续传，第二轮能拿到第 21 页。
{
	const total = 2300;
	const all = Array.from({ length: total }, (_, index) => row(total - index, NOW - index * 60));
	const head = all.slice(0, HISTORY_PAGE_SIZE);
	const pageOf = (cursor: number): HistoryMatch[] => all.filter(item => item.match_id < cursor).slice(0, HISTORY_PAGE_SIZE);
	const firstCalls: number[] = [];
	const first = await backfillHistory({
		since: SINCE,
		head,
		previous: [],
		priorComplete: false,
		limit: HISTORY_PAGE_LIMIT,
		loadPage: async (cursor) => {
			firstCalls.push(cursor);
			return pageOf(cursor);
		},
	});
	assert.equal(first.status.complete, false, '超过每轮页数上限时不能伪装成完整');
	assert.equal(first.status.reason, 'page-limit');
	assert.equal(first.status.pagesFetched, HISTORY_PAGE_LIMIT);
	assert.equal(first.status.resumeCursor, 201, '第一轮停在下一页游标');
	assert.equal(first.rows.length, 2100, '返回的是从最新页连续向前的一段');
	assert.equal(first.rows.at(-1)?.match_id, 201);
	assert.ok(first.segment && first.segment.version === HISTORY_SEGMENT_VERSION, '未完成的一轮要保存连续片段');
	assert.equal(first.segment?.rows.length, 2100);

	const secondCalls: number[] = [];
	const second = await backfillHistory({
		since: SINCE,
		head,
		previous: [],
		priorComplete: false,
		savedSegment: first.segment,
		limit: HISTORY_PAGE_LIMIT,
		loadPage: async (cursor) => {
			secondCalls.push(cursor);
			return pageOf(cursor);
		},
	});
	assert.equal(second.status.complete, true, '第二轮从保存片段的最老游标继续，最终走到窗口边界');
	assert.equal(second.segment, null, '完整后清空续传片段');
	assert.equal(second.rows.length, total, '两轮连续片段合起来覆盖全部 2300 条');
	assert.ok(secondCalls[0] === 201, '第二轮第一页必须从第 21 页的游标开始，不能再次从最新页重翻');
	assert.ok(secondCalls.every(cursor => cursor <= 201));
}

// 历史索引有缺口时，不能把旧索引和最新片段直接拼成一份看起来连续的视图。
{
	const oldPrior = [row(500, NOW - 20 * DAY), row(400, NOW - 30 * DAY)];
	const result = await backfillHistory({
		since: SINCE,
		head: [row(900, NOW - 3600)],
		previous: oldPrior,
		priorComplete: true,
		limit: 5,
		loadPage: async () => null,
	});
	assert.equal(result.status.complete, false);
	assert.equal(result.status.reason, 'fetch-failed');
	assert.deepEqual(result.rows.map(item => item.match_id), [900], '断档期间只返回已经连续接上的新片段');
	assert.equal(result.status.resumeCursor, 900, '失败时保留游标供下一轮重试');
}

// 保存片段只有和当前页/最新页真的相交时才合并；尚未接上时不能提前拼入。
{
	const savedSegment = {
		version: HISTORY_SEGMENT_VERSION,
		rows: [row(800, NOW - 3 * 3600), row(700, NOW - 4 * 3600)],
	};
	const disconnected = await backfillHistory({
		since: SINCE,
		head: [row(900, NOW - 3600)],
		previous: [],
		priorComplete: false,
		savedSegment,
		limit: 5,
		loadPage: async () => null,
	});
	assert.deepEqual(disconnected.rows.map(item => item.match_id), [900], '没有交集时旧片段不能拼进来');

	const connected = await backfillHistory({
		since: SINCE,
		head: [row(900, NOW - 3600)],
		previous: [],
		priorComplete: false,
		savedSegment,
		limit: 5,
		loadPage: async () => [row(800, NOW - 3 * 3600)],
	});
	assert.deepEqual(connected.rows.map(item => item.match_id), [900, 800, 700], '翻页命中保存片段后才合并并沿最老游标继续');
}

{
	const result = await backfillHistory({
		since: SINCE,
		head: [row(900, NOW - 3600)],
		previous: [],
		priorComplete: false,
		limit: 5,
		loadPage: async () => [{ nope: true }],
	});
	assert.equal(result.status.complete, false);
	assert.equal(result.status.reason, 'invalid-page', '分页行结构损坏要明确标记，不能当成翻到边界');
	assert.equal(result.status.pagesFetched, 0, '无效分页不能计入已获取页数');
}

console.log('matchHistory 断言通过');
