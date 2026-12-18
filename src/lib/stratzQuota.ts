/**
 * 构建进程内共享的 STRATZ 熔断标记。
 *
 * 同一个静态构建里，赛事明细走 `stratzApi`，战队与 OB 页走 `stratzRuntime`。两套入口
 * 共用同一份 STRATZ 额度，所以任何一边收到 429，都必须让整轮构建停止继续询问上游；
 * 否则一边熔断、另一边还在发请求，仍会挤占线上访客的额度。
 *
 * Workers 的每个 isolate 有独立模块状态，运行时不会受构建机上的标记影响；真正跨请求
 * 的限流保护由 `stratzRuntime` 的实例冷却负责。
 */
let buildRateLimited = false;

export function markStratzBuildRateLimited(): void {
	buildRateLimited = true;
}

export function stratzBuildRateLimited(): boolean {
	return buildRateLimited;
}
