import type { MiliHeroHandbook, MiliUnlockGroup } from '../data/miliAtlasData';

export type MiliHeroHandbookView = MiliHeroHandbook & {
	id: number;
	img: string;
};

export const MILI_HERO_UNLOCK_GROUPS: ReadonlyArray<{
	key: MiliUnlockGroup;
	label: string;
	note: string;
}> = [
	{ key: 'new', label: '新英雄', note: '12 月 10 日更新加入' },
	{ key: 'initial', label: '初始开放', note: '不用解锁' },
	{ key: 'cogs', label: '齿轮解锁', note: '花 {cost} 齿轮解锁' },
	{ key: 'story', label: '剧情解锁', note: '通关第二幕第二章后再花 {cost} 齿轮' },
];

function shortRequirement(requires: string | undefined): string {
	if (!requires) return '完成第二幕第二章';
	return requires
		.replace(/^需先完成/, '')
		.replace(/（.*?）/g, '')
		.trim();
}

export function miliUnlockText(
	hero: Pick<MiliHeroHandbookView, 'unlock' | 'unlockGroup'>,
	unlockHeroCost: number,
): string {
	const cost = hero.unlock?.cost ?? unlockHeroCost;
	if (hero.unlockGroup === 'new') {
		if (!hero.unlock) return '12 月 10 日更新加入 · 不用解锁';
		return `12 月 10 日更新加入 · ${shortRequirement(hero.unlock.requires[0])} + ${cost} 齿轮`;
	}
	if (hero.unlockGroup === 'initial') return '初始开放 · 不用解锁';
	if (hero.unlockGroup === 'cogs') return `花 ${cost} 齿轮解锁`;
	return `${hero.unlock?.requires?.[0] ?? '完成第二幕第二章'} · 再花 ${cost} 齿轮`;
}
