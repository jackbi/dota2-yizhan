import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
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
	const component = readFileSync(new URL('../src/components/player/MatchPlayback.astro', import.meta.url), 'utf8');
	const script = readFileSync(new URL('../src/scripts/matchPlayback.ts', import.meta.url), 'utf8');
	assert.match(component, /data-replay-player/, '双方名单应渲染可点击的选手条目');
	assert.match(component, /src=\{player\.img\}/, '双方名单与地图标记要使用英雄头像');
	assert.match(component, /id="replay-moments-list"/, '回放应有关键时刻列表');
	assert.match(script, /buildReplayMoments/, '关键时刻必须从真实播放数据生成');
	assert.match(script, /drawHeroToken/, '地图应绘制英雄头像标记');
	assert.match(script, /drawRoshanMarker/, '肉山位置应绘制独立标记');
	assert.match(script, /tokenAtEvent/, '点击地图英雄应可锁定高亮');
	ok('回放接线：英雄头像、关键时刻与画布交互');
}

console.log(`replayMoments 全部断言通过（${cases} 组）`);
