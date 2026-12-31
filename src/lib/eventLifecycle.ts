/**
 * 限时活动攻略的生命周期。
 *
 * 活动攻略与常驻资料最大的区别是它会过期：过期后继续摆在首页、留在 sitemap 里，读者点进来
 * 看到的可能是已经被热修掉的强度结论。这里把“什么时候可见”变成纯函数，页面生成、首页入口
 * 与自检共用同一套判断；到点后下一轮构建不再生成页面，入口同时消失。
 */

export interface TimedEventGuide {
	slug: string;
	title: string;
	shortTitle: string;
	/** 首页活动卡片上的一句摘要，只写已核对过的内容范围，不写未验证的结论。 */
	homeSummary?: string;
	/** 官方活动开始时间（ISO，带时区）。 */
	startsAt: string;
	/** 官方公布的结束时间；尚未公布时留 null，不能把本站复核日写成官方结束日。 */
	officialEndsAt: string | null;
	/** 本站最迟复核时间：到期仍未人工续期就自动下线，避免陈旧攻略长期挂着。 */
	reviewBy: string;
}

export type EventPhase = 'upcoming' | 'active' | 'ended';

/** 活动页地址只从 slug 派生，登记表里不再维护第二份容易写错的路径。 */
export function eventHref(event: Pick<TimedEventGuide, 'slug'>): string {
	const href = `/events/${event.slug}/`;
	return href;
}

function validTimestamp(value: string | null | undefined): number | null {
	if (!value) return null;
	const time = Date.parse(value);
	return Number.isFinite(time) ? time : null;
}

/** 实际下线时间取「官方结束」与「本站复核截止」里更早的一个；配置坏掉时返回 null（失败关闭）。 */
export function eventCutoff(event: TimedEventGuide): number | null {
	const review = validTimestamp(event.reviewBy);
	if (review === null) return null;
	if (event.officialEndsAt === null) return review;
	const official = validTimestamp(event.officialEndsAt);
	if (official === null) return null;
	return Math.min(official, review);
}

export function eventPhase(event: TimedEventGuide, now = Date.now()): EventPhase {
	const start = validTimestamp(event.startsAt);
	const cutoff = eventCutoff(event);
	if (start === null || cutoff === null || cutoff <= start) return 'ended';
	if (now < start) return 'upcoming';
	if (now >= cutoff) return 'ended';
	return 'active';
}

export function activeEvents(events: readonly TimedEventGuide[], now = Date.now()): TimedEventGuide[] {
	return events.filter((event) => eventPhase(event, now) === 'active');
}
