import path from 'node:path';
import { writeCacheFile } from './buildCache.ts';

/**
 * 数据源健康记录。
 *
 * 抓取层是"拿不到就不展示"的静默降级，于是"源站挂了"和"这个板块本来就没有内容"
 * 在页面上长得一模一样——这次 STRATZ 被 Cloudflare 拦掉，表现就是英雄数据整块消失，
 * 只能翻代码加日志才查得出来。
 *
 * 所以每个源跑完自己那一轮抓取后，把结果写到 `.cache/health/<id>.json`；
 * 构建结束时由 `astro.config.mjs` 里的集成读出来汇总打印。走文件而不是内存，
 * 是因为渲染可能发生在别的进程/线程里，文件是唯一稳妥的交接方式。
 */

export type SourceState = 'fresh' | 'cache' | 'stale' | 'empty';

export type HealthMetric = string | number | boolean | null;

export interface SourceHealth {
	id: string;
	label: string;
	state: SourceState;
	/** 一句话说明本轮的实际情况，例如 "23 篇，联网抓取 18 次"。 */
	detail: string;
	at: string;
	/** 需要人工关注但不能中断构建的异常；构建汇总会作为警告输出。 */
	warning?: string;
	/** 稳定的数量指标，供构建日志和缓存里的健康文件直接核对。 */
	metrics?: Record<string, HealthMetric>;
}

const DIR = path.join(process.cwd(), '.cache', 'health');

const STATE_LABEL: Record<SourceState, string> = {
	fresh: '联网抓取',
	cache: '使用缓存',
	stale: '使用过期缓存',
	empty: '没有数据',
};

/** 构建汇总里显示的中文状态，供集成打印时复用。 */
export function stateLabel(state: SourceState): string {
	return STATE_LABEL[state];
}

/**
 * 一个源的状态：**按它的主数据本轮是抓的还是吃缓存的**判定。
 *
 * `fresh` 的依据是"这一源的数据这轮从上游取到了"，不是"这一轮发过请求"。一个源常常有两级数据
 * （列表是主，详情/正文是次），两级缓存的 TTL 各管各的：列表吃缓存的那一轮，详情照样可能联网补抓。
 * 按模块级的抓取次数判，就会把"使用缓存"写成"联网抓取"——上游挂着、旧缓存顶上来的那一轮，
 * 恰好就是这份旧数据最像新数据的时候。
 *
 * 优先级和 `liveApi.sourceSummary` 一致：**一条数据都没有就是"没拿到"**，哪怕这一轮确实发过请求
 * （页面取回来了、却一条都没解析出来，那是页面结构变了，不是新数据）。
 */
export function sourceState(primaryFetched: boolean, itemCount: number): SourceState {
	if (itemCount === 0) return 'empty';
	return primaryFetched ? 'fresh' : 'cache';
}

/**
 * 赛事日历的来源状态。
 *
 * 种子数据只是页面兜底，不是“缓存命中”。主赛程为空时即使页面上仍有种子赛事，
 * 健康记录也必须写 `empty`，否则监控会把上游全挂误判成正常吃缓存。
 */
export function calendarSourceState(
	calendarState: 'fresh' | 'cache' | 'stale' | 'empty' | undefined,
	eventCount: number,
	seedFallback: boolean,
): SourceState {
	if (calendarState === 'empty' || seedFallback || eventCount === 0) return 'empty';
	if (calendarState === 'stale') return 'stale';
	if (calendarState === 'fresh') return 'fresh';
	return 'cache';
}

/** 记录一个数据源本轮的结果。写失败不影响构建。 */
export async function reportSource(
	id: string,
	label: string,
	state: SourceState,
	detail: string,
	extra: { warning?: string; metrics?: Record<string, HealthMetric> } = {},
): Promise<void> {
	try {
		const record: SourceHealth = { id, label, state, detail, at: new Date().toISOString() };
		if (extra.warning) record.warning = extra.warning;
		if (extra.metrics) record.metrics = extra.metrics;
		await writeCacheFile(path.join(DIR, `${id}.json`), JSON.stringify(record));
	} catch {
		// 健康记录只是辅助信息，写不进去就算了。
	}
}
