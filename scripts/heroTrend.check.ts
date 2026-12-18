import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { trends } from '../src/lib/heroTrend.ts';

const rows = [
	{ id: 150, now: [[55487,25428],[228,74]], prior: [null,null], bans: null },
	{ id: 114, now: [[22931,12599],[200,100]], prior: [[100,50],[100,60]], bans: 350 },
];
const [bex, mk] = trends(rows, 0);
assert.equal(bex.win?.toFixed(1), '45.8');
assert.equal(bex.change, null);
assert.equal(bex.ban, null);
assert.equal(mk.ban, 100);
assert.equal(mk.win?.toFixed(1), '54.9');
assert.equal(Math.round(mk.pick! + bex.pick!), 100);
const pos = trends(rows,1);
assert.equal(pos[1].change, -10);
assert.equal(trends(rows,1,200)[1].change, null);
assert.equal(pos[1].ban, null);
assert.equal(trends(rows,2)[0].win, null);

const component = readFileSync(new URL('../src/components/HeroTrends.astro', import.meta.url), 'utf8');
const page = readFileSync(new URL('../src/pages/heroes.astro', import.meta.url), 'utf8');
assert.match(component, /interface Props \{ meta: HeroMeta; heroes\?: TrendHero\[\] \}/, '趋势组件要显式接收英雄数据');
assert.match(component, /window\.addEventListener\('hero-filter-change'/, '趋势表要监听英雄页发出的筛选事件');
assert.ok(!component.includes("#hero-grid a[data-name]"), '趋势表不能扫描英雄网格的 DOM');
assert.ok(!component.includes('.style.display'), '趋势表不能读取另一组件卡片的内联 display');
assert.ok(!component.includes('cloneNode'), '趋势表要用显式数据创建图片，不能克隆英雄网格节点');
assert.match(page, /<HeroTrends meta=\{meta\} heroes=\{trendHeroes\}/, '英雄页要把英雄 id/name/img/href 传给趋势组件');
assert.match(page, /new CustomEvent\('hero-filter-change', \{ detail: \{ visibleIds \} \}\)/, '英雄网格筛选要发出明确可见 id 集合');

console.log('英雄趋势测试通过');
