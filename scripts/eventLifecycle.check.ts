import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { EVENTS } from '../src/data/events.ts';
import { activeEvents, eventCutoff, eventHref, eventPhase, type TimedEventGuide } from '../src/lib/eventLifecycle.ts';

/**
 * 限时活动攻略的生命周期自检。
 *
 * 活动攻略过期不撤，比没有攻略更糟：旧强度榜会被继续当成当前结论。这里钉住
 * 上线前不可见、活动期可见、到点（官方结束或编辑复核截止，取更早）自动下线，
 * 以及页面与首页真的共用这套判断。
 */

let cases = 0;
const ok = (label: string): void => {
	cases += 1;
	console.log(`  ✓ ${label}`);
};

const sample: TimedEventGuide = {
	slug: 'sample',
	title: '示例活动',
	shortTitle: '示例',
	startsAt: '2026-12-03T00:00:00+08:00',
	officialEndsAt: null,
	reviewBy: '2027-01-18T00:00:00+08:00',
};
const at = (iso: string): number => Date.parse(iso);

assert.equal(eventHref(sample), '/events/sample/', '活动地址应由 slug 统一派生');
assert.equal(eventPhase(sample, at('2026-12-02T23:59:59+08:00')), 'upcoming', '上线前不能出现');
assert.equal(eventPhase(sample, at('2026-12-03T00:00:00+08:00')), 'active', '到开始时间即生效');
assert.equal(eventPhase(sample, at('2026-12-18T12:00:00+08:00')), 'active', '活动期间可见');
assert.equal(eventPhase(sample, at('2027-01-18T00:00:00+08:00')), 'ended', '到复核截止时间即下线');
assert.equal(eventCutoff(sample), at('2027-01-18T00:00:00+08:00'));
ok('正常生命周期：上线前、进行中、到期结束');

{
	const official: TimedEventGuide = { ...sample, officialEndsAt: '2026-12-31T12:00:00+08:00' };
	assert.equal(eventCutoff(official), at('2026-12-31T12:00:00+08:00'), '官方结束早于复核截止时以官方为准');
	assert.equal(eventPhase(official, at('2027-01-01T00:00:00+08:00')), 'ended');
	const late: TimedEventGuide = { ...sample, officialEndsAt: '2027-03-01T00:00:00+08:00' };
	assert.equal(eventCutoff(late), at('2027-01-18T00:00:00+08:00'), '官方结束晚于复核截止时仍按本站截止下线');
}
ok('下线时间取官方结束与编辑复核截止中更早的一个');

{
	assert.equal(eventPhase({ ...sample, startsAt: 'bad' }, at('2026-12-18T00:00:00+08:00')), 'ended', '坏开始时间失败关闭');
	assert.equal(eventPhase({ ...sample, reviewBy: 'bad' }, at('2026-12-18T00:00:00+08:00')), 'ended', '没有有效下线时间失败关闭');
	assert.equal(
		eventPhase({ ...sample, officialEndsAt: 'bad' }, at('2026-12-18T00:00:00+08:00')),
		'ended',
		'填了官方结束时间但格式坏掉也必须失败关闭，不能退回复核截止日继续展示',
	);
	assert.equal(eventPhase({ ...sample, officialEndsAt: '2026-12-01T00:00:00+08:00' }, at('2026-12-18T00:00:00+08:00')), 'ended', '结束早于开始视为无效配置');
}
ok('异常配置失败关闭，不让过期页面无限期挂着');

{
	const now = at('2026-12-18T12:00:00+08:00');
	assert.deepEqual(activeEvents([sample, { ...sample, slug: 'ended', reviewBy: '2026-12-10T00:00:00+08:00' }], now).map((item) => item.slug), ['sample']);
	assert.equal(EVENTS[0]?.slug, 'mili');
	assert.equal(eventPhase(EVENTS[0] as TimedEventGuide, now), 'active', '本次发布的迷乱奇境攻略在核对日可见');
	assert.equal(EVENTS[1]?.slug, 'cdec');
	assert.equal(eventPhase(EVENTS[1] as TimedEventGuide, at('2026-12-31T15:00:00+08:00')), 'active', '碰碰车 S1 专题在赛期内可见');
	assert.equal(eventPhase(EVENTS[1] as TimedEventGuide, at('2027-01-07T00:00:00+08:00')), 'ended', '碰碰车 S1 到 1 月 6 日 24:00 自动下线');
}
ok('登记表与批量筛选');

