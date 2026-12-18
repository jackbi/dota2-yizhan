interface UpgradeRow {
	label: string;
	tiers: string[];
}

interface Upgrade {
	id: string;
	rows: UpgradeRow[];
}

interface SouvenirCatalogItem {
	key: string;
	name: string;
	img: string;
	cost: number;
	upgrades: Upgrade[];
}

interface SouvenirView extends SouvenirCatalogItem {
	group: 'primary' | 'flex';
	pickRate: number | null;
}

interface RawHeroSouvenirView {
	id: number;
	name: string;
	img: string;
	tier: string;
	clear: number;
	picks: Array<{
		key: string;
		group: 'primary' | 'flex';
		pickRate: number;
		sample: number;
	}>;
	pool: Array<{
		key: string;
		group: 'primary' | 'flex';
		pickRate: number | null;
	}>;
	augments: Array<{
		abilityName: string;
		pickRate: number;
		sample: number;
		rows: UpgradeRow[];
	}>;
}

interface HeroSouvenirPayload {
	souvenirs: Record<string, SouvenirCatalogItem>;
	heroes: RawHeroSouvenirView[];
}

interface HeroSouvenirView {
	id: number;
	name: string;
	img: string;
	tier: string;
	clear: number;
	picks: Array<{
		item: SouvenirView;
		pickRate: number;
		sample: number;
	}>;
	pool: SouvenirView[];
	augments: Array<{
		abilityName: string;
		pickRate: number;
		sample: number;
		rows: UpgradeRow[];
	}>;
}

