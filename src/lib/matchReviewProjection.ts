/** STRATZ 与 OpenDota 投影共用的小口径，避免两个来源各自修一套。 */

/** Valve 的建筑存活位掩码按 1 的个数计数；缺值按 0 座处理。 */
export function countMaskBits(mask: number | null | undefined): number {
	let value = Math.max(0, Math.trunc(mask ?? 0));
	let count = 0;
	while (value > 0) {
		value &= value - 1;
		count += 1;
	}
	return count;
}

/** 装备 id 只有正整数是有效格子；0、负数、null 都是空格。 */
export function positiveOrNull(value: number | null | undefined): number | null {
	return typeof value === 'number' && value > 0 ? value : null;
}
