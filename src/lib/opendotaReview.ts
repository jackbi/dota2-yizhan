/**
 * STRATZ 限流时的复盘降级数据：用 OpenDota 的公开单局接口拼出同一份 `MatchReview`。
 *
 * 只填 OpenDota 真有的字段。它没有 STRATZ 的胜率模型、三路结果与逐秒轨迹，所以这些
 * 字段保持 null / false，不拿 50% 或“均势”去补；两个源都没有的东西宁可让页面少一块。
 */
import { buildingLabel, MAP_BUILDINGS, type MapSide } from './dotaMap.ts';
import { countMaskBits, positiveOrNull } from './matchReviewProjection.ts';
import type { MatchReview, ReviewFall, ReviewMinute, ReviewPlayer } from './matchReview.ts';

interface RawOpenDotaPlayer {
	player_slot?: number | null;
	account_id?: number | null;
	hero_id?: number | null;
	personaname?: string | null;
	name?: string | null;
	kills?: number | null;
	deaths?: number | null;
	assists?: number | null;
	net_worth?: number | null;
	level?: number | null;
	gold_per_min?: number | null;
	xp_per_min?: number | null;
	last_hits?: number | null;
	denies?: number | null;
	hero_damage?: number | null;
	tower_damage?: number | null;
	hero_healing?: number | null;
	item_0?: number | null;
	item_1?: number | null;
	item_2?: number | null;
	item_3?: number | null;
	item_4?: number | null;
	item_5?: number | null;
	backpack_0?: number | null;
	backpack_1?: number | null;
	backpack_2?: number | null;
	item_neutral?: number | null;
}

interface RawOpenDotaObjective {
	type?: string | null;
	time?: number | null;
	key?: string | null;
	player_slot?: number | null;
}

export interface RawOpenDotaReview {
	match_id?: number | null;
	start_time?: number | null;
	duration?: number | null;
	radiant_win?: boolean | null;
	radiant_name?: string | null;
	dire_name?: string | null;
	radiant_team?: { name?: string | null } | null;
	dire_team?: { name?: string | null } | null;
	first_blood_time?: number | null;
	radiant_gold_adv?: (number | null)[] | null;
	radiant_xp_adv?: (number | null)[] | null;
	tower_status_radiant?: number | null;
	tower_status_dire?: number | null;
	barracks_status_radiant?: number | null;
	barracks_status_dire?: number | null;
	players?: RawOpenDotaPlayer[] | null;
	objectives?: RawOpenDotaObjective[] | null;
}

const TOWER_KEYS: Record<string, number> = {
	goodguys_tower1_top: 16, goodguys_tower2_top: 19, goodguys_tower3_top: 22,
	goodguys_tower1_mid: 17, goodguys_tower2_mid: 20, goodguys_tower3_mid: 23,
	goodguys_tower1_bot: 18, goodguys_tower2_bot: 21, goodguys_tower3_bot: 24,
	goodguys_tower4_top: 25, goodguys_tower4_bot: 25,
	badguys_tower1_top: 26, badguys_tower2_top: 29, badguys_tower3_top: 32,
	badguys_tower1_mid: 27, badguys_tower2_mid: 30, badguys_tower3_mid: 33,
	badguys_tower1_bot: 28, badguys_tower2_bot: 31, badguys_tower3_bot: 34,
	badguys_tower4_top: 35, badguys_tower4_bot: 35,
};

/**
 * OpenDota 的 `objectives[].key`（如 `npc_dota_badguys_tower2_mid`）→ 与 STRATZ
 * 对齐的 npcId。只认表里确有的建筑，认不出返回 null，不编编号。
 */
export function openDotaBuildingNpcId(key: string | null | undefined): number | null {
	const normalized = (key ?? '').trim().replace(/^npc_dota_/, '');
	if (!normalized) return null;
	if (TOWER_KEYS[normalized]) return TOWER_KEYS[normalized] ?? null;
	if (normalized === 'goodguys_fort') return 50;
	if (normalized === 'badguys_fort') return 51;

	const barracks = normalized.match(/^(goodguys|badguys)_(melee|range)_rax_(top|mid|bot)$/);
	if (!barracks) return null;
	const side = barracks[1] === 'goodguys' ? 'radiant' : 'dire';
	const lane = barracks[3] as 'top' | 'mid' | 'bot';
	const candidates = MAP_BUILDINGS.filter((building) => building.kind === 'barracks' && building.side === (side === 'radiant' ? 0 : 1) && building.lane === (lane === 'bot' ? 'bottom' : lane));
	const index = barracks[2] === 'melee' ? 0 : 1;
	return candidates[index]?.npcId ?? null;
}

function finiteNumber(value: number | null | undefined): number {
	return typeof value === 'number' && Number.isFinite(value) ? value : 0;
}

