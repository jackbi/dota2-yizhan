/**
 * 资讯页的「加载更多」。
 *
 * 这一页是**一条列表 + 一排标签页**：七个来源的卡片都躺在同一个 `#info-list` 里，
 * 每张外面包着 `<div data-source="…">`，标签页靠显隐切来源。所以这里不是每个来源一个按钮，
 * 而是**一个跟着当前标签页走的按钮**——读者在哪一栏，翻的就是哪一栏。
 *
 * 页面侧要给的约定：
 *
 * ```html
 * <div id="info-tabs"><button data-source="wmpvp" aria-pressed="true">…</button></div>
 * <div id="info-list"><div data-source="wmpvp">…卡片…</div></div>
 * <div data-more data-sources="news,wmpvp,nga,hupu">
 *   <button data-more-button>加载更多</button>
 *   <p data-more-note hidden></p>
 * </div>
 * ```
 *
 * 四条行为：
 * 1. **跟着标签页**：切栏时刷新按钮文案，各自记住翻到第几页、翻没翻到底；
 * 2. **去重**：按卡片的 `data-key` 去重（同一篇资讯可能同时属于官网多个栏目、NGA 的榜单也会重叠）；
 * 3. **翻不动就不摆按钮**：来源不在 `data-sources` 里（比如 Reddit），按钮隐藏并说明原因；
 * 4. **失败要说人话**：把原因写在 `[data-more-note]` 里，按钮复原可以重试。
 */

interface MorePayload {
	ok: boolean;
	reason?: string;
	source?: string;
	page?: number;
	hasMore?: boolean;
	nextPage?: number | null;
	items?: { key: string; date?: string; html: string }[];
}

type Progress = { page: number; key?: string; offset?: number; at: number };
type State = { page: number; busy: boolean; done: boolean; error: string; restored: boolean };

function init(tabs: HTMLElement, list: HTMLElement, button: HTMLButtonElement, note: HTMLElement) {
	const pageable = new Set(button.closest<HTMLElement>('[data-more]')!.dataset.sources!.split(','));
	const states = new Map<string, State>();
	const active = () => tabs.querySelector<HTMLElement>('[aria-pressed=true]')!.dataset.source!;
	const cards = (source: string) => [...list.querySelectorAll<HTMLElement>(`[data-source="${source}"]`)];
	// 首屏刷新后遇到已收录文章仍使用站内详情和本地封面。
	const mirrors = new Map(cards('wmpvp').map(row => [row.dataset.key, row]));
	function state(source: string) {
		if (!states.has(source)) states.set(source, {
			page: source === 'news' ? 3 : source === 'wmpvp' ? 0 : 1,
			busy: false, done: !pageable.has(source), error: '', restored: false,
		});
		return states.get(source)!;
	}

	// 只保存位置和页码。正文从同源 HTTP 缓存恢复，不把存储里的 HTML 注入页面。
	function remember() {
		const source = active();
		const current = state(source);
		if (!current.restored) return;
		const anchor = cards(source).find(el => el.getBoundingClientRect().bottom > 124);
		const progress: Progress = {
			page: current.page, key: anchor?.dataset.key,
			offset: anchor?.getBoundingClientRect().top, at: Date.now(),
		};
		try { sessionStorage.setItem('feed:' + source, JSON.stringify(progress)); } catch {}
	}
	function paint() {
		const source = active();
		const current = state(source);
		button.hidden = current.done;
		button.disabled = current.busy;
		button.textContent = current.busy ? '加载中…' : current.error ? '重试' : '加载更多';
		note.textContent = current.error || (current.done ? '已显示全部内容' : '');
		note.hidden = !note.textContent;
		const count = cards(source).length;
		tabs.querySelector<HTMLElement>(`[data-source="${source}"] .tabular-nums`)!.textContent = String(count);
		document.getElementById('info-empty')!.hidden = count > 0;
	}
	async function load(source: string, until = 0) {
		const current = state(source);
		if (current.busy || current.done) return;
		current.busy = true;
		current.error = '';
		paint();
		try {
			const shown = new Set(cards(source).map(el => el.dataset.key));
			// 首屏可能已包含多个栏目中相同的新闻，跳过只有重复项的页。
			do {
				const page = current.page + 1;
				const response = await fetch(`/api/news/more?source=${source}&page=${page}`, {
					cache: until ? 'force-cache' : 'default', signal: AbortSignal.timeout(25000),
				});
				if (!response.ok) throw new Error();
				const payload: MorePayload = await response.json();
				if (!payload.ok || payload.page !== page || payload.source !== source) throw new Error();
				if (source === 'wmpvp' && page === 1) {
					if (!payload.items?.length) throw new Error();
					cards(source).forEach(row => row.remove());
					shown.clear();
				}
				let added = 0;
				for (const item of payload.items ?? []) {
					if (!/^[\w-]+$/.test(item.key) || shown.has(item.key)) continue;
					shown.add(item.key);
					const mirror = source === 'wmpvp' ? mirrors.get(item.key) : undefined;
					const row = mirror ?? document.createElement('div');
					row.dataset.key = item.key;
					row.dataset.source = source;
					row.hidden = source !== active();
					if (!mirror) row.innerHTML = item.html;
					if (item.date) row.dataset.date = item.date;
					const older = item.date && cards(source).find(el => (el.dataset.date ?? '') < item.date!);
					list.insertBefore(row, older || null);
					added++;
				}
				current.page = page;
				current.done = !payload.hasMore || page >= 40;
				if (until ? page >= until : added > 0) break;
			} while (!current.done && active() === source);
		} catch {
			current.error = '暂时无法加载，已保留当前内容。';
		} finally {
			current.busy = false;
			paint();
		}
	}

	async function restore() {
		const source = active();
		const current = state(source);
		paint();
		if (current.restored || current.busy) return;
		let saved: Progress | undefined;
		try {
			const value = JSON.parse(sessionStorage.getItem('feed:' + source) ?? 'null');
			if (value && Date.now() - value.at < 1800000 && Number.isInteger(value.page) && value.page <= 40) saved = value;
		} catch {}
		if (saved && saved.page > current.page) await load(source, saved.page);
		else if (current.page === 0) await load(source, 1);
		if (source !== active()) return;
		current.restored = true;
		const anchor = saved?.key && cards(source).find(el => el.dataset.key === saved?.key);
		if (anchor && Number.isFinite(saved?.offset)) {
			window.scrollBy({ top: anchor.getBoundingClientRect().top - saved!.offset!, behavior: 'instant' });
		}
	}
	list.addEventListener('error', event => {
		if (event.target instanceof HTMLImageElement) event.target.remove();
	}, true);
	list.querySelectorAll('img').forEach(img => { if (img.complete && !img.naturalWidth) img.remove(); });
	window.addEventListener('pagehide', remember);
	tabs.addEventListener('click', remember, true);
	list.addEventListener('sourcechange', restore);
	button.addEventListener('click', () => load(active()));
	if ('IntersectionObserver' in window) {
		const observer = new IntersectionObserver(([entry]) => {
			const current = state(active());
			if (entry.isIntersecting && current.restored && !current.error) void load(active());
		}, { rootMargin: '240px' });
		observer.observe(button);
	}
	queueMicrotask(restore);
}

const tabs = document.getElementById('info-tabs');
const list = document.getElementById('info-list');
const button = document.querySelector<HTMLButtonElement>('[data-more-button]');
const note = document.querySelector<HTMLElement>('[data-more-note]');
if (tabs && list && button && note) init(tabs, list, button, note);
