/**
 * 迷乱奇境攻略展示过的全部装备目录。
 *
 * 名称与常规装备图标取自 DOTA2 官方资料；活动专属装备中官方装备库暂无稳定地址的，
 * 使用 `public/events/mili/items/` 下托管的真实游戏图标。生成快照时任何未登记 key
 * 都会直接失败，避免再次静默跳过装备或构筑。
 */
export interface MiliCatalogItem {
	name: string;
	img: string;
}

export const MILI_ITEM_CATALOG = {
	arcane_blink: { name: '秘奥闪光', img: 'https://www.dota2.com.cn/items/png/arcane_blink_png.png' },
	arcane_boots: { name: '奥术鞋', img: 'https://www.dota2.com.cn/items/png/arcane_boots_png.png' },
	assault: { name: '强袭胸甲', img: 'https://www.dota2.com.cn/items/png/assault_png.png' },
	berserkers_sabatons: { name: '莫尔迪基安的护足', img: 'https://www.dota2.com.cn/items/png/berserkers_sabatons_png.png' },
	bfury: { name: '狂战斧', img: 'https://www.dota2.com.cn/items/png/bfury_png.png' },
	blink: { name: '闪烁匕首', img: 'https://www.dota2.com.cn/items/png/blink_png.png' },
	bloodstone: { name: '血精石', img: 'https://www.dota2.com.cn/items/png/bloodstone_png.png' },
	butterfly: { name: '蝴蝶', img: 'https://www.dota2.com.cn/items/png/butterfly_png.png' },
	consecrated_wraps: { name: '圣化护服', img: 'https://www.dota2.com.cn/items/png/consecrated_wraps_png.png' },
	crimson_guard: { name: '赤红甲', img: 'https://www.dota2.com.cn/items/png/crimson_guard_png.png' },
	cyclone: { name: 'Eul的神圣法杖', img: 'https://www.dota2.com.cn/items/png/cyclone_png.png' },
	dc_apex: { name: '极', img: '/events/mili/items/dc_apex.webp' },
	dc_arcanists_armor: { name: '秘术师铠甲', img: '/events/mili/items/dc_arcanists_armor.png' },
	dc_ballista: { name: '弩炮', img: '/events/mili/items/dc_ballista.webp' },
	dc_boots_of_bearing: { name: '宽容之靴', img: '/events/mili/items/dc_boots_of_bearing.png' },
	dc_enchanted_quiver: { name: '魔力箭袋', img: '/events/mili/items/dc_enchanted_quiver.png' },
	dc_fairy_trinket: { name: '仙灵饰品', img: '/events/mili/items/dc_fairy_trinket.png' },
	dc_force_boots: { name: '原力鞋', img: '/events/mili/items/dc_force_boots.webp' },
	dc_giants_ring: { name: '巨人之戒', img: '/events/mili/items/dc_giants_ring.png' },
	dc_paladin_sword: { name: '骑士剑', img: '/events/mili/items/dc_paladin_sword.png' },
	dc_penta_edged_sword: { name: '五锋长剑', img: '/events/mili/items/dc_penta_edged_sword.webp' },
	dc_princes_knife: { name: '亲王短刀', img: '/events/mili/items/dc_princes_knife.png' },
	dc_spell_prism: { name: '法术棱镜', img: '/events/mili/items/dc_spell_prism.png' },
	dc_telescope: { name: '望远镜', img: '/events/mili/items/dc_telescope.png' },
	dc_timeless_relic: { name: '永恒遗物', img: '/events/mili/items/dc_timeless_relic.png' },
	dc_tranquil_boots: { name: '静谧之鞋', img: '/events/mili/items/dc_tranquil_boots.png' },
	dc_trickster_cloak: { name: '欺诈师斗篷', img: '/events/mili/items/dc_trickster_cloak.png' },
	dc_trident: { name: '三叉戟', img: '/events/mili/items/dc_trident.png' },
	dc_vambrace: { name: '臂甲', img: '/events/mili/items/dc_vambrace.png' },
	dc_vermillion_robe: { name: '朱红长袍', img: '/events/mili/items/dc_vermillion_robe.png' },
	dc_vindicators_axe: { name: '正义之斧', img: '/events/mili/items/dc_vindicators_axe.webp' },
	devastator: { name: '圣斧', img: 'https://www.dota2.com.cn/items/png/devastator_png.png' },
	echo_sabre: { name: '回音战刃', img: 'https://www.dota2.com.cn/items/png/echo_sabre_png.png' },
	falcon_blade: { name: '猎鹰战刃', img: 'https://www.dota2.com.cn/items/png/falcon_blade_png.png' },
	greater_crit: { name: '代达罗斯之殇', img: 'https://www.dota2.com.cn/items/png/greater_crit_png.png' },
	guardian_greaves: { name: '卫士胫甲', img: 'https://www.dota2.com.cn/items/png/guardian_greaves_png.png' },
	hydras_breath: { name: '怪蛇之息', img: 'https://www.dota2.com.cn/items/png/hydras_breath_png.png' },
	kaya_and_sange: { name: '散慧对剑', img: 'https://www.dota2.com.cn/items/png/kaya_and_sange_png.png' },
	maelstrom: { name: '漩涡', img: 'https://www.dota2.com.cn/items/png/maelstrom_png.png' },
	mjollnir: { name: '雷神之锤', img: 'https://www.dota2.com.cn/items/png/mjollnir_png.png' },
	moon_shard: { name: '银月之晶', img: 'https://www.dota2.com.cn/items/png/moon_shard_png.png' },
	necronomicon: { name: '死灵书', img: 'https://www.dota2.com.cn/items/png/necronomicon_png.png' },
	null_talisman: { name: '空灵挂件', img: 'https://www.dota2.com.cn/items/png/null_talisman_png.png' },
	octarine_core: { name: '玲珑心', img: 'https://www.dota2.com.cn/items/png/octarine_core_png.png' },
	orchid: { name: '紫怨', img: 'https://www.dota2.com.cn/items/png/orchid_png.png' },
	pers: { name: '坚韧球', img: 'https://www.dota2.com.cn/items/png/pers_png.png' },
	pipe: { name: '洞察烟斗', img: 'https://www.dota2.com.cn/items/png/pipe_png.png' },
	power_treads: { name: '动力鞋', img: 'https://www.dota2.com.cn/items/png/power_treads_png.png' },
	radiance: { name: '辉耀', img: 'https://www.dota2.com.cn/items/png/radiance_png.png' },
	reaver: { name: '掠夺者之斧', img: 'https://www.dota2.com.cn/items/png/reaver_png.png' },
	ristuls_devotion: { name: '瑞斯图尔的奉献', img: 'https://www.dota2.com.cn/items/png/ristuls_devotion_png.png' },
	sange: { name: '散华', img: 'https://www.dota2.com.cn/items/png/sange_png.png' },
	sange_and_yasha: { name: '散夜对剑', img: 'https://www.dota2.com.cn/items/png/sange_and_yasha_png.png' },
	satanic: { name: '撒旦之邪力', img: 'https://www.dota2.com.cn/items/png/satanic_png.png' },
	shivas_guard: { name: '希瓦的守护', img: 'https://www.dota2.com.cn/items/png/shivas_guard_png.png' },
	slippers_of_the_abyss: { name: '深渊便鞋', img: '/events/mili/items/slippers_of_the_abyss.webp' },
	soul_booster: { name: '振魂石', img: 'https://www.dota2.com.cn/items/png/soul_booster_png.png' },
	specialists_array: { name: '行家阵列', img: 'https://www.dota2.com.cn/items/png/specialists_array_png.png' },
	starforge: { name: '锻星炉', img: 'https://www.dota2.com.cn/items/png/starforge_png.png' },
	treads_of_ermacor: { name: '艾莫克之鞋', img: '/events/mili/items/treads_of_ermacor.webp' },
	ultimate_scepter: { name: '阿哈利姆神杖', img: 'https://www.dota2.com.cn/items/png/ultimate_scepter_png.png' },
	vampire_fangs: { name: '吸血鬼獠牙', img: 'https://www.dota2.com.cn/items/png/vampire_fangs_png.png' },
	wand_of_the_brine: { name: '苍洋魔杖', img: '/events/mili/items/wand_of_the_brine.png' },
	watchers_gaze: { name: '守卫之眼', img: '/events/mili/items/watchers_gaze.webp' },
	wind_waker: { name: '风之杖', img: 'https://www.dota2.com.cn/items/png/wind_waker_png.png' },
	witch_blade: { name: '巫师之刃', img: 'https://www.dota2.com.cn/items/png/witch_blade_png.png' },
} as const satisfies Record<string, MiliCatalogItem>;

export type MiliItemKey = keyof typeof MILI_ITEM_CATALOG;
