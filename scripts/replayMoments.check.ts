import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { nearestRoshanPit } from '../src/lib/dotaMap.ts';
import { buildReplayMoments } from '../src/lib/replayMoments.ts';

/**
 * 回放时间轴的纯数据自检。
 *
 * 最容易写错的是把肉山「位置采样」说成击杀；这里钉住文案边界、建筑中文名、
 * 重复采样合并与按时间排序。
 */

let cases = 0;
const ok = (label: string): void => {
	cases += 1;
	console.log(`  ✓ ${label}`);
};

{
	const moments = buildReplayMoments({
		falls: [
			{ t: 900, npcId: 17, side: 0 },
			{ t: 900, npcId: 17, side: 0 },
			{ t: 1200, npcId: 999, side: 1 },
		],
		roshan: [],
	});
	assert.equal(moments.length, 2, '同一建筑同秒重复事件只保留一条');
	assert.equal(moments[0]?.label, '天辉中路一塔倒塌');
	assert.equal(moments[0]?.detail, '天辉建筑');
	assert.equal(moments[1]?.label, '建筑 #999倒塌', '认不出的建筑不能编造名称');
	assert.equal(moments[1]?.side, 1);
}
ok('建筑倒塌：中文名、未知编号与重复事件去重');

{
	const moments = buildReplayMoments({
		falls: [],
		// 近端坑 (102,146)，远端坑 (150,106)
		roshan: [
			850, 102, 146,
			900, 103, 145,
			1500, 150, 106,
			1515, 150, 106,
			1900, 102, 146,
			Number.NaN, 0, 0,
		],
	});
	const roshan = moments.filter((moment) => moment.kind === 'roshan');
	assert.equal(roshan.length, 3, '位置切换应记录，连续同坑采样应合并，坏点跳过');
	assert.deepEqual(
		roshan.map((moment) => moment.label),
		['肉山出现在近端坑', '肉山出现在远端坑', '肉山出现在近端坑'],
	);
	assert.ok(roshan.every((moment) => moment.detail.includes('不代表击杀')), '肉山只能写位置采样，不能写成击杀');
	assert.ok(!moments.some((moment) => moment.label.includes('击杀')), '时间轴不能编造肉山击杀');
}
ok('肉山采样：连续同坑合并、换坑记录、绝不写成击杀');

{
	const moments = buildReplayMoments({
		falls: [
			{ t: 2000, npcId: 16, side: 0 },
			{ t: 400, npcId: 26, side: 1 },
		],
		roshan: [1000, 102, 146],
	});
	assert.deepEqual(
		moments.map((moment) => moment.time),
		[400, 1000, 2000],
		'时间轴必须按时间正序',
	);
}
ok('混合事件按时间正序输出');

{
	const near = nearestRoshanPit(102, 146);
	const far = nearestRoshanPit(150, 106);
	assert.deepEqual(near, { pit: 0, side: 0, distance: 0 });
	assert.deepEqual(far, { pit: 1, side: 1, distance: 0 });
	assert.equal(nearestRoshanPit(135, 146).distance, 33);
	assert.equal(nearestRoshanPit(Number.NaN, 146).distance, Number.POSITIVE_INFINITY);

	const moments = buildReplayMoments({
		falls: [],
		roshan: [600, 135, 146, 700, 102, 146],
	});
	assert.equal(moments.filter((moment) => moment.kind === 'roshan').length, 1, '距两个坑都超过 32 格的离群点不能进时间轴');
}
ok('共享肉山坑几何：最近坑、阵营、距离与 32 格离群阈值');

