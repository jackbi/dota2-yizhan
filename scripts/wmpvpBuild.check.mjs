import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

// 真正执行构建期取数入口。只测列表映射无法捕获被兜底分支吞掉的异常。
const root = process.cwd();
const tmp = await mkdtemp(join(tmpdir(), 'wmpvp-test-'));
const original = globalThis.fetch;
try {
	const outfile = join(tmp, 'source.mjs');
	await build({ entryPoints: ['src/lib/wmpvpApi.ts'], outfile, platform: 'node', format: 'esm', bundle: true });
	process.chdir(tmp);
	delete process.env.TOURNAMENTS_OFFLINE;
	globalThis.fetch = async url => {
		switch (new URL(url).hostname) {
			case 'appengine.wmpvp.com':
				return Response.json({ result: [{ news: { newsId: 123, title: '测试', publishTime: 1796860800000 } }] });
			case 'appactivity.wmpvp.com':
				return Response.json({ result: { news: { content: '<p>测试正文</p><img src="https://cdn.wmpvp.com/appadmin/test.jpg">' } } });
			case 'cdn.wmpvp.com':
				return new Response(new Uint8Array([255,216,255,217]), { headers: { 'Content-Type': 'image/jpeg' } });
			default: throw new Error('意外上游');
		}
	};
	const api = await import(pathToFileURL(outfile).href);
	const [item] = await api.fetchWmpvpNews();
	assert.equal(item?.id, '123');
	assert.match(item.content, /测试正文/);
	assert.match(item.cover, /^\/wmpvp-images\//);
	assert.ok(item.content.includes(item.cover));
	console.log('完美世界构建期列表、正文及封面回退通过');
} finally {
	globalThis.fetch = original;
	process.chdir(root);
	await rm(tmp, { recursive: true, force: true });
}
