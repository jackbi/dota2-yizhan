import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
	DEFAULT_STRATZ_COOLDOWN_MS,
	MAX_STRATZ_COOLDOWN_MS,
	createCooldown,
	retryAfterMs,
} from '../src/lib/stratzCooldown.ts';
import { markStratzBuildRateLimited, stratzBuildRateLimited } from '../src/lib/stratzQuota.ts';

/**
 * STRATZ 429 的退让逻辑自检。
 *
 * 这里防的是“429 还继续重试”的旧行为：额度见底时每多问一次都在挤占同一 token 的访客额度。
 * 纯函数钉解析与冷却边界，源码断言钉运行时和构建期都真的接上。
 */

let cases = 0;
const ok = (label: string): void => {
	cases += 1;
	console.log(`  ✓ ${label}`);
};

assert.equal(retryAfterMs(null), DEFAULT_STRATZ_COOLDOWN_MS, '没有头时按一分钟');
assert.equal(retryAfterMs('  '), DEFAULT_STRATZ_COOLDOWN_MS, '空串同理');
assert.equal(retryAfterMs('5'), 5000, '标准秒数');
assert.equal(retryAfterMs('0'), 1000, '异常短值兜到一秒，避免无冷却');
assert.equal(retryAfterMs('99999'), MAX_STRATZ_COOLDOWN_MS, '过长冷却封顶五分钟，不能让整个实例长期失效');
assert.equal(retryAfterMs('not-a-date'), DEFAULT_STRATZ_COOLDOWN_MS, '坏日期按默认值');
{
	const now = Date.UTC(2026, 11, 18, 4, 0, 0);
	assert.equal(retryAfterMs(new Date(now + 30_000).toUTCString(), now), 30_000, 'HTTP 日期形态也要认');
	assert.equal(retryAfterMs(new Date(now - 30_000).toUTCString(), now), 1000, '过去日期至少冷静一秒，不产生负值');
}
ok('Retry-After：秒数、HTTP 日期、缺失与上下界');

{
	const cooldown = createCooldown();
	assert.equal(cooldown.remaining(1000), 0, '初始没有冷却');
	cooldown.open(5000, 1000);
	assert.equal(cooldown.remaining(1000), 5000);
	assert.equal(cooldown.remaining(3500), 2500);
	assert.equal(cooldown.remaining(6000), 0, '到点自动恢复');
	cooldown.open(8000, 10_000);
	cooldown.open(2000, 10_000);
	assert.equal(cooldown.remaining(10_000), 8000, '较短的新冷却不能把已有冷却缩短');
	cooldown.open(1000, 15_000);
	assert.equal(cooldown.remaining(15_000), 3000, '已有更长的冷却时，新冷却不能把它缩短');
}
ok('冷却状态机：延长不缩短、到点自动恢复');

assert.equal(stratzBuildRateLimited(), false, '初始不会误停构建期查询');
markStratzBuildRateLimited();
assert.equal(stratzBuildRateLimited(), true, '收到 429 后共享熔断标记保持到构建结束');
ok('构建期共享熔断标记');

