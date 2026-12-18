import path from 'node:path';
import { readCacheJson, writeCacheFile } from './buildCache';
import { reportSource, sourceState } from './dataHealth';
import type { PlayerHeroPool, PlayerMatchRow } from './heroPool';
import type { HeroPoolCache } from './heroPoolBatch';
import { HERO_POOL_CACHE_VERSION, batchStopReason, collectHeroPools } from './heroPoolBatch';
import { fetchPatchUpdates } from './patchesApi';
import { stratzBuildGql, stratzRuntimeConfigured } from './stratzRuntime';

/**
 * 选手的招牌英雄，**按版本统计**。
 *
 * ## 为什么非要带着版本
 *
 * 「擅长英雄」是跟版本走的：7.41 强势的是这几只，7.40 是那几只，跨版本平均出来的名单
 * 既不是他现在的水平，也不是他上个版本的——一个数字都不代表。所以这里的口径是
 * **当前版本内的比赛**，界面上的标签也是这么写的；样本不够才回退，而且回退之后标签跟着改
 * （和 `stratzTeamForm.ts` 那边对窗口的处理是同一条规矩：把窗口写进数据里，不假装还是窄窗口）。
 *
 * ## 数据从哪来
 *
 * STRATZ 的 `player.matches`。**它只给正式比赛**（`PRACTICE` + `CAPTAINS_MODE`），
 * 天梯对局不对外开放——显式要 `lobbyTypeIds: [7]` 会返回 0 场。所以样本比 dota2protracker
 * 那种「职业选手近 8 天天梯 + 官方赛」的做法薄，一位现役选手一个版本大约 20–50 场。
 *
 * 也因此**窗口不能只看本版本**：版本刚开两周、或者这支队这几周没打官方赛（实测 Team Liquid
 * 的选手最后一场官方赛是 8 月 22 日、Team Spirit 是 8 月 23 日），只看本版本就一个人都列不出来。
 * 回退到 90 天并如实标注，比空着或假装是本版本的数据都强。
 *
 * ## 为什么不用 `heroesPerformance`
 *
 * 那个字段只有 `take` 一个参数（问过 schema），**没有时间维度**，拿到的是职业生涯累计——
 * 正是这个功能要避开的东西。
 */

/** 一次取多少场。STRATZ 的 `take` 上限是 100（见 docs/player-profile.md）。 */
const POOL_TAKE = 100;
/** 回退窗口：本版本样本不够时看这么久的比赛。 */
const FALLBACK_WINDOW_DAYS = 90;
const CACHE_FILE = path.join(process.cwd(), '.cache', 'stratz', 'player-heroes.json');
/**
 * 缓存 24 小时。
 *
 * 这一条是**按额度定的、不是按新鲜度定的**：一位选手一个请求（见下），而名单里的人数是
 * 几十到几百，TTL 每缩短一次都是在乘这个人数。实测名单里 94 个账号，取 6 小时 = 每天
 * 4 轮 × 94 ≈ 376 次请求，取 24 小时 = 94 次；而招牌英雄本来就是按版本、按周看的名单，
 * 滞后一天在页面上看不出来（页面上那两个标签写的是口径，不是"几小时前抓的"）。
 *
 * 2026-09-30 复核：同一天里 `series-v2`（30 分钟 TTL，窗口内 50 来个系列）约 2.4k 次、
 * `team-matches`（1 小时）约 0.6k 次，比这一条高一个量级——要省额度先看那两条。
 */
const TTL_SECONDS = 24 * 3600;
const OFFLINE = process.env.TOURNAMENTS_OFFLINE === '1';

const POOL_DOCUMENT = `query PlayerHeroPool($id: Long!, $from: Long!) {
	player(steamAccountId: $id) {
		matches(request: { startDateTime: $from, take: ${POOL_TAKE}, playerList: SINGLE }) {
			startDateTime
			didRadiantWin
			players {
				steamAccountId
				isRadiant
				heroId
			}
		}
	}
}`;

interface RawPoolPlayer {
	steamAccountId?: number | null;
	isRadiant?: boolean | null;
	heroId?: number | null;
}

interface RawPoolMatch {
	startDateTime?: number | null;
	didRadiantWin?: boolean | null;
	players?: RawPoolPlayer[] | null;
}

async function readPoolCache(): Promise<HeroPoolCache> {
	const hit = await readCacheJson<HeroPoolCache>(CACHE_FILE, (value) => typeof value === 'object' && value !== null);
	if (!hit) return {};
	return Object.fromEntries(Object.entries(hit.value).filter(([, entry]) => entry?.v === HERO_POOL_CACHE_VERSION));
}

function writePoolCache(cache: HeroPoolCache): Promise<void> {
	return writeCacheFile(CACHE_FILE, JSON.stringify(cache));
}

/**
 * 当前版本：官方更新日志里最新的那一条。
 *
 * 拿不到就是**空版本 + 0 起点**——那不表示"版本从 1970 年开始"，而是"这一轮没有版本信息"：
 * 取数只取回退窗口，统计口径标成跨版本（`summarizeHeroPool` 里那条判据），页面上于是写
 * 「近 90 天」，而不是拼出一个空的「 版本」。
 */
