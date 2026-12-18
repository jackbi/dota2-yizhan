/**
 * OpenDota 职业比赛历史索引的纯逻辑。
 *
 * 线上主索引只给最近一页，这里把逐页回补的窗口拼起来。单独抽出来是为了钉住三件事：
 * 合并后不能丢旧行、当前页的新数据优先、滚动窗口之外的行要淘汰。
 */

export const HISTORY_DAYS = 90;
export const HISTORY_PAGE_LIMIT = 20;
export const HISTORY_PAGE_SIZE = 100;
/** v2 起按“最新页连续向前、接上旧索引或到窗口边界”验证；旧版 complete 标记不能直接继承。 */
export const HISTORY_VERSION = 2;
const DAY_SECONDS = 24 * 3600;

export interface HistoryMatch {
	match_id: number;
	start_time: number;
	radiant_team_id: number | null;
	dire_team_id: number | null;
	radiant_name: string | null;
	dire_name: string | null;
	leagueid: number | null;
	league_name?: string | null;
	radiant_score?: number | null;
	dire_score?: number | null;
	radiant_win?: boolean | null;
	duration?: number | null;
}

export interface HistoryMeta {
	version?: number;
	complete: boolean;
	since: number;
}

export function sortHistoryRows(rows: readonly HistoryMatch[]): HistoryMatch[] {
	return [...rows].sort((a, b) => b.start_time - a.start_time || b.match_id - a.match_id);
}

/** 合并旧历史与当前页，保留窗口内最近一轮结果，并明确告诉调用方是否需要写盘。 */
export function mergeHistoryRows(
	previous: readonly HistoryMatch[],
	current: readonly HistoryMatch[],
	since: number,
): { rows: HistoryMatch[]; changed: boolean } {
	const map = new Map<number, HistoryMatch>();
	for (const row of previous) if (row.start_time >= since) map.set(row.match_id, row);
	for (const row of current) if (row.start_time >= since) map.set(row.match_id, row);
	const rows = sortHistoryRows([...map.values()]);
	return { rows, changed: JSON.stringify(rows) !== JSON.stringify(previous) };
}

/**
 * 已有历史是否仍能覆盖滚动窗口。
 *
 * 不仅要求上一次回补已越过边界，还要求当前合并结果在窗口头尾都有落点：
 * 站点停更很久之后，旧缓存会整段过期，这时必须重新回补，不能沿用“已完成”的标记。
 */
/** 旧索引已经覆盖到当前 90 天窗口的起点。它能否接到最新页，还要从最新页逐页向前验证。 */
export function historyPriorCoversStart(rows: readonly HistoryMatch[], meta: HistoryMeta | null, since: number): boolean {
	if (meta?.version !== HISTORY_VERSION || !meta.complete || meta.since > since) return false;
	return rows.some((row) => row.start_time >= since && row.start_time <= since + 2 * DAY_SECONDS);
}

export function historyBackfillReady(rows: readonly HistoryMatch[], meta: HistoryMeta | null, since: number, now: number): boolean {
	if (!historyPriorCoversStart(rows, meta, since)) return false;
	const nearEnd = rows.some((row) => row.start_time >= now - 7 * DAY_SECONDS);
	return nearEnd;
}

/** 碰到窗口边界或拿到不满一页，说明再往前翻已经没有 90 天内的增量。 */
export function historyPageFinished(page: readonly HistoryMatch[], since: number): boolean {
	return page.length < HISTORY_PAGE_SIZE || page.some((row) => row.start_time < since);
}