{
	const route = readFileSync(new URL('../src/pages/events/[slug].astro', import.meta.url), 'utf8');
	const home = readFileSync(new URL('../src/pages/index.astro', import.meta.url), 'utf8');
	const data = readFileSync(new URL('../src/data/events.ts', import.meta.url), 'utf8');
	const guide = readFileSync(new URL('../src/components/events/MiliGuide.astro', import.meta.url), 'utf8');
	assert.match(route, /getStaticPaths\(\)[\s\S]{0,140}activeEvents\(EVENTS\)/, '攻略路由只能生成当前有效的活动页');
	assert.match(
		route,
		/import \{ EVENTS, EVENT_GUIDE_SLUGS \} from '\.\.\/\.\.\/data\/events'/,
		'getStaticPaths 的隔离作用域要从模块导入正文白名单，不能在 frontmatter 里定义局部常量',
	);
	assert.match(
		home,
		/const activeEventGuides = activeEvents\(EVENTS\)\.filter\(\(event\) => EVENT_GUIDE_SLUGS\.has\(event\.slug\)\)/,
		'首页入口同时受生命周期与正文白名单约束',
	);
	assert.match(home, /activeEventGuides\.map\(\(event\) => \([\s\S]{0,400}href=\{eventHref\(event\)\}/, '首页要有可自动消失的限时攻略入口');
	assert.match(home, /<section class="event-band" aria-label="限时活动">/, '限时活动要在首页顶部独立成条，不缩在工具区小字里');
	assert.match(home, /event\.homeSummary/, '活动卡片要展示已核对的摘要');
	assert.doesNotMatch(route, /Astro\.redirect\('\/'\)/, '白名单里缺少正文映射时不能静默生成一个回首页的空壳');
	assert.match(route, /const EVENT_GUIDE_COMPONENTS = \{[\s\S]{0,80}mili: MiliGuide/, '活动 slug 要有显式正文映射');
	assert.match(route, /const EVENT_GUIDE_COMPONENTS = \{[\s\S]{0,120}cdec: CdecGuide/, '碰碰车 S1 要有独立正文映射');
	assert.match(route, /if \(!Guide\) throw new Error/, '白名单有活动但正文映射缺失时必须在构建期失败');
	assert.match(route, /<Guide event=\{event\} \/>/, '正文组件必须收到登记表里的活动对象');
	assert.match(guide, /event: TimedEventGuide/, '攻略正文要从登记表接收当前活动');
	assert.match(guide, /event\.officialEndsAt/, '官方结束日期不能写死在正文里');
	assert.match(guide, /event\.reviewBy/, '复核截止时间不能写死在正文里');
	assert.doesNotMatch(guide, /2027 年 1 月 18 日/, '正文不能维护第二份复核日期');
	assert.match(data, /export const EVENT_GUIDE_SLUGS[^=]*= new Set\(\['mili', 'cdec'\]\)/, '正文白名单要和当前攻略组件对应');
	assert.match(data, /officialEndsAt: null/, '官方尚未公布的结束日期不能编造');
	assert.match(data, /reviewBy: '2027-01-18T00:00:00\+08:00'/, '必须设置编辑复核截止时间');
	assert.match(data, /officialEndsAt: '2027-01-07T00:00:00\+08:00'/, '碰碰车 S1 要按官网 1 月 6 日 24:00 自动下线');
	assert.ok(!/官方.{0,6}2027.{0,8}结束|活动.{0,8}2027.{0,8}结束/.test(data), '复核截止不是官方结束日期');
	ok('接线：路由与首页共用生命周期，截止日期与官方结束分开');
}

console.log(`eventLifecycle 全部断言通过（${cases} 组）`);
