/**
 * 阵容分工按稳定的英雄数字 id 引用，不按中文显示名匹配。
 *
 * 页面在构建期逐项解析；新增、改名或下架英雄时若 id 对不上会直接构建失败，
 * 不会像按名称过滤那样悄悄少一张头像。
 */
export interface MiliRoleGroup {
	name: string;
	short: string;
	heroIds: readonly number[];
	core: string;
}

export const MILI_ROLE_GROUPS: readonly MiliRoleGroup[] = [
	{
		name: '前排与团队装',
		short: '先站得住，再谈输出',
		heroIds: [23, 98, 135, 55, 104, 129, 155],
		core: '大祭品、原力鞋 / 宽容之靴、秘术师铠甲',
	},
	{
		name: '物理核心',
		short: '远程暴击，近战攻速与吸血',
		heroIds: [35, 72, 25, 123, 21, 145, 104, 23],
		core: '代达罗斯之殇、攻速鞋 / 莫尔迪基安护足、回音战刃',
	},
	{
		name: '法系与清怪',
		short: '脱手范围技能更适配高难机制',
		heroIds: [95, 2, 23, 25, 72, 98, 126, 5],
		core: '玲珑心、法术棱镜、风之杖',
	},
	{
		name: '辅助与保命',
		short: '先保证清怪与救人能力',
		heroIds: [5, 105, 40, 50, 90, 111, 150],
		core: '原力鞋、大祭品、风之杖、团队护甲',
	},
];
