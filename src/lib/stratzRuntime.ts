import { STRATZ_RELAY_TOKEN, STRATZ_RELAY_URL, STRATZ_TOKEN } from 'astro:env/server';
import { pace } from './ssrCache';
import { createCooldown, retryAfterMs } from './stratzCooldown';
import { resolveStratzEndpoint } from './stratzEndpoint';
import { markStratzBuildRateLimited, stratzBuildRateLimited } from './stratzQuota';

/**
 * 运行时（SSR）访问 STRATZ 的公共底座：解析端点、发 GraphQL、5xx/挑战页重试与 429 熔断。
 *
 * 单独抽一层是因为运行时有**两个**互不相干的用途——个人战绩页（`stratzPlayer.ts`）
 * 和开黑页之外的队伍阵容（`stratzTeamForm.ts`）。两者共用的是「怎么把一次查询发出去、
 * 失败怎么分类」，不共用任何数据结构，所以这里只放前者。
 *
 * 用 STRATZ 而不是 OpenDota：限速是 8/秒 vs 60/分，运行时要按用户点击取数，
 * 宽的那档才扛得住。token 绑调用方 IP，而 Workers 的边缘出口会漂，所以生产上
 * 多半要配 `STRATZ_RELAY_URL` 走固定出口的中转（见 `stratzEndpoint.ts`）。
 */
const ENDPOINT = resolveStratzEndpoint({
	relayUrl: STRATZ_RELAY_URL,
	relayToken: STRATZ_RELAY_TOKEN,
	token: STRATZ_TOKEN,
});

export function stratzRuntimeConfigured(): boolean {
	return ENDPOINT.mode !== 'none';
}

/**
 * 「没接上 STRATZ」时给用户（与自部署的运维）看的那一句原因。
 *
 * 运行时与构建期用的是同一份端点判断，文案也得共用：只配了中转形态（`STRATZ_RELAY_URL`，
 * Worker 上推荐的那种）时写死「未配置 STRATZ_TOKEN」，运维照着那句话去补 token
 * 永远修不好——`ENDPOINT.problem` 知道到底缺哪一半。
 */
export function stratzConfigProblem(): string {
	return ENDPOINT.problem ?? '未配置 STRATZ_TOKEN 或 STRATZ_RELAY_URL';
}

/** 上游故障时抛错，调用方据此区分「取不到」与「这项数据本来就没有」。 */
export class StratzError extends Error {
	/**
	 * 上游按**额度/频率**拒了（429）。
	 *
	 * 单独标出来是因为它和"偶发失败"的处置相反：偶发失败重试就有，额度用完是**继续问只会更糟**。
	 * 批量取数的调用方（`playerHeroes`）据此把整批停掉，而不是把剩下几十个账号再问一遍。
	 */
	readonly rateLimited: boolean;

	/**
	 * 这个错误是不是**整批级**的：额度、出口 IP、中转口令、上游挂了——换了调用参数也一样失败。
	 *
	 * 与它相对的是"这一次请求的错"（GraphQL 报错就是这一类：可能只是某个账号的参数不对），
	 * 那种只该算这一位失败，不能让批量取数的调用方把剩下几十个人一起跳过——顺序是稳定的，
	 * 一停就可能每轮都卡在同一个人身上，后面的人永远拿不到新数据。
	 */
	readonly systemic: boolean;

	constructor(message: string, options: { rateLimited?: boolean; systemic?: boolean } = {}) {
		super(message);
		this.rateLimited = options.rateLimited ?? false;
		this.systemic = options.systemic ?? true;
	}
}

/**
 * 429 后整个实例一起冷静：一次限流不是某一个页面的错，继续让其它请求排队重试只会把
 * 同一份额度打得更空。冷却只在本 isolate 内生效，是保护层而非跨实例队列。
 */
const cooldown = createCooldown();

function coolingMessage(remainingMs: number): string {
	return `STRATZ 额度或频率限制（HTTP 429），约 ${Math.max(1, Math.ceil(remainingMs / 1000))} 秒后再试`;
}

/** 谁在调用 STRATZ。构建期命中 429 要同时停掉本轮其他入口，运行时只冷却当前 isolate。 */
export interface StratzGqlContext {
	phase?: 'runtime' | 'build';
}

interface GraphQLBody<T> {
	data?: T | null;
	errors?: unknown[];
}

function stoppedError(): StratzError | null {
	if (stratzBuildRateLimited()) {
		return new StratzError('STRATZ 额度或频率限制（HTTP 429），本轮构建已停止继续查询', { rateLimited: true });
	}
	const cooling = cooldown.remaining();
	return cooling > 0 ? new StratzError(coolingMessage(cooling), { rateLimited: true }) : null;
}

/**
 * 发一次 GraphQL。5xx 与挑战页最多重试三次，429 立即进入冷却并抛错——**不返回 null**，
 * 免得把上游故障当成「这个队伍不存在」缓存起来。
 */
