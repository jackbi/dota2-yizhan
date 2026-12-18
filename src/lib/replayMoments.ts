import { buildingLabel, nearestRoshanPit, type MapSide } from './dotaMap.ts';
import type { MatchPlayback } from './matchReview.ts';

export type ReplayMomentKind = 'fall' | 'roshan';

export interface ReplayMoment {
	id: string;
	time: number;
	kind: ReplayMomentKind;
	label: string;
	detail: string;
	side: MapSide | null;
}

/**
 * 真实位置采样都落在两个坑位附近；超过 32 格视为英雄/野怪等误入字段的离群点，
 * 既不能猜成某个坑，也不该拿来做时间轴。
 */
const ROSHAN_PIT_SAMPLE_RADIUS = 32;

/**
 * 把回放里能明确读出来的节点排成时间轴：建筑倒塌 + 肉山位置采样。
 *
 * 肉山数据只有位置采样，没有击杀事件，因此文案只能写「出现在某坑」，不能写成「击杀肉山」。
 * 同一个坑连续采样合并成一条，位置切换或间隔超过 4 分钟才另起一条，避免时间轴刷出几十行。
 */
export function buildReplayMoments(playback: Pick<MatchPlayback, 'falls' | 'roshan'>): ReplayMoment[] {
	const moments: ReplayMoment[] = [];
	const seenFalls = new Set<string>();

	for (const fall of playback.falls ?? []) {
		if (!Number.isFinite(fall.t) || fall.t < 0) continue;
		const key = `${Math.round(fall.t)}:${fall.npcId}`;
		if (seenFalls.has(key)) continue;
		seenFalls.add(key);
		const label = buildingLabel(fall.npcId) ?? `建筑 #${fall.npcId}`;
		moments.push({
			id: `fall-${Math.round(fall.t)}-${fall.npcId}`,
			time: fall.t,
			kind: 'fall',
			label: `${label}倒塌`,
			detail: fall.side === 0 ? '天辉建筑' : '夜魇建筑',
			side: fall.side,
		});
	}

	let lastPit = -1;
	let lastSampleAt: number | null = null;
	const samples = playback.roshan ?? [];
	for (let index = 0; index + 2 < samples.length; index += 3) {
		const t = samples[index];
		const x = samples[index + 1];
		const y = samples[index + 2];
		if (typeof t !== 'number' || typeof x !== 'number' || typeof y !== 'number') continue;
		if (!Number.isFinite(t) || !Number.isFinite(x) || !Number.isFinite(y) || t < 0) continue;

		const match = nearestRoshanPit(x, y);
		if (match.distance > ROSHAN_PIT_SAMPLE_RADIUS) continue;
		const pit = match.pit;

		const changed = pit !== lastPit || lastSampleAt === null || t - lastSampleAt > 240;
		if (changed) {
			moments.push({
				id: `roshan-${Math.round(t)}-${pit}`,
				time: t,
				kind: 'roshan',
				label: pit === 0 ? '肉山出现在近端坑' : '肉山出现在远端坑',
				detail: '位置采样，不代表击杀',
			side: match.side,
			});
		}
		lastPit = pit;
		lastSampleAt = t;
	}

	return moments.sort((left, right) => left.time - right.time || left.kind.localeCompare(right.kind));
}