async function currentPatch(): Promise<{ version: string; startTime: number }> {
	const updates = await fetchPatchUpdates().catch(() => []);
	const latest = updates[0];
	const startTime = latest ? Math.floor(Date.parse(`${latest.date}T00:00:00Z`) / 1000) : Number.NaN;
	return { version: latest?.version ?? '', startTime: Number.isFinite(startTime) ? startTime : 0 };
}

/** 把一场比赛的原始结构压成「这位选手的那一行」。 */
function toRow(match: RawPoolMatch, accountId: number): PlayerMatchRow | null {
	const startTime = Number(match.startDateTime) || 0;
	const me = match.players?.find((player) => player?.steamAccountId === accountId);
	if (!startTime || typeof me?.heroId !== 'number') return null;
	/*
	 * 胜负由 `didRadiantWin` 与 `isRadiant` 反推（与 `stratzPlayer.ts` 同一条规矩），
	 * 而且**先确认结果字段是布尔**：写成 `Boolean(...)` 比较的话，字段缺失时
	 * `Boolean(null)` 是 false，夜魇方的选手这一场会被记成胜场，英雄卡上的场次/胜场
	 * 与 `heroPool.ts` 的胜场排序就都被喂了脏数据。
	 */
	const win = typeof match.didRadiantWin === 'boolean' ? match.didRadiantWin === Boolean(me.isRadiant) : false;
	return { heroId: me.heroId, startTime, win };
}

/**
 * 一批选手的招牌英雄，键是账号 id。
 *
 * 一位选手一个请求（STRATZ 没有按名字批量查选手的字段，`players()` 一次又只让带 5 个），
 * 所以这里靠缓存把成本压下来：一轮构建里真正联网的只有缓存过期的那几位。
 *
 * 挑选与"什么时候停下"的判据在 `heroPoolBatch.ts`（纯函数、有自检），这里只负责三件跟
 * 环境有关的事：读缓存文件、把 STRATZ 的响应压成对局行、按结果写健康记录。
 */
export async function loadPlayerHeroPools(accountIds: number[]): Promise<Map<number, PlayerHeroPool>> {
	const wanted = [...new Set(accountIds.filter((id) => Number.isInteger(id) && id > 0))];
	if (wanted.length === 0) return new Map();
	if (!stratzRuntimeConfigured()) {
		await reportSource('player-heroes', '选手招牌英雄', 'empty', '没有配置 STRATZ token 或中转，这一块不展示');
		return new Map();
	}

	const patch = await currentPatch();
	const nowSec = Math.floor(Date.now() / 1000);
	/*
	 * 一次取够：既覆盖本版本，也覆盖回退窗口。版本比窗口还老时按版本起点取。
	 *
	 * 没有版本信息时（`patch.startTime` 是 0）只取窗口——照 `Math.min` 一路取下去会取到
	 * 1970 年，而那种情况本来就会被标成「近 90 天」（见 `summarizeHeroPool`），
	 * 取多了只是白拿一批用不上的对局。
	 */
	const windowStart = nowSec - FALLBACK_WINDOW_DAYS * 24 * 3600;
	const since = patch.startTime > 0 ? Math.min(patch.startTime, windowStart) : windowStart;

	const result = await collectHeroPools({
		accountIds: wanted,
		cache: await readPoolCache(),
		ttlMs: TTL_SECONDS * 1000,
		now: Date.now(),
		offline: OFFLINE,
		patch: { patchStart: patch.startTime, version: patch.version },
		/*
		 * 撞到限流/出口/上游这一类才整批停下（判据在 `batchStopReason`，有自检）。
		 * 单次请求自己的错（GraphQL 报错那类）只算这一位失败：顺序是稳定的，一停就可能
		 * 每轮都卡在同一个人身上，后面的人永远拿不到新数据。
		 */
		stopReason: batchStopReason,
		loadRows: async (accountId) => {
			const data = await stratzBuildGql<{ player: { matches?: RawPoolMatch[] | null } | null }>(POOL_DOCUMENT, {
				id: accountId,
				from: since,
			});
			return (data.player?.matches ?? [])
				.map((match) => toRow(match, accountId))
				.filter((row): row is PlayerMatchRow => row !== null);
		},
	});

	await writePoolCache(result.cache);
	const notes = [`${result.pools.size} / ${wanted.length} 位选手，口径 ${patch.version || '未知版本'}`];
	if (result.failed > 0) notes.push(`${result.failed} 位这轮没取到`);
	if (result.stoppedBy) notes.push(`撞到「${result.stoppedBy}」，剩下 ${result.skipped} 位这一轮没问`);
	await reportSource(
		'player-heroes',
		'选手招牌英雄',
		sourceState(result.fetched > 0, result.pools.size),
		notes.join('；'),
	);
	return result.pools;
}
