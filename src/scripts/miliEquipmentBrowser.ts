import type { MiliEquipment, MiliEquipmentKind } from '../data/miliAtlasData';
import { escapeHtml } from '../lib/articleHtml';

interface EquipmentView extends MiliEquipment {
	heroNames: string[];
}

interface EquipmentPayload {
	equipment: EquipmentView[];
}

const KIND_LABELS: Record<MiliEquipmentKind, string> = {
	antique: '古董',
	shop: '商店装备',
	component: '合成散件',
};

const KIND_STYLES: Record<MiliEquipmentKind, string> = {
	antique: 'bg-gold/10 text-gold',
	shop: 'bg-dota/10 text-dota-light',
	component: 'bg-surface-3 text-muted',
};

function componentChip(key: string, byKey: Map<string, EquipmentView>, icon = true): string {
	const item = byKey.get(key);
	if (!item) return '';
	return `<button type="button" data-mili-equipment-jump="${escapeHtml(key)}" class="inline-flex items-center gap-1.5 rounded-md border border-line bg-ink/45 px-1.5 py-1 text-[11px] text-cream transition hover:border-gold/55">
		${
			icon
				? `<img src="${escapeHtml(item.img)}" alt="" width="22" height="22" loading="lazy" decoding="async" class="h-5 w-5 rounded object-contain" />`
				: ''
		}
		<span>${escapeHtml(item.name)}</span>
		${
			item.kind === 'antique'
				? ''
				: `<span class="text-[10px] text-faint tabular-nums">${item.totalCost.toLocaleString('zh-CN')}</span>`
		}
	</button>`;
}

function renderDetail(item: EquipmentView, byKey: Map<string, EquipmentView>): string {
	const kindLabel = item.npcReward ? '古董 · 奇遇奖励' : KIND_LABELS[item.kind];
	const price = item.npcReward
		? '奇遇 NPC 给出 · 商店买不到'
		: `${item.totalCost.toLocaleString('zh-CN')} 总价`;
	const values =
		item.values.length > 0
			? `<div class="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
					${item.values
						.map(
							(value) => `<span class="flex items-center justify-between gap-2 rounded-md border border-line/70 bg-ink/40 px-2 py-1.5 text-[11px]">
								<span class="text-faint">${escapeHtml(value.label)}</span>
								<span class="font-medium text-cream tabular-nums">${escapeHtml(value.value)}</span>
							</span>`,
						)
						.join('')}
				</div>`
			: '';
	const effect = item.effect
		? `<p class="whitespace-pre-line text-xs leading-6 text-muted">${escapeHtml(item.effect)}</p>`
		: '<p class="text-xs leading-5 text-faint">图鉴未收录主动或被动效果文本，基础属性见下方数值。</p>';
	const notes =
		item.notes.length > 0
			? `<ul class="mt-2.5 space-y-1 text-[11px] leading-5 text-faint">
					${item.notes.map((note) => `<li>· ${escapeHtml(note)}</li>`).join('')}
				</ul>`
			: '';
	let recipeBlock = '';
	if (item.recipe && item.recipe.components.length > 0) {
		recipeBlock = `<div class="space-y-2">
			${item.recipe.components
				.map((components, index) => {
					const scroll =
						item.recipe!.cost > 0
							? `<span class="inline-flex items-center rounded-md border border-line bg-ink/45 px-1.5 py-1 text-[11px] text-muted">卷轴 <span class="ml-1 text-cream tabular-nums">${item.recipe!.cost.toLocaleString('zh-CN')}</span></span>`
							: '';
					const labels = item.recipe!.components.length > 1 ? `配方 ${index + 1}` : '';
					return `<div class="flex flex-wrap items-center gap-1.5">
						${labels ? `<span class="text-[10px] font-semibold uppercase tracking-[0.12em] text-faint">${labels}</span>` : ''}
						${components.map((key) => componentChip(key, byKey)).join('<span class="text-faint">+</span>')}
						${scroll ? `<span class="text-faint">+</span>${scroll}` : ''}
					</div>`;
				})
				.join('')}
			<p class="text-[10px] leading-4 text-faint">拆到底共 ${item.slots} 个散件，卷轴不计入镶孔。</p>
		</div>`;
	} else if (item.npcReward) {
		recipeBlock =
			'<p class="text-xs leading-5 text-muted">由关卡里的奇遇 NPC 给出，商店里买不到，也不在英雄的常规古董池里。</p>';
	} else if (item.kind === 'component') {
		recipeBlock =
			'<p class="text-xs leading-5 text-muted">这是基础散件，没有合成配方；它会被若干商店装备或古董当作组件消耗。</p>';
	} else {
		recipeBlock = '<p class="text-xs leading-5 text-faint">图鉴未列出这件装备的合成配方。</p>';
	}
	const buildsInto =
		item.buildsInto.length > 0
			? `<div>
					<h4 class="text-[11px] font-semibold text-cream">可合成 / 升级为</h4>
					<div class="mt-2 flex flex-wrap gap-1.5">${item.buildsInto.map((key) => componentChip(key, byKey)).join('')}</div>
				</div>`
			: '';
	const heroesBlock = item.npcReward
		? '<p class="text-xs leading-5 text-faint">所有英雄都有机会通过奇遇 NPC 获得。</p>'
		: item.heroes.length > 0
			? `<div>
					<h4 class="text-[11px] font-semibold text-cream">出现在这些英雄的古董池</h4>
					<div class="mt-2 flex flex-wrap gap-1.5">
						${item.heroes
							.map(
								(npc) =>
									`<span class="rounded-md border border-line bg-ink/40 px-2 py-1 text-[11px] text-muted">${escapeHtml(
										item.heroNames[item.heroes.indexOf(npc)] ?? npc,
									)}</span>`,
							)
							.join('')}
					</div>
				</div>`
			: item.kind === 'shop'
				? '<p class="text-xs leading-5 text-faint">商店装备会出现在部分英雄的商店装备池中，具体池子以游戏内为准。</p>'
				: '';

	return `<div class="sticky top-0 z-10 flex items-start gap-3 border-b border-line bg-surface/95 px-4 py-3.5 backdrop-blur sm:px-5">
		<img src="${escapeHtml(item.img)}" alt="${escapeHtml(item.name)}" width="64" height="64" loading="lazy" decoding="async" class="h-16 w-16 shrink-0 rounded-xl border border-line/80 bg-ink-2 object-contain p-1.5" />
		<div class="min-w-0 flex-1">
			<div class="flex flex-wrap items-center gap-2">
				<h3 class="font-display text-xl leading-6 text-cream">${escapeHtml(item.name)}</h3>
				<span class="rounded px-1.5 py-0.5 text-[10px] font-semibold ${KIND_STYLES[item.kind]}">${escapeHtml(kindLabel)}</span>
				<span class="rounded bg-ink/60 px-1.5 py-0.5 text-[10px] text-muted tabular-nums">${item.slots} 孔</span>
			</div>
			<p class="mt-1 text-[11px] text-faint">${escapeHtml(item.nameEn)} · ${escapeHtml(price)}</p>
		</div>
		<button type="button" data-mili-equipment-close class="shrink-0 rounded-lg border border-line bg-ink/45 px-2.5 py-1.5 text-xs text-muted transition hover:border-gold/45 hover:text-cream" aria-label="关闭装备详情">关闭</button>
	</div>
	<div class="space-y-4 px-4 py-4 sm:px-5">
		${values}
		<div>
			<h4 class="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-gold">效果</h4>
			${effect}
			${notes}
		</div>
		<div>
			<h4 class="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-gold">合成配方</h4>
			${recipeBlock}
		</div>
		${buildsInto}
		${heroesBlock}
	</div>`;
}

