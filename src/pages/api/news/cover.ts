import type { APIRoute } from 'astro';
import { MAX_MORE_PAGE, wmpvpItems } from '../../../lib/listMore';

export const prerender = false;

export const GET: APIRoute = async ({ url }) => {
	const id = url.searchParams.get('id') ?? '';
	const page = Number(url.searchParams.get('page'));
	if (!/^\d{1,12}$/.test(id) || !Number.isInteger(page) || page < 1 || page > MAX_MORE_PAGE) {
		return new Response(null, { status: 400 });
	}
	try {
		const cover = (await wmpvpItems(page))?.find((row) => row.id === id)?.cover;
		if (!cover) return new Response(null, { status: 404 });
		const image = new URL(cover);
		if (image.origin !== 'https://cdn.wmpvp.com' || image.username || image.password) {
			return new Response(null, { status: 404 });
		}
		image.search = '?x-oss-process=image/resize,m_lfit,w_400/quality,q_80/format,webp';
		const response = await fetch(image, {
			headers: { Referer: 'https://news.wmpvp.com/' },
			redirect: 'error',
			signal: AbortSignal.timeout(8000),
		});
		const type = response.headers.get('content-type')?.split(';')[0] ?? '';
		if (response.ok && /^image\/(webp|jpeg|png|avif)$/.test(type)) {
			return new Response(response.body, { headers: {
				'Content-Type': type, 'X-Content-Type-Options': 'nosniff',
				'Cache-Control': 'public, max-age=86400', 'X-Robots-Tag': 'noindex',
			} });
		}
	} catch { /* 浏览器移除失效缩略图，保留标题。 */ }
	return new Response(null, { status: 502 });
};
