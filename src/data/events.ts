import type { TimedEventGuide } from '../lib/eventLifecycle';

/**
 * 已经有正文组件的活动 slug。路由和首页入口都按它过滤：登记了活动却漏写正文时，
 * 首页不会生成死链；Astro 的 `getStaticPaths()` 在隔离作用域执行，也必须从模块导入。
 */
export const EVENT_GUIDE_SLUGS: ReadonlySet<string> = new Set(['mili']);

/**
 * 限时活动攻略登记表。
 *
 * 新增活动：在 `EVENTS` 里追加一项并建立对应页面，导航不扩容，首页会按日期自动出现入口。
 * 下线活动：到 `reviewBy` 自动停止生成页面并撤掉首页入口；官方公布结束时间就填
 * `officialEndsAt`，会以更早的时间为准。延期时重新核对游戏内公告与热修，再更新 `reviewBy`。
 */
export const EVENTS: readonly TimedEventGuide[] = [
	{
		slug: 'mili',
		title: '迷乱奇境攻略',
		shortTitle: '迷乱奇境',
		startsAt: '2026-12-03T00:00:00+08:00',
		// 官方公告截至 2026-12-18 只写限时活动，没有给出结束日期；不要自行编造。
		officialEndsAt: null,
		// 本站编辑复核截止，不是官方活动结束日期。到期未续期就自动下线，避免旧构筑误导。
		reviewBy: '2027-01-18T00:00:00+08:00',
	},
];
