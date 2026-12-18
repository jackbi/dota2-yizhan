import type { MiliUpgradeRow } from '../data/miliGuideData';

export interface MiliUpgradeDisplayRow {
	label: string;
	value: string;
}

export function formatMiliTierValue(value: string): string {
	return value === '0' || value === '0%' ? '—' : value;
}

export function formatMiliTiers(tiers: readonly string[]): string {
	return tiers.map(formatMiliTierValue).join(' / ');
}

export function formatMiliUpgradeRows(rows: readonly MiliUpgradeRow[]): MiliUpgradeDisplayRow[] {
	return rows.map((row) => ({
		label: row.label,
		value: formatMiliTiers(row.tiers),
	}));
}
