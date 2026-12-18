import assert from 'node:assert/strict';
import { buildReviewFromOpenDota, openDotaBuildingNpcId, type RawOpenDotaReview } from '../src/lib/opendotaReview.ts';
import { buildingLabel } from '../src/lib/dotaMap.ts';

/**
 * OpenDota 降级复盘的自检。
 *
 * STRATZ 429 时这份数据是读者唯一能看的版本。重点盯两件事：真有的字段要映射对；
 * STRATZ 独有的胜率模型、分路、眼位、轨迹不能编，缺就是 null / false。
 */

let cases = 0;
const ok = (label: string): void => {
	cases += 1;
	console.log(`  ✓ ${label}`);
};

assert.equal(openDotaBuildingNpcId('npc_dota_goodguys_tower1_top'), 16);
assert.equal(openDotaBuildingNpcId('npc_dota_badguys_tower2_mid'), 30);
assert.equal(openDotaBuildingNpcId('npc_dota_goodguys_melee_rax_top'), 38);
assert.equal(openDotaBuildingNpcId('npc_dota_badguys_range_rax_bot'), 49);
assert.equal(openDotaBuildingNpcId('npc_dota_badguys_fort'), 51);
assert.equal(buildingLabel(openDotaBuildingNpcId('npc_dota_badguys_tower3_bot') ?? 0), '夜魇下路三塔');
assert.equal(openDotaBuildingNpcId('npc_dota_mystery'), null, '认不出的建筑不编 npcId');
ok('建筑键：塔、兵营、王座映射，未知返回 null');

const raw: RawOpenDotaReview = {
	match_id: 9151211959,
	start_time: 1_797_562_841,
	duration: 1687,
	radiant_win: true,
	radiant_name: 'Mongolia',
	dire_name: 'Venezuela',
	first_blood_time: 0,
	radiant_gold_adv: [100, 500, 900],
	radiant_xp_adv: [50, 300],
	tower_status_radiant: 0b11111110111,
	tower_status_dire: 0b00000011111,
	barracks_status_radiant: 63,
	barracks_status_dire: 51,
	players: [
		{
			player_slot: 0,
			account_id: 196400041,
			hero_id: 105,
			personaname: 'remember to pullout',
			kills: 9, deaths: 3, assists: 35, net_worth: 9350, level: 19, gold_per_min: 391, xp_per_min: 780,
			last_hits: 48, denies: 4, hero_damage: 21333, tower_damage: 809, hero_healing: 0,
			item_0: 180, item_1: 229, item_2: 0, item_3: 40, item_4: 254, item_5: 36,
			backpack_0: 188, backpack_1: 0, backpack_2: 0, item_neutral: 1719,
		},
		{
			player_slot: 132,
			account_id: 123,
			hero_id: 7,
			name: 'Dire Player',
			kills: 2, deaths: 6, assists: 8, net_worth: 5200, level: 14, gold_per_min: 280, xp_per_min: 430,
			last_hits: 30, denies: 2, hero_damage: 12000, tower_damage: 0, hero_healing: 0,
			item_0: 0, item_1: 0, item_2: 0, item_3: 0, item_4: 0, item_5: 0,
			backpack_0: 0, backpack_1: 0, backpack_2: 0, item_neutral: 0,
		},
	],
	objectives: [
		{ type: 'building_kill', time: 762, key: 'npc_dota_badguys_tower1_mid', player_slot: 132 },
		{ type: 'building_kill', time: 900, key: 'npc_dota_mystery', player_slot: 0 },
		{ type: 'CHAT_MESSAGE_ROSHAN_KILL', time: 1000 },
		{ type: 'building_kill', time: 1688, key: 'npc_dota_badguys_fort' },
	],
};

{
	const review = buildReviewFromOpenDota(raw);
	assert.ok(review, '有效单局要能转换');
	assert.equal(review?.source, 'opendota', '来源必须如实标记为降级');
	assert.equal(review?.matchId, 9151211959);
	assert.equal(review?.startTime, 1_797_562_841, 'start_time 是秒，不是毫秒');
	assert.equal(review?.durationSeconds, 1687);
	assert.equal(review?.radiantWin, true);
	assert.equal(review?.radiantName, 'Mongolia');
	assert.equal(review?.direName, 'Venezuela');
	assert.equal(review?.firstBloodTime, null, 'OpenDota 的 0 是缺失，不能渲染成 0:00 一血');
	assert.equal(review?.players.length, 2);
	assert.equal(review?.players[0]?.isRadiant, true, '天辉必须排在前面，不按输入数组顺序');
	assert.equal(review?.players[0]?.networth, 9350, '同队按经济倒序');
	assert.equal(review?.players[0]?.accountId, 196400041);
	assert.equal(review?.players[0]?.name, 'remember to pullout');
	assert.equal(review?.players[0]?.items[0], 180);
	assert.equal(review?.players[0]?.neutral, 1719);
	assert.equal(review?.players[1]?.isRadiant, false, '槽位 132 属于夜魇');
	assert.equal(review?.players[1]?.accountId, 123);
	assert.deepEqual(review?.minutes, [
		{ minute: 0, networthLead: 100, experienceLead: 50, winRate: null },
		{ minute: 1, networthLead: 500, experienceLead: 300, winRate: null },
	], '两条曲线取短轴；没有胜率模型就留 null，不补 50%');
	assert.deepEqual(review?.lanes, { top: null, mid: null, bottom: null }, 'OpenDota 没有三路结果');
	assert.equal(review?.wards, null, '没有按 STRATZ 事件配对的眼位数据就不展示');
	assert.equal(review?.didRequestDownload, false, '不能触发需要 STRATZ 轨迹的按钮');
	assert.equal(review?.towersAlive.radiant, 10);
	assert.equal(review?.towersAlive.dire, 5);
	assert.equal(review?.barracksAlive.radiant, 6);
	assert.equal(review?.barracksAlive.dire, 4);
	assert.equal(review?.falls.length, 2, '未知建筑与非推塔事件都过滤');
	assert.equal(review?.falls[0]?.npcId, 27);
	assert.equal(review?.falls[0]?.label, '夜魇中路一塔');
	assert.equal(review?.falls[0]?.attackerHeroId, 7, '推塔者按 player_slot 对上英雄');
	assert.equal(review?.falls[1]?.attackerHeroId, null, '没有选手槽位就不猜补刀者');
	ok('OpenDota 投影：名单、曲线、建筑与缺失值都按真实口径');
}

assert.equal(buildReviewFromOpenDota({ match_id: 0 }), null, '没有有效比赛 id 返回 null');
assert.equal(buildReviewFromOpenDota({ match_id: 1, players: [] }), null, '没有有效英雄选手返回 null');
ok('无效响应不伪装成可复盘数据');

{
	const gapped = buildReviewFromOpenDota({
		...raw,
		radiant_gold_adv: [100, null, 900],
		radiant_xp_adv: [50, 300, 800],
	});
	assert.deepEqual(
		gapped?.minutes,
		[{ minute: 0, networthLead: 100, experienceLead: 50, winRate: null }],
		'曲线遇到 null 要在缺口前截断，不能把缺失分钟画成 0:0 持平',
	);
}
ok('缺失曲线分钟不伪造零差值');

console.log(`openDotaReview 全部断言通过（${cases} 组）`);
