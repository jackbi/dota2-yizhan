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
/** 跨轮回补时暂存“从最新页连续向前”的片段；完成后再并入主索引并清掉。 */
export const HISTORY_SEGMENT_VERSION = 1;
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

export interface HistorySegment {
	version: number;
	rows: HistoryMatch[];
}

export type HistoryStopReason = 'page-limit' | 'fetch-failed' | 'invalid-page' | 'stalled' | 'no-head';

export interface HistoryStatus {
	complete: boolean;
	pagesFetched: number;
	resumeCursor: number | null;
	reason: HistoryStopReason | null;
}

export interface HistoryBackfillResult {
	rows: HistoryMatch[];
	segment: HistorySegment | null;
	status: HistoryStatus;
}

function isHistoryRow(value: unknown): value is HistoryMatch {
	if (typeof value !== 'object' || value === null) return false;
	const row = value as Partial<HistoryMatch>;
	return Number.isSafeInteger(row.match_id) && Number(row.match_id) > 0 &&
		typeof row.start_time === 'number' && Number.isFinite(row.start_time) && row.start_time > 0;
}

function validHistoryRows(rows: readonly unknown[]): HistoryMatch[] {
	return rows.filter(isHistoryRow);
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

/**
 * 逐页向前回补职业比赛历史，并把“未完成”当成可续传的中间状态。
 *
 * 旧实现每轮都从最新页重新翻 20 页；当 90 天窗口超过 2000 条时，下一轮仍只会走到
 * 同一处，永远够不到第 21 页。这里把已接上的连续片段交给调用方落盘：
 * - 新一轮只把与当前连续段有交集（或接上已核验旧索引）的数据并入；
 * - 有缺口的旧片段不拼进来，避免页面出现“最新的几页 + 更早几页”却漏掉中间一段；
 * - 完成时才并入已核验的旧索引，并由调用方写回主历史。
 *
 * 本函数不碰网络和文件，`loadPage(cursor)` 返回该游标之前的一页；返回 null 表示本轮停在这里。
 */
export async function backfillHistory(options: {
	since: number;
	head: readonly unknown[];
	previous: readonly unknown[];
	priorComplete: boolean;
	savedSegment?: HistorySegment | null;
	limit?: number;
	loadPage: (cursor: number) => Promise<readonly unknown[] | null>;
}): Promise<HistoryBackfillResult> {
	const { since, priorComplete, loadPage } = options;
	const limit = Math.max(0, options.limit ?? HISTORY_PAGE_LIMIT);
	const head = validHistoryRows(options.head).filter(row => row.start_time >= since);
	const previous = priorComplete ? validHistoryRows(options.previous).filter(row => row.start_time >= since) : [];
	const savedRows = options.savedSegment?.version === HISTORY_SEGMENT_VERSION && Array.isArray(options.savedSegment.rows)
		? validHistoryRows(options.savedSegment.rows).filter(row => row.start_time >= since)
		: [];
	const savedIds = new Set(savedRows.map(row => row.match_id));
	const knownPriorIds = new Set(previous.map(row => row.match_id));
	const chain = new Map<number, HistoryMatch>();
	for (const row of head) chain.set(row.match_id, row);

	let attachedSaved = false;
	let pagesFetched = 0;
	const attachSavedIfConnected = (): void => {
		if (attachedSaved || savedRows.length === 0) return;
		if (![...chain.keys()].some(id => savedIds.has(id))) return;
		for (const row of savedRows) if (!chain.has(row.match_id)) chain.set(row.match_id, row);
		attachedSaved = true;
	};
	const joinedPrior = (): boolean => priorComplete && [...chain.keys()].some(id => knownPriorIds.has(id));

	attachSavedIfConnected();
	if (chain.size === 0) {
		const previousRows = priorComplete ? sortHistoryRows(previous) : [];
		return {
			rows: previousRows,
			segment: savedRows.length ? { version: HISTORY_SEGMENT_VERSION, rows: sortHistoryRows(savedRows) } : null,
			status: { complete: false, pagesFetched: 0, resumeCursor: null, reason: 'no-head' },
		};
	}

	let complete = joinedPrior();
	let reason: HistoryStopReason | null = null;
	let cursor = Math.min(...chain.keys());
	while (!complete && pagesFetched < limit) {
		const raw = await loadPage(cursor);
		if (raw === null) {
			reason = 'fetch-failed';
			break;
		}
		if (!Array.isArray(raw)) {
			reason = 'invalid-page';
			break;
		}
		if (raw.some(row => !isHistoryRow(row))) {
			reason = 'invalid-page';
			break;
		}
		pagesFetched += 1;
		const page = raw as HistoryMatch[];
		for (const row of page) if (row.start_time >= since) chain.set(row.match_id, row);
		attachSavedIfConnected();
		if (joinedPrior() || historyPageFinished(page, since)) {
			complete = true;
			reason = null;
			break;
		}
		const next = page.length > 0 ? Math.min(...page.map(row => row.match_id)) : cursor;
		if (!Number.isFinite(next) || next >= cursor) {
			reason = 'stalled';
			break;
		}
		cursor = next;
	}
	if (!complete && reason === null) reason = 'page-limit';

	const continuousRows = sortHistoryRows([...chain.values()]);
	if (complete) {
		const rows = priorComplete
			? mergeHistoryRows(previous, continuousRows, since).rows
			: mergeHistoryRows([], continuousRows, since).rows;
		return {
			rows,
			segment: null,
			status: { complete: true, pagesFetched, resumeCursor: null, reason: null },
		};
	}
	return {
		rows: continuousRows,
		segment: continuousRows.length ? { version: HISTORY_SEGMENT_VERSION, rows: continuousRows } : null,
		status: {
			complete: false,
			pagesFetched,
			resumeCursor: chain.size > 0 ? cursor : null,
			reason,
		},
	};
}
