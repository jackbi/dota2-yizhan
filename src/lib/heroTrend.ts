export type Samples = (number[] | null)[];
export type TrendRow = { id: number; now: Samples; prior: Samples; bans: number | null };
export type Metric = 'win' | 'count' | 'change' | 'pick' | 'ban';

export function trends(rows: TrendRow[], position: number, minimum = 0) {
	// 分段按玩家采样，同一对局不保证十人都计入。仅计算可验证的样本份额。
	const picks = rows.reduce((n, row) => n + (row.now[position]?.[0] ?? 0), 0);
	const bans = rows.reduce((n, row) => n + (row.bans ?? 0), 0);
	return rows.map(row => {
		const [count, wins] = row.now[position] ?? [0, 0];
		const [last, victories] = row.prior[position] ?? [0, 0];
		const win = count ? 100 * wins / count : null;
		const share = (n: number | null, total: number) => total && n != null ? 100 * n / total : null;
		return {
			id: row.id, count, win, pick: share(count, picks), ban: position ? null : share(row.bans, bans),
			change: win != null && last && last >= minimum && count >= minimum ? win - 100 * victories / last : null,
		};
	});
}