export function initMiliEquipmentBrowser(): void {
	const dataElement = document.getElementById('mili-equipment-data');
	const section = document.querySelector<HTMLElement>('#equipment');
	const dialog = document.querySelector<HTMLDialogElement>('[data-mili-equipment-dialog]');
	const detail = document.querySelector<HTMLElement>('[data-mili-equipment-detail]');
	if (!dataElement || !section || !dialog || !detail) return;

	let payload: EquipmentPayload;
	try {
		payload = JSON.parse(dataElement.textContent ?? '{}') as EquipmentPayload;
	} catch {
		return;
	}
	if (!Array.isArray(payload.equipment) || payload.equipment.length === 0) return;

	const byKey = new Map(payload.equipment.map((item) => [item.key, item]));
	const cards = Array.from(section.querySelectorAll<HTMLButtonElement>('[data-mili-equipment-card]'));
	const filters = Array.from(section.querySelectorAll<HTMLButtonElement>('[data-mili-equipment-filter]'));
	const search = section.querySelector<HTMLInputElement>('[data-mili-equipment-search]');
	const count = section.querySelector<HTMLElement>('[data-mili-equipment-count]');
	const empty = section.querySelector<HTMLElement>('[data-mili-equipment-empty]');
	let activeKind = 'all';

	const open = (key: string): void => {
		const item = byKey.get(key);
		if (!item) return;
		detail.innerHTML = renderDetail(item, byKey);
		if (!dialog.open) dialog.showModal();
		dialog.scrollTop = 0;
	};

	const updateFilters = (): void => {
		const query = (search?.value ?? '').trim().toLowerCase();
		let visible = 0;
		for (const card of cards) {
			const kindMatched = activeKind === 'all' || card.dataset.kind === activeKind;
			const queryMatched = query === '' || (card.dataset.search ?? '').includes(query);
			const matched = kindMatched && queryMatched;
			card.hidden = !matched;
			card.classList.toggle('hidden', !matched);
			if (matched) visible += 1;
		}
		if (count) {
			count.textContent =
				query === '' && activeKind === 'all'
					? `共 ${cards.length} 件`
					: `显示 ${visible} / ${cards.length} 件`;
		}
		if (empty) empty.hidden = visible > 0;
	};

	for (const card of cards) {
		card.addEventListener('click', () => open(card.dataset.key ?? ''));
	}
	for (const filter of filters) {
		filter.addEventListener('click', () => {
			activeKind = filter.dataset.miliEquipmentFilter ?? 'all';
			for (const button of filters) {
				const active = button === filter;
				button.setAttribute('aria-pressed', String(active));
				button.classList.toggle('border-gold/60', active);
				button.classList.toggle('bg-gold/10', active);
				button.classList.toggle('text-gold', active);
				button.classList.toggle('border-line', !active);
				button.classList.toggle('bg-ink/35', !active);
				button.classList.toggle('text-muted', !active);
			}
			updateFilters();
		});
	}
	search?.addEventListener('input', updateFilters);
	updateFilters();

	detail.addEventListener('click', (event) => {
		const target = event.target as HTMLElement | null;
		if (!target) return;
		if (target.closest('[data-mili-equipment-close]')) {
			dialog.close();
			return;
		}
		const jump = target.closest<HTMLElement>('[data-mili-equipment-jump]');
		if (jump) open(jump.dataset.miliEquipmentJump ?? '');
	});
	dialog.addEventListener('click', (event) => {
		if (event.target === dialog) dialog.close();
	});
}
