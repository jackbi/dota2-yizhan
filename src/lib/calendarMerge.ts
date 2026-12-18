import type { EsportsMatch } from '../data/types.ts';
import { teamNameKeys, teamNamesOverlap } from './teamNames.ts';

export function sameTeams(a: EsportsMatch, b: EsportsMatch): boolean {
	const home = teamNameKeys(a.home), away = teamNameKeys(a.away);
	const left = teamNameKeys(b.home), right = teamNameKeys(b.away);
	if (teamNamesOverlap(home, away) || teamNamesOverlap(left, right)) return false;
	return (teamNamesOverlap(home, left) && teamNamesOverlap(away, right)) ||
		(teamNamesOverlap(home, right) && teamNamesOverlap(away, left));
}

const STATUS_PREFERENCE: Record<EsportsMatch['status'], number> = { postponed: 0, upcoming: 1, live: 2, completed: 3 };

function scoresOf(row: EsportsMatch): number {
	return typeof row.home.score === 'number' && typeof row.away.score === 'number' ? row.home.score + row.away.score : -1;
}

// 系列只吸收小局 ID。小局击杀、阵营和胜者均不可覆盖系列比分或主客队；重复的日历行只保留更接近赛果的一份。
export function mergeCalendar(
	calendar: EsportsMatch[],
	games: EsportsMatch[],
	now: number,
	verifiedGameIds: ReadonlyMap<string, number[]> = new Map(),
): EsportsMatch[] {
	const series: EsportsMatch[] = [];
	for (const row of calendar) {
		if (row.source !== 'liquipedia') continue;
		if (['upcoming', 'live'].includes(row.status) && row.startTime < now - 6 * 3600) continue;
		const prior = series.find(m => m.id === row.id || (m.eventId === row.eventId &&
			Math.abs(m.startTime - row.startTime) < 1800 && sameTeams(m, row)));
		if (!prior) {
			series.push({ ...row, gameIds: [...new Set([...(row.gameIds ?? []), ...(verifiedGameIds.get(row.id) ?? [])])] });
			continue;
		}
		const ids = [...new Set([...(prior.gameIds ?? []), ...(row.gameIds ?? []), ...(verifiedGameIds.get(prior.id) ?? []), ...(verifiedGameIds.get(row.id) ?? [])])];
		const later = STATUS_PREFERENCE[row.status] > STATUS_PREFERENCE[prior.status] ||
			(row.status === prior.status && scoresOf(row) > scoresOf(prior));
		if (later) Object.assign(prior, row, { id: prior.id, gameIds: ids });
		else prior.gameIds = ids;
	}
	const out = [...series];
	const seen = new Set(series.flatMap(m => m.gameIds ?? []));
	for (const game of games) {
		const id = Number(game.id.replace(/^od-(live-)?/, ''));
		if (!Number.isSafeInteger(id) || id <= 0 || seen.has(id)) continue;
		seen.add(id);
		const candidates = series.filter(m => m.status !== 'postponed' &&
			game.startTime >= m.startTime - 1800 && game.startTime <= m.startTime + 6 * 3600 && sameTeams(m, game));
		if (candidates.length === 1 && (game.status === 'completed' ? candidates[0].status === 'completed' : candidates[0].status === 'live')) {
			candidates[0].gameIds!.push(id);
		} else out.push(game);
	}
	return out;
}
