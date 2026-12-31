import { escapeHtml } from '../lib/articleHtml';
import { miliUnlockText, type MiliHeroHandbookView } from '../lib/miliHeroHandbook';

interface HandbookPayload {
	heroes: MiliHeroHandbookView[];
	defaultHeroId: number | null;
	unlockHeroCost: number;
}

function skillHtml(skill: MiliHeroHandbookView['abilities'][number]): string {
	const metaChips = [
		skill.cooldown ? `冷却 ${skill.cooldown}` : '',
		skill.manacost ? `魔法 ${skill.manacost}` : '',
	]
		.filter(Boolean)
		.map((text) => `<span class="rounded bg-ink/60 px-1.5 py-0.5 text-[10px] text-faint tabular-nums">${escapeHtml(text)}</span>`)
		.join('');
	const values =
		skill.values.length > 0
			? `<div class="mt-2.5 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
					${skill.values
						.map(
							(value) => `<span class="flex items-center justify-between gap-2 rounded-md border border-line/70 bg-ink/40 px-2 py-1.5 text-[10px]">
								<span class="text-faint">${escapeHtml(value.label)}</span>
								<span class="font-medium text-cream tabular-nums">${escapeHtml(value.value)}</span>
							</span>`,
						)
						.join('')}
				</div>`
			: '';
	return `<article class="rounded-xl border border-line bg-ink/35 p-3">
		<div class="flex flex-wrap items-center gap-1.5">
			<h5 class="text-sm font-semibold text-cream">${escapeHtml(skill.name)}</h5>
			${metaChips}
		</div>
		<p class="mt-2 whitespace-pre-line text-xs leading-6 text-muted">${escapeHtml(skill.desc)}</p>
		${values}
	</article>`;
}

function renderHero(panel: HTMLElement, hero: MiliHeroHandbookView, unlockHeroCost: number): void {
	panel.innerHTML = `<div class="flex flex-wrap items-center gap-3">
		<img src="${escapeHtml(hero.img)}" alt="${escapeHtml(hero.name)}" width="80" height="48" loading="lazy" decoding="async" class="h-12 w-20 shrink-0 rounded-lg border border-line bg-ink-2 object-cover object-top" />
		<div class="min-w-0 flex-1">
			<div class="flex flex-wrap items-center gap-2">
				<h4 class="text-base font-semibold text-cream">${escapeHtml(hero.name)}</h4>
				<span class="rounded bg-gold/10 px-1.5 py-0.5 text-[10px] font-semibold text-gold">${escapeHtml(hero.attrName || '英雄')}</span>
			</div>
			<p class="mt-1 text-[11px] leading-5 text-muted">${escapeHtml(miliUnlockText(hero, unlockHeroCost))}</p>
		</div>
		<div class="flex shrink-0 flex-wrap gap-1.5">
			<a href="#antiques" class="rounded-md border border-line bg-ink/40 px-2 py-1 text-[10px] text-muted transition hover:border-gold/45 hover:text-cream">查古董池</a>
			<a href="#souvenirs" class="rounded-md border border-line bg-ink/40 px-2 py-1 text-[10px] text-muted transition hover:border-gold/45 hover:text-cream">查纪念品池</a>
		</div>
	</div>
	<div class="mt-4 flex flex-wrap items-baseline justify-between gap-2">
		<h5 class="text-xs font-semibold uppercase tracking-[0.12em] text-gold">本模式改版技能</h5>
		<span class="text-[10px] text-faint">共 ${hero.abilities.length} 个 · 四档强化数值见纪念品区</span>
	</div>
	<div class="mt-2.5 grid gap-2.5 md:grid-cols-2">${hero.abilities.map(skillHtml).join('')}</div>`;
}

export function initMiliHeroHandbookBrowser(): void {
	const dataElement = document.getElementById('mili-handbook-data');
	const app = document.querySelector<HTMLElement>('[data-mili-handbook-app]');
	const panel = document.querySelector<HTMLElement>('[data-mili-handbook-panel]');
	if (!dataElement || !app || !panel) return;

	let payload: HandbookPayload;
	try {
		payload = JSON.parse(dataElement.textContent ?? '{}') as HandbookPayload;
	} catch {
		return;
	}
	if (!Array.isArray(payload.heroes) || payload.heroes.length === 0) return;

	const byId = new Map(payload.heroes.map((hero) => [hero.id, hero]));
	const buttons = Array.from(app.querySelectorAll<HTMLButtonElement>('[data-mili-handbook-hero]'));
	const select = (id: number): void => {
		const hero = byId.get(id);
		if (!hero) return;
		for (const button of buttons) {
			const active = Number(button.dataset.heroId) === id;
			button.setAttribute('aria-selected', String(active));
			button.tabIndex = active ? 0 : -1;
			button.classList.toggle('border-gold/70', active);
			button.classList.toggle('bg-gold/10', active);
			button.classList.toggle('border-line', !active);
		}
		const activeButton = buttons.find((button) => Number(button.dataset.heroId) === id);
		if (activeButton) panel.setAttribute('aria-labelledby', activeButton.id);
		renderHero(panel, hero, payload.unlockHeroCost);
	};

	for (const button of buttons) {
		button.addEventListener('click', () => select(Number(button.dataset.heroId)));
	}
	const tablist = app.querySelector<HTMLElement>('[role="tablist"]');
	tablist?.addEventListener('keydown', (event) => {
		if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
		const current = buttons.findIndex((button) => button.getAttribute('aria-selected') === 'true');
		if (current < 0) return;
		event.preventDefault();
		const step = event.key === 'ArrowRight' ? 1 : -1;
		const next = buttons[(current + step + buttons.length) % buttons.length];
		if (!next) return;
		next.focus();
		select(Number(next.dataset.heroId));
	});

	const selectedFromDom = Number(
		buttons.find((button) => button.getAttribute('aria-selected') === 'true')?.dataset.heroId,
	);
	const initialId =
		payload.defaultHeroId ?? (Number.isFinite(selectedFromDom) ? selectedFromDom : payload.heroes[0]!.id);
	select(initialId);
}
