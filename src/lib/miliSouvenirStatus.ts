import type { MiliSouvenir } from '../data/miliGuideData';

export function souvenirStatusLabel(item: Pick<MiliSouvenir, 'flex' | 'disabled'>): string {
	if (item.disabled) return '暂未开放';
	if (item.flex) return '通用池';
	return '专属池';
}