{
	const component = readFileSync(new URL('../src/components/player/MatchPlayback.astro', import.meta.url), 'utf8');
	const controller = readFileSync(new URL('../src/scripts/matchPlayback.ts', import.meta.url), 'utf8');
	const renderer = readFileSync(new URL('../src/scripts/replayRenderer.ts', import.meta.url), 'utf8');
	assert.match(component, /data-replay-player/, '双方名单应渲染可点击的选手条目');
	assert.equal((component.match(/data-replay-player/g) ?? []).length, 1, '天辉与夜魇名单应共用一份模板循环');
	assert.match(component, /rosterSections\.map/, '名单应由统一的双方配置循环渲染');
	assert.match(component, /src=\{player\.img\}/, '双方名单与地图标记要使用英雄头像');
	assert.match(component, /id="replay-moments-list"/, '回放应有关键时刻列表');
	assert.match(controller, /from '\.\/replayRenderer'/, '控制器应引用独立渲染器');
	assert.match(controller, /buildReplayMoments/, '关键时刻必须从真实播放数据生成');
	assert.match(controller, /tokenAtEvent/, '点击地图英雄应可命中并锁定高亮');
	assert.match(controller, /renderReplayFrame/, '控制器每帧应委托渲染器重绘');
	assert.doesNotMatch(controller, /function drawHeroToken|function drawRoshanMarker/, 'Canvas 绘制函数应留在渲染器');
	assert.match(renderer, /createReplayField/, '渲染器应缓存静态底图');
	assert.match(renderer, /function renderStaticLayer/, '渲染器应绘制建筑层');
	assert.match(renderer, /export function drawHeroToken/, '渲染器应绘制英雄头像标记');
	assert.match(renderer, /export function drawRoshanMarker/, '渲染器应绘制独立肉山标记');
	assert.match(renderer, /function drawWard/, '渲染器应绘制眼位');
	assert.match(renderer, /function drawTrail/, '渲染器应绘制英雄尾迹');
	ok('回放接线：名单单循环、控制器与独立 Canvas 渲染器');
}

{
	const component = readFileSync(new URL('../src/components/player/MatchPlayback.astro', import.meta.url), 'utf8');
	const controller = readFileSync(new URL('../src/scripts/matchPlayback.ts', import.meta.url), 'utf8');
	const renderer = readFileSync(new URL('../src/scripts/replayRenderer.ts', import.meta.url), 'utf8');
	const map = readFileSync(new URL('../src/lib/dotaMap.ts', import.meta.url), 'utf8');
	const globalCss = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');
	for (const [name, source] of [
		['组件', component],
		['控制器', controller],
		['地图几何', map],
	] as const) {
		assert.doesNotMatch(source, /#[0-9a-f]{3,8}\b|rgba?\(/i, `${name}不能重复硬编码主题色`);
	}
	for (const token of [
		'--color-radiant',
		'--color-dire',
		'--color-ward-sentry',
		'--color-map-void',
		'--color-gold',
	]) {
		assert.ok(globalCss.includes(token), `global.css 应集中声明 ${token}`);
	}
	assert.match(controller, /readReplayPalette/, '回放启动时应读取全局主题 token');
	assert.match(renderer, /palette: ReplayPalette/, '渲染器必须消费主题调色板而非自带语义色');
	for (const legacy of ['#4ade80', '#f87171', '#38bdf8', '#ecc080', '#f1f3f5']) {
		assert.ok(!renderer.includes(legacy), `渲染器仍硬编码了旧语义色 ${legacy}`);
	}
	assert.doesNotMatch(component, /border-dota-light|bg-dota-light/, 'dota-light 只能用于文字，不能拿来做 spinner 或背景');
	assert.match(component, /border-gold\/30 border-t-gold/, '载入 spinner 应使用专用状态色');
	assert.doesNotMatch(controller, /addEventListener\('focus'/, '键盘 focus 不应写入 pointer hover 状态');
	assert.match(controller, /event\.pointerType !== 'touch'/, '悬停只应由非触屏指针触发');
	ok('颜色与交互约束：语义 token 集中、spinner 合法、键盘 focus 不再冒充 hover');
}

console.log(`replayMoments 全部断言通过（${cases} 组）`);