function finiteCurveNumber(value: number | null | undefined): number | null {
	return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

/** 把 OpenDota 原始响应投影成站内复盘结构；认不出有效对局时返回 null。 */
export function buildReviewFromOpenDota(raw: RawOpenDotaReview): MatchReview | null {
	const matchId = Number(raw.match_id);
	if (!Number.isSafeInteger(matchId) || matchId <= 0) return null;

	const players: ReviewPlayer[] = (raw.players ?? [])
		.filter((player) => typeof player.hero_id === 'number' && player.hero_id > 0)
		.map((player) => {
			const slot = typeof player.player_slot === 'number' ? player.player_slot : null;
			return {
				accountId: positiveOrNull(player.account_id),
				name: player.personaname?.trim() || player.name?.trim() || '匿名选手',
				heroId: player.hero_id as number,
				isRadiant: slot === null ? false : slot < 128,
				slot,
				kills: finiteNumber(player.kills),
				deaths: finiteNumber(player.deaths),
				assists: finiteNumber(player.assists),
				networth: finiteNumber(player.net_worth),
				level: finiteNumber(player.level),
				gpm: finiteNumber(player.gold_per_min),
				xpm: finiteNumber(player.xp_per_min),
				lastHits: finiteNumber(player.last_hits),
				denies: finiteNumber(player.denies),
				heroDamage: finiteNumber(player.hero_damage),
				towerDamage: finiteNumber(player.tower_damage),
				heroHealing: finiteNumber(player.hero_healing),
				position: null,
				lane: null,
				purchases: [],
				imp: null,
				items: [player.item_0, player.item_1, player.item_2, player.item_3, player.item_4, player.item_5].map(positiveOrNull),
				backpack: [player.backpack_0, player.backpack_1, player.backpack_2].map(positiveOrNull),
				neutral: positiveOrNull(player.item_neutral),
			};
		})
		.sort((a, b) => Number(b.isRadiant) - Number(a.isRadiant) || b.networth - a.networth);
	if (players.length === 0) return null;

	const bySlot = new Map(players.filter((player): player is ReviewPlayer & { slot: number } => player.slot !== null).map((player) => [player.slot, player]));
	const falls: ReviewFall[] = [];
	for (const objective of raw.objectives ?? []) {
		if (objective.type !== 'building_kill') continue;
		const time = Number(objective.time);
		const npcId = openDotaBuildingNpcId(objective.key);
		const label = npcId === null ? null : buildingLabel(npcId);
		if (!Number.isFinite(time) || time < 0 || npcId === null || !label) continue;
		const building = MAP_BUILDINGS.find((entry) => entry.npcId === npcId);
		const attacker = typeof objective.player_slot === 'number' ? bySlot.get(objective.player_slot)?.heroId ?? null : null;
		falls.push({
			time,
			npcId,
			label,
			side: (building?.side ?? (npcId >= 26 && npcId <= 35 ? 1 : 0)) as MapSide,
			attackerHeroId: attacker,
		});
	}
	falls.sort((a, b) => a.time - b.time);

	const gold = raw.radiant_gold_adv ?? [];
	const experience = raw.radiant_xp_adv ?? [];
	const minuteCount = Math.min(gold.length, experience.length);
	const minutes: ReviewMinute[] = [];
	for (let minute = 0; minute < minuteCount; minute += 1) {
		const networthLead = finiteCurveNumber(gold[minute]);
		const experienceLead = finiteCurveNumber(experience[minute]);
		// 缺一分钟就截断曲线，不能把 null 当作双方持平的 0。
		if (networthLead === null || experienceLead === null) break;
		minutes.push({
			minute,
			networthLead,
			experienceLead,
			winRate: null,
		});
	}

	return {
		matchId,
		startTime: finiteNumber(raw.start_time),
		durationSeconds: finiteNumber(raw.duration),
		radiantWin: typeof raw.radiant_win === 'boolean' ? raw.radiant_win : null,
		radiantName: raw.radiant_name?.trim() || raw.radiant_team?.name?.trim() || null,
		direName: raw.dire_name?.trim() || raw.dire_team?.name?.trim() || null,
		firstBloodTime: typeof raw.first_blood_time === 'number' && raw.first_blood_time > 0 ? raw.first_blood_time : null,
		lanes: { top: null, mid: null, bottom: null },
		towersAlive: { radiant: countMaskBits(raw.tower_status_radiant), dire: countMaskBits(raw.tower_status_dire) },
		barracksAlive: { radiant: countMaskBits(raw.barracks_status_radiant), dire: countMaskBits(raw.barracks_status_dire) },
		minutes,
		falls,
		players,
		wards: null,
		didRequestDownload: false,
		source: 'opendota',
	};
}

/** 运行时抓 OpenDota 单局。404/空响应返回 null，限流与网络故障抛错给上层决定是否再退缓存。 */
export async function fetchOpenDotaReview(matchId: number): Promise<MatchReview | null> {
	const res = await fetch(`https://api.opendota.com/api/matches/${matchId}`, {
		headers: { Accept: 'application/json', 'User-Agent': 'dota2-yizhan' },
		signal: AbortSignal.timeout(12_000),
	});
	if (res.status === 404) return null;
	if (!res.ok) throw new Error(`OpenDota HTTP ${res.status}`);
	const raw = (await res.json()) as RawOpenDotaReview;
	if (Number(raw.match_id) !== matchId) return null;
	return buildReviewFromOpenDota(raw);
}
