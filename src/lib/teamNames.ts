/**
 * 跨数据源核对队名时的保守归一。
 *
 * 只处理赛事页常见、含义明确的写法差异：Liquipedia 的消歧后缀 `(team)` / `(stack)`、
 * 末尾通用的 Team / Esports，以及 STRATZ 把 Level Up 写成 LVL UP。
 * 括号只在明确是这两类消歧后缀时去掉；`(youth)`、`(academy)`、`(china)` 等仍代表不同队名。
 * 不做编辑距离或分词模糊匹配；短队标、包含关系都不算同队。
 */

export function normalizedTeamName(value: string): string {
	return value.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]/g, '');
}

function addTeamNameKeys(keys: Set<string>, raw: string | null | undefined): void {
	if (!raw) return;
	const base = raw.replaceAll('_', ' ').trim();
	const withoutDisambiguation = base.replace(/\s*\((?:team|stack)\)\s*$/i, '').trim();
	const withoutTrailingTeam = withoutDisambiguation.replace(/\s+(?:team|esports)$/i, '').trim();
	for (const name of [base, withoutDisambiguation, withoutTrailingTeam]) {
		const plain = normalizedTeamName(name);
		if (!plain) continue;
		keys.add(plain);
		keys.add(normalizedTeamName(name.replace(/\blevel\b/gi, 'lvl')));
	}
}

export function teamNameKeys(team: { name: string; wiki?: string }): Set<string> {
	const keys = new Set<string>();
	addTeamNameKeys(keys, team.name);
	addTeamNameKeys(keys, team.wiki);
	return keys;
}

export function teamNamesOverlap(a: Set<string>, b: Set<string>): boolean {
	for (const name of a) if (b.has(name)) return true;
	return false;
}