function escapeHtml(value: string): string {
	return value.replace(
		/[&<>"']/g,
		(character) =>
			({
				'&': '&amp;',
				'<': '&lt;',
				'>': '&gt;',
				'"': '&quot;',
				"'": '&#39;',
			})[character]!,
	);
}

function tierLabel(value: string): string {
	return value === '0' || value === '0%' ? '—' : value;
}

function upgradeRowsHtml(rows: readonly UpgradeRow[]): string {
	if (rows.length === 0) {
		return '<p class="text-[10px] leading-4 text-faint">图鉴暂未列出强化档位</p>';
	}
	return `<div class="space-y-1">${rows
		.map(
			(row) => `<div class="rounded-md border border-line/70 bg-ink/45 px-2 py-1.5">
				<p class="text-[10px] leading-4 text-muted">${escapeHtml(row.label)}</p>
				<p class="mt-0.5 text-[10px] font-medium leading-4 text-gold tabular-nums">${escapeHtml(
					row.tiers.map(tierLabel).join(' / '),
				)}</p>
			</div>`,
		)
		.join('')}</div>`;
}

function souvenirCardHtml(entry: HeroSouvenirView['picks'][number]): string {
	const { item, pickRate, sample } = entry;
	const upgrades = item.upgrades.flatMap((upgrade) => upgrade.rows);
	return `<article class="min-w-0 rounded-xl border border-line bg-ink/35 p-2.5">
		<header class="flex items-start gap-2.5">
			<img src="${escapeHtml(item.img)}" alt="${escapeHtml(item.name)}" width="42" height="42" loading="lazy" decoding="async" class="h-11 w-11 shrink-0 rounded-lg border border-line/80 bg-ink-2 object-contain p-1" />
			<div class="min-w-0 flex-1">
				<h5 class="text-xs font-semibold leading-5 text-cream">${escapeHtml(item.name)}</h5>
				<p class="text-[10px] leading-4 text-muted tabular-nums">难 5+ 选取 ${pickRate.toFixed(1)}% · ${sample} 次</p>
			</div>
			<span class="shrink-0 rounded bg-gold/10 px-1.5 py-0.5 text-[9px] font-semibold text-gold">${item.group === 'primary' ? '英雄池' : '扩展池'}</span>
		</header>
		<div class="mt-2">${upgradeRowsHtml(upgrades)}</div>
	</article>`;
}

function poolIconHtml(item: SouvenirView): string {
	const rate = item.pickRate === null ? '未进入高频' : `难 5+ 选取 ${item.pickRate.toFixed(1)}%`;
	const badge =
		item.pickRate === null
			? ''
			: `<span class="absolute right-0 top-0 rounded bg-ink/90 px-0.5 text-[8px] font-semibold leading-3 text-gold tabular-nums">${Math.round(item.pickRate)}%</span>`;
	return `<div class="group relative aspect-square min-w-0" title="${escapeHtml(
		`${item.name} · ${item.group === 'primary' ? '英雄池' : '扩展池'} · ${rate}`,
	)}">
		<div class="flex h-full w-full items-center justify-center rounded-md border ${
			item.group === 'primary' ? 'border-gold/35' : 'border-line/80'
		} bg-ink-2 p-1">
			<img src="${escapeHtml(item.img)}" alt="${escapeHtml(item.name)}" loading="lazy" decoding="async" class="h-full w-full object-contain" />
			${badge}
		</div>
	</div>`;
}

function augmentHtml(
	augment: HeroSouvenirView['augments'][number],
): string {
	return `<article class="rounded-xl border border-line bg-ink/35 p-2.5">
		<header class="flex items-start justify-between gap-2">
			<h5 class="text-xs font-semibold leading-5 text-cream">${escapeHtml(augment.abilityName)}</h5>
			<span class="shrink-0 text-[10px] leading-5 text-gold tabular-nums">${augment.pickRate.toFixed(1)}%</span>
		</header>
		<p class="text-[10px] leading-4 text-faint">难 5+ 选取 · ${augment.sample} 次</p>
		<div class="mt-2">${upgradeRowsHtml(augment.rows)}</div>
	</article>`;
}

function renderHeroPanel(panel: HTMLElement, hero: HeroSouvenirView): void {
	const picks = hero.picks.slice(0, 8);
	panel.innerHTML = `<div class="flex flex-wrap items-center gap-3">
		<img src="${escapeHtml(hero.img)}" alt="${escapeHtml(hero.name)}" width="72" height="44" loading="lazy" decoding="async" class="h-11 w-18 rounded-lg border border-line bg-ink-2 object-cover object-top" />
		<div class="min-w-0 flex-1">
			<h4 class="text-base font-semibold text-cream">${escapeHtml(hero.name)}</h4>
			<p class="mt-0.5 text-[11px] text-faint">编辑强度 ${escapeHtml(hero.tier)} 档 · 全模式通关率 ${hero.clear.toFixed(1)}% 仅作参考</p>
		</div>
	</div>
	<div class="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1fr)_20rem]">
		<div class="min-w-0">
			<div class="flex flex-wrap items-baseline justify-between gap-2">
				<h5 class="text-xs font-semibold uppercase tracking-[0.12em] text-gold">难 5+ 高频纪念品与强化</h5>
				<span class="text-[10px] text-faint">选取率来自 1,745 条公开胜利构筑，不是单件胜率</span>
			</div>
			<div class="mt-2.5 grid gap-2 sm:grid-cols-2">${picks.map(souvenirCardHtml).join('')}</div>
		</div>
		<aside class="min-w-0 rounded-xl border border-line bg-ink/30 p-3">
			<div class="flex items-center justify-between gap-2">
				<h5 class="text-xs font-semibold text-cream">该英雄可刷纪念品池</h5>
				<span class="rounded bg-gold/10 px-1.5 py-0.5 text-[10px] font-semibold text-gold tabular-nums">${hero.pool.length} 件</span>
			</div>
			<p class="mt-1 text-[10px] leading-4 text-faint">金边为英雄池，灰边为扩展池；角标是该英雄难 5+ 选取率。</p>
			<div class="mt-2.5 grid grid-cols-6 gap-1.5 sm:grid-cols-8 xl:grid-cols-6">${hero.pool
				.map(poolIconHtml)
				.join('')}</div>
		</aside>
	</div>
	<div class="mt-4 border-t border-line pt-4">
		<div class="flex flex-wrap items-baseline justify-between gap-2">
			<h5 class="text-xs font-semibold uppercase tracking-[0.12em] text-gold">技能强化优先</h5>
			<span class="text-[10px] text-faint">按公开高难胜利构筑选取率排序</span>
		</div>
		<div class="mt-2.5 grid gap-2 md:grid-cols-2">${hero.augments.slice(0, 8).map(augmentHtml).join('')}</div>
	</div>`;
}

export function initMiliSouvenirBrowser(): void {
	const dataElement = document.getElementById('mili-hero-souvenir-data');
	const app = document.querySelector<HTMLElement>('[data-mili-souvenir-app]');
	const panel = document.querySelector<HTMLElement>('[data-mili-hero-panel]');
	if (!dataElement || !app || !panel) return;

	let payload: HeroSouvenirPayload;
	try {
		payload = JSON.parse(dataElement.textContent ?? '{}') as HeroSouvenirPayload;
	} catch {
		return;
	}
	const catalog = payload.souvenirs ?? {};
	const heroes: HeroSouvenirView[] = (payload.heroes ?? []).flatMap((hero) => {
		const picks = hero.picks.flatMap((pick) => {
			const item = catalog[pick.key];
			if (!item) return [];
			return [
				{
					item: { ...item, group: pick.group, pickRate: pick.pickRate },
					pickRate: pick.pickRate,
					sample: pick.sample,
				},
			];
		});
		const pool = hero.pool.flatMap((entry) => {
			const item = catalog[entry.key];
			if (!item) return [];
			return [{ ...item, group: entry.group, pickRate: entry.pickRate }];
		});
		if (picks.length === 0 || pool.length === 0) return [];
		return [{ ...hero, picks, pool }];
	});
	if (heroes.length === 0) return;

	const heroById = new Map(heroes.map((hero) => [hero.id, hero]));
	const tabs = Array.from(app.querySelectorAll<HTMLButtonElement>('[data-mili-hero-button]'));
	const select = (id: number): void => {
		const hero = heroById.get(id);
		if (!hero) return;
		for (const tab of tabs) {
			const active = Number(tab.dataset.heroId) === id;
			tab.setAttribute('aria-selected', String(active));
			tab.tabIndex = active ? 0 : -1;
			tab.classList.toggle('border-gold/70', active);
			tab.classList.toggle('bg-gold/10', active);
		}
		const activeTab = tabs.find((tab) => Number(tab.dataset.heroId) === id);
		if (activeTab) panel.setAttribute('aria-labelledby', activeTab.id);
		renderHeroPanel(panel, hero);
	};

	for (const tab of tabs) {
		tab.addEventListener('click', () => select(Number(tab.dataset.heroId)));
	}
	app.addEventListener('keydown', (event) => {
		if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
		const current = tabs.findIndex((tab) => tab.getAttribute('aria-selected') === 'true');
		if (current < 0) return;
		event.preventDefault();
		const step = event.key === 'ArrowRight' ? 1 : -1;
		const next = tabs[(current + step + tabs.length) % tabs.length];
		if (!next) return;
		next.focus();
		select(Number(next.dataset.heroId));
	});

	select(heroes[0]!.id);

	const search = document.querySelector<HTMLInputElement>('[data-mili-souvenir-search]');
	const count = document.querySelector<HTMLElement>('[data-mili-souvenir-count]');
	const items = Array.from(document.querySelectorAll<HTMLDetailsElement>('[data-mili-souvenir-item]'));
	if (search && count) {
		const updateSearch = (): void => {
			const query = search.value.trim().toLowerCase();
			let visible = 0;
			for (const item of items) {
				const matched = query === '' || (item.dataset.search ?? '').includes(query);
				item.hidden = !matched;
				if (matched) visible += 1;
			}
			count.textContent = query === '' ? `共 ${items.length} 件` : `找到 ${visible} / ${items.length} 件`;
		};
		search.addEventListener('input', updateSearch);
		updateSearch();
	}
}
