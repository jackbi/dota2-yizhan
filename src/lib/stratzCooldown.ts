/**
 * STRATZ 限流后的进程内冷却。
 *
 * 不碰 `node:*`，Workers 运行时可直接用。服务端只拿到 429 时，上游通常不会说额度
 * 什么时候恢复；中转还可能把 `Retry-After` 吃掉。这里按“能确认就先听上游，否则
 * 保守等一分钟”处理，宁可这一分钟直接走缓存或降级，也不继续拿请求撞额度。
 */

export const DEFAULT_STRATZ_COOLDOWN_MS = 60_000;
export const MAX_STRATZ_COOLDOWN_MS = 5 * 60_000;

/**
 * 解析 `Retry-After`。支持秒数与 HTTP 日期两种标准形态，结果限制在 1 秒到 5 分钟；
 * 缺失或无法解析时按一分钟。负数、过去日期都按最小值，不把冷却时间变成一个无界等待。
 */
export function retryAfterMs(value: string | null | undefined, now = Date.now()): number {
	const text = (value ?? '').trim();
	if (!text) return DEFAULT_STRATZ_COOLDOWN_MS;

	let ms: number;
	if (/^\d+$/.test(text)) {
		ms = Number(text) * 1000;
	} else {
		const at = Date.parse(text);
		ms = Number.isFinite(at) ? at - now : DEFAULT_STRATZ_COOLDOWN_MS;
	}
	if (!Number.isFinite(ms)) return DEFAULT_STRATZ_COOLDOWN_MS;
	return Math.min(MAX_STRATZ_COOLDOWN_MS, Math.max(1000, Math.ceil(ms)));
}

export interface Cooldown {
	/** 还剩多少毫秒；没有冷却时为 0。 */
	remaining(now?: number): number;
	/** 从现在起冷却指定时长；已有更长的冷却时只延长、不缩短。 */
	open(ms: number, now?: number): void;
}

export function createCooldown(): Cooldown {
	let until = 0;
	return {
		remaining(now = Date.now()): number {
			return Math.max(0, until - now);
		},
		open(ms: number, now = Date.now()): void {
			const bounded = Math.min(MAX_STRATZ_COOLDOWN_MS, Math.max(1000, Math.ceil(ms)));
			until = Math.max(until, now + bounded);
		},
	};
}