export async function stratzGql<T>(
	document: string,
	variables: Record<string, unknown>,
	context: StratzGqlContext = {},
): Promise<T> {
	// 没配 token 也没配中转是「没开这个功能」，与请求失败不是一回事，交给调用方按未配置处理。
	if (ENDPOINT.mode === 'none') {
		throw new StratzError(stratzConfigProblem());
	}
	const initialStop = stoppedError();
	if (initialStop) throw initialStop;

	let lastError = '请求失败';
	/** 本轮是否因 429 熔断；它不是最后一次尝试的泛化状态，而是整批退让的标记。 */
	let lastRateLimited = false;
	for (let attempt = 0; attempt < 3; attempt += 1) {
		if (attempt > 0) await new Promise((resolve) => setTimeout(resolve, 400 * attempt));
		await pace();
		/*
		 * 并发请求可能在本次等待限速/退避时撞到 429，或由构建期另一条入口打开共享熔断。
		 * 真正 fetch 前必须重新检查，否则已经冷却的请求仍会继续消耗额度。
		 */
		const stopAfterWait = stoppedError();
		if (stopAfterWait) throw stopAfterWait;
		try {
			const res = await fetch(ENDPOINT.url, {
				method: 'POST',
				signal: AbortSignal.timeout(20_000),
				headers: ENDPOINT.headers,
				body: JSON.stringify({ query: document, variables }),
			});
			/*
			 * 429 不在一轮里重试：额度/频率限制不会因为 400ms 后重试一次就消失，连发三次
			 * 只会挤占构建与其它访客的同一份额度。记下冷却，后续请求直接走缓存或降级。
			 * 5xx 是偶发故障，保留重试；403 要读完 body 才能分辨原因（见下）。
			 */
			if (res.status === 429) {
				lastRateLimited = true;
				lastError = `HTTP ${res.status}`;
				cooldown.open(retryAfterMs(res.headers.get('retry-after')));
				if (context.phase === 'build') markStratzBuildRateLimited();
				break;
			}
			if (res.status >= 500) {
				lastRateLimited = false;
				lastError = `HTTP ${res.status}`;
				continue;
			}
			if (res.status === 403) {
				// 先读 body 再分类。STRATZ 对「换出口 IP」的拒绝是 403 + **纯文本**
				// （连 content-type 都没有），必须和同为 403 的 Cloudflare 挑战页分开：
				// 不特判的话页面上只剩一句「HTTP 403」，看不出该去改什么。
				const body = await res.text().catch(() => '');
				if (body.includes('different IP Addresses')) {
					throw new StratzError('STRATZ 拒绝了这个出口 IP：同一个 token 只能从固定 IP 调用，过一会儿重试可能恢复');
				}
				// 其余 403 一律按「可能短暂」重试：挑战页换着花样返回 HTML 与纯文本，只认
				// content-type 会把一部分挑战页当成硬失败。但重试耗尽的文案要保留原始状态码，
				// 不能统一说成挑战页——否则 token 失效这类硬失败会被描述成「稍后再试」。
				lastRateLimited = false;
				lastError = (res.headers.get('content-type') ?? '').includes('text/html') ? 'Cloudflare 挑战页' : `HTTP ${res.status}`;
				continue;
			}
			// 中转这一层自己拒绝：说明两边口令不一致，跟 STRATZ 无关，重试也没用。
			if (res.status === 401 && ENDPOINT.mode === 'relay') {
				throw new StratzError('STRATZ 中转拒绝了这次请求：STRATZ_RELAY_TOKEN 与中转机器上的 RELAY_TOKEN 不一致');
			}
			if (!res.ok) throw new StratzError(`STRATZ 返回 HTTP ${res.status}`);
			const body = (await res.json()) as GraphQLBody<T>;
			if (body.errors?.length) {
				// GraphQL 报错可能是这一个账号的参数问题，别当整批级（见 `systemic`）。
				throw new StratzError(`GraphQL 报错：${JSON.stringify(body.errors[0]).slice(0, 200)}`, { systemic: false });
			}
			if (!body.data) throw new StratzError('STRATZ 返回空数据');
			return body.data;
		} catch (error) {
			if (error instanceof StratzError) throw error;
			lastRateLimited = false;
			lastError = error instanceof Error ? error.message : String(error);
		}
	}
	if (lastRateLimited) {
		throw new StratzError(coolingMessage(cooldown.remaining() || 1000), { rateLimited: lastRateLimited });
	}
	throw new StratzError(`STRATZ 请求失败：${lastError}`, { rateLimited: lastRateLimited });
}

/** 构建期专用的 STRATZ 入口：429 同时停止 `stratzApi` 与其它构建期查询。 */
export function stratzBuildGql<T>(document: string, variables: Record<string, unknown>): Promise<T> {
	return stratzGql<T>(document, variables, { phase: 'build' });
}