{
	const runtime = readFileSync(new URL('../src/lib/stratzRuntime.ts', import.meta.url), 'utf8');
	assert.match(runtime, /const cooldown = createCooldown\(\)/, '运行时必须持有全局冷却');
	assert.match(
		runtime,
		/function stoppedError\(\): StratzError \| null \{[\s\S]{0,260}cooldown\.remaining\(\)[\s\S]{0,120}coolingMessage\(cooling\)/,
		'冷却期间直接失败，不再碰上游',
	);
	assert.match(runtime, /cooldown\.open\(retryAfterMs\(res\.headers\.get\('retry-after'\)\)\)/, '429 要按 Retry-After 打开冷却');
	assert.match(
		runtime,
		/await pace\(\);[\s\S]{0,260}const stopAfterWait = stoppedError\(\);[\s\S]{0,100}if \(stopAfterWait\) throw stopAfterWait;[\s\S]{0,160}fetch\(/,
		'等待限速或退避后要重新检查冷却，不能继续发出已受限的请求',
	);
	assert.match(
		runtime,
		/if \(res\.status === 429\) \{[\s\S]{0,240}if \(context\.phase === 'build'\) markStratzBuildRateLimited\(\);/,
		'构建期 runtime 入口命中 429 必须同步打开共享熔断',
	);
	assert.match(runtime, /if \(res\.status === 429\) \{[\s\S]{0,240}break;/, '429 必须立刻退出尝试循环');
	assert.doesNotMatch(runtime, /res\.status === 429 \|\| res\.status >= 500/, '429 不能再和 5xx 一起重试');
	assert.match(runtime, /lastRateLimited = true;/, '429 仍需标记为额度限制，供批量取数熔断');
	assert.match(runtime, /\{ rateLimited: lastRateLimited \}/, '最终抛错仍带额度标记');
	assert.match(runtime, /export function stratzBuildGql<T>/, '构建期入口要有显式的 phase=build 包装');

	const build = readFileSync(new URL('../src/lib/stratzApi.ts', import.meta.url), 'utf8');
	assert.match(build, /const MIN_INTERVAL_MS = 750;/, '构建期按 750ms 限速，为运行时留出同份额度');
	assert.match(build, /stratzBuildRateLimited\(\)/, '构建期查询前先检查共享熔断状态');
	assert.match(
		build,
		/await pace\(\);[\s\S]{0,180}if \(stratzBuildRateLimited\(\)\) return null;[\s\S]{0,180}fetch\(/,
		'构建期请求在等待限速之后也要重新检查共享熔断',
	);
	assert.match(
		build,
		/if \(res\.status === 429\) \{[\s\S]{0,160}markStratzBuildRateLimited\(\);[\s\S]{0,80}return null;/,
		'构建期撞到 429 立即停止本轮后续查询',
	);
	assert.match(runtime, /stratzBuildRateLimited\(\)/, '构建期的另一套运行时入口也要遵守同一个熔断状态');
	const heroes = readFileSync(new URL('../src/lib/playerHeroes.ts', import.meta.url), 'utf8');
	assert.match(heroes, /stratzBuildGql<\{ player:/, '批量选手英雄池是构建期入口，429 要触发共享熔断');
	const player = readFileSync(new URL('../src/lib/stratzPlayer.ts', import.meta.url), 'utf8');
	assert.match(player, /buildPhase \? stratzBuildGql : gql/, '共用选手查询要允许构建入口显式选择构建熔断语义');
	const ob = readFileSync(new URL('../src/lib/obPlayers.ts', import.meta.url), 'utf8');
	assert.match(ob, /loadPlayerProfile\(accountId, 1, \{ buildPhase: true \}\)/, 'OB 静态构建要声明自己的构建期身份');
	ok('接线：运行时冷却与构建期留量、熔断');
}

{
	const review = readFileSync(new URL('../src/lib/matchReview.ts', import.meta.url), 'utf8');
	assert.match(review, /fetchOpenDotaReview/, '复盘要接 OpenDota 降级');
	assert.match(review, /staleMs: REVIEW_STALE_MS, staleWhenNull: true/, '复盘与轨迹要允许空结果保留旧缓存');
	assert.match(review, /fallback\.error\) throw fallback\.error/, 'STRATZ 空结果后 OpenDota 故障也要抛错，不能伪装成没有数据');
	assert.match(review, /return \{ review: null, error \}/, '降级加载器要保留 OpenDota 的真实异常');
	assert.match(review, /source: 'stratz'/, '正常复盘要标 STRATZ 来源');
	assert.match(review, /review:v6:match/, '复盘新增来源字段后必须升缓存键');
	const api = readFileSync(new URL('../src/pages/api/replay/[id].ts', import.meta.url), 'utf8');
	assert.match(api, /error\.rateLimited[\s\S]{0,120}STRATZ 当前触发限流/, '轨迹接口 429 要给可读原因');
	ok('复盘：旧缓存、OpenDota 降级与轨迹提示');
}

console.log(`stratzCooldown 全部断言通过（${cases} 组）`);
