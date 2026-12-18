import type { HeroInfo } from './opendota';

/**
 * 对阵页的"小局"模型与纯逻辑。
 *
 * 日历上的一条是系列（BO3/BO5），而 Valve 的每个比赛 id 只对应其中一局，所以展示与
 * 取数是两个粒度。这里放前者——不碰网络、不碰缓存，只做"哪几局算一个系列""每局怎么按
 * 主客队摆"这类判断，好让 `scripts/matchSeries.check.ts` 直接钉住它们：
 * 这几处错了不会抛异常，只会安静地把某一局的数据挂到别的局上。
 *
 * 取数（队伍解析、候选、小局明细）在 `matchDraft.ts`。
 */

export interface MatchDraftHero {
	heroId: number;
	name: string;
	img: string;
	/** 0 = 主队，1 = 客队；已按队名对齐，不依赖天辉/夜魇。 */
	team: number;
}

export interface MatchDraftPlayer {
	heroId: number;
	heroName: string;
	heroImg: string;
	name: string;
	/** 是否属于日历上的主队。 */
	home: boolean;
	kills: number;
	deaths: number;
	assists: number;
}

/** 系列里的一局。 */
export interface MatchDraftGame {
	/**
	 * 在系列里是第几局，从 1 开始。它来自系列的小局清单，不是"有数据的局"里的次序：
	 * 中间某局取不到明细时会被跳过，后面几局的局号留在原位。
	 */
	ordinal: number;
	/** 该小局对应的 Valve 比赛 id，用于外链。 */
	matchId: number;
	startTime: number;
	/** 时长（秒）；拿不到时为 0。 */
	duration: number;
	/** 该局胜者，按主客队视角给出；未解析或取不到时为 null。 */
	winner: 'home' | 'away' | null;
	/** 明细来自哪个源，页面据此标注出处。 */
	source: 'stratz' | 'opendota';
	picks: MatchDraftHero[];
	bans: MatchDraftHero[];
	players: MatchDraftPlayer[];
}

/** 一个系列的全部小局，**按开始时间正序**——页面上的"第 1 局"就是 `games[0]`。 */
export interface MatchSeriesDraft {
	games: MatchDraftGame[];
	/** 这个系列已知有几局。可能大于 `games.length`：取不到明细的局不在 `games` 里，但位置要留着。 */
	total: number;
}

/** 两个源统一成同一份中间结构后再对齐主客队。 */
export interface NormalizedDraft {
	matchId: number;
	startTime: number;
	duration: number;
	radiantWin: boolean | null;
	radiantTeamId: number | null;
	direTeamId: number | null;
	source: MatchDraftGame['source'];
	picksBans: { heroId: number; isPick: boolean; order: number; isRadiant: boolean }[];
	players: { heroId: number; name: string; isRadiant: boolean; kills: number; deaths: number; assists: number }[];
}

/** 候选就是"这两支队伍在日历时间附近的比赛"，按时间接近度排序后交给调用方。 */
export interface Candidate {
	id: number;
	startTime: number;
	delta: number;
}

/**
 * 主客队对齐：把"天辉赢了"翻译成"主队赢了"。
 *
 * 天辉/夜魇与主客队是两回事（日历上的主队不一定在天辉），所以胜者要按队伍 id 换算，
 * 不能直接拿 radiantWin 去标记比分。
 */
export function winnerSide(radiantWin: boolean | null, homeIsRadiant: boolean): MatchDraftGame['winner'] {
	if (radiantWin === null) return null;
	return radiantWin === homeIsRadiant ? 'home' : 'away';
}

/**
 * 这一局是不是这两支队伍在打。
 *
 * 两个源的队名写法可能不同（NaVi / Natus Vincere），按名字比会误判，只能靠队伍 id。
 * 缺 id 的一侧一律判定为"不是"，免得把无关比赛并进系列。
 */
export function coversBothTeams(
	detail: Pick<NormalizedDraft, 'radiantTeamId' | 'direTeamId'>,
	homeTeamId: number,
	awayTeamId: number,
): boolean {
	const ids = new Set([detail.radiantTeamId, detail.direTeamId]);
	return homeTeamId !== awayTeamId && ids.has(homeTeamId) && ids.has(awayTeamId);
}

/**
 * 小局按开始时间正序。
 *
 * STRATZ 的 `series.matches` 是**倒序**给的（最新一局在最前），直接用会让页面上的
 * "第 1 局"变成决胜局；候选列表的顺序也没有保证。所以一律在这里排一次。
 */
export function byStartTime<T extends { startTime: number }>(games: T[]): T[] {
	return [...games].sort((a, b) => a.startTime - b.startTime);
}

/** 同一个系列里相邻两局的间隔通常不超过几小时，用它给"拿不到 series 关系"的情况兜底。 */
export const SERIES_WINDOW_SECONDS = 6 * 3600;

/**
 * 拿不到 STRATZ 的 series 关系时，从候选里圈出同一系列的小局：锚点前后
 * {@link SERIES_WINDOW_SECONDS} 以内的都算。返回候选本身（而不只是 id），
 * 调用方还要用它们的开始时间排顺序、算局号。
 *
 * 这条路径只在 STRATZ 不可用时走到，所以放宽到 6 小时；再宽（比如铺满 12 小时的候选窗口）
 * 就有把同一天两轮比赛并成一个系列的风险。
 */
export function seriesNearAnchor(candidates: Candidate[], anchor: Candidate, window = SERIES_WINDOW_SECONDS): Candidate[] {
	const byId = new Map<number, Candidate>([[anchor.id, anchor]]);
	for (const candidate of candidates) {
		if (Math.abs(candidate.startTime - anchor.startTime) <= window) byId.set(candidate.id, candidate);
	}
	return [...byId.values()];
}

/**
 * 中间结构 → 页面要的每局数据：BP 与选手都按日历的主客队分到 0 / 1 两侧。
 *
 * `homeIsRadiant` 由调用方用队伍 id 算出来（主队这一局在天辉还是夜魇），这里只做投影；
 * 一局既没有 BP 也没有选手时返回 null——没有内容的局不占页面位置。
 */
function toDraft(
	detail: NormalizedDraft,
	homeIsRadiant: boolean,
	heroes: Map<number, HeroInfo>,
): Omit<MatchDraftGame, 'ordinal'> | null {
	const sideOf = (isRadiant: boolean) => (isRadiant === homeIsRadiant ? 0 : 1);
	const heroOf = (heroId: number): HeroInfo => heroes.get(heroId) ?? { name: `英雄 #${heroId}`, img: '' };

	const picks: MatchDraftHero[] = [];
	const bans: MatchDraftHero[] = [];
	for (const entry of [...detail.picksBans].filter(entry => entry.heroId > 0).sort((a, b) => a.order - b.order)) {
		const hero = heroOf(entry.heroId);
		const item = { heroId: entry.heroId, name: hero.name, img: hero.img, team: sideOf(entry.isRadiant) };
		if (entry.isPick) picks.push(item);
		else bans.push(item);
	}

	const players = detail.players
		.filter((player) => player.heroId)
		.map((player) => {
			const hero = heroOf(player.heroId);
			return {
				heroId: player.heroId,
				heroName: hero.name,
				heroImg: hero.img,
				name: player.name || '匿名选手',
				home: sideOf(player.isRadiant) === 0,
				kills: player.kills,
				deaths: player.deaths,
				assists: player.assists,
			};
		})
		.sort((a, b) => Number(b.home) - Number(a.home) || b.kills - a.kills);

	if (picks.length === 0 && players.length === 0) return null;

	return {
		matchId: detail.matchId,
		startTime: detail.startTime,
		duration: detail.duration,
		winner: winnerSide(detail.radiantWin, homeIsRadiant),
		source: detail.source,
		picks,
		bans,
		players,
	};
}

/**
 * 按系列的**权威位次**把已取到明细的小局摆成页面数组。
 *
 * "第几局"来自 `ordered`（系列的小局清单，已按开始时间正序），不是过滤后的数组下标：
 * 中间某局取不到明细时会被跳过，但后面那几局的局号必须留在原位——否则三局系列缺了第 2 局，
 * 第 3 局会显示成"第 2 局"，读者又一次分不清自己看的是哪一局。
 */
export function toGames(
	ordered: { id: number }[],
	details: Map<number, NormalizedDraft>,
	homeTeamId: number | null,
	heroes: Map<number, HeroInfo>,
): MatchDraftGame[] {
	const games: MatchDraftGame[] = [];
	for (const [index, entry] of ordered.entries()) {
		const detail = details.get(entry.id);
		if (!detail) continue;
		const game = toDraft(detail, homeTeamId === null || detail.radiantTeamId === homeTeamId, heroes);
		if (game) games.push({ ...game, ordinal: index + 1 });
	}
	return games;
}

/** OpenDota 的单局赛程固定左侧天辉，不依赖队名索引。 */
export function directGameId(id: string): number | null {
	const raw = /^od-(?:live-)?(\d{8,12})$/.exec(id);
	return raw ? Number(raw[1]) || null : null;
}

export function draftQuality(d: NormalizedDraft): number {
	return d.players.filter(p => p.heroId > 0).length + d.picksBans.filter(p => p.heroId > 0 && p.isPick).length
		+ Math.min(14, d.picksBans.filter(p => p.heroId > 0 && !p.isPick).length) / 14;
}

/** 两个上游的原始明细统一按同一标准判断：时长、胜负、人数、挑选与禁用缺一不可。 */
export function draftFieldsComplete(d: Pick<NormalizedDraft, 'duration' | 'radiantWin' | 'players' | 'picksBans'>): boolean {
	return d.duration > 0 && d.radiantWin !== null &&
		d.players.filter(player => player.heroId > 0).length === 10 &&
		d.picksBans.filter(entry => entry.heroId > 0 && entry.isPick).length === 10 &&
		d.picksBans.filter(entry => entry.heroId > 0 && !entry.isPick).length >= 14;
}

/** 刚完赛的明细还在等上游解析，缩短重试间隔；超过 24 小时仍缺失的按普通缺口处理。 */
export const RECENT_INCOMPLETE_WINDOW_SECONDS = 24 * 3600;
export const RECENT_INCOMPLETE_TTL_SECONDS = 30 * 60;
export const INCOMPLETE_RETRY_TTL_SECONDS = 2 * 3600;

/**
 * 不完整明细的缓存时间。
 *
 * 刚结束的比赛经常先返回选手、过一阵才有 BP，30 分钟重查能及时接上解析结果；
 * 已经放了很久仍不完整的，多半是非 CM 或上游不会补，拉长到 2 小时避免每轮重建都白问。
 */
export function incompleteDetailTtlSeconds(startTime: number, duration: number, nowSeconds: number): number {
	const endedAt = startTime > 0 ? startTime + Math.max(0, duration) : 0;
	return endedAt > 0 && nowSeconds - endedAt < RECENT_INCOMPLETE_WINDOW_SECONDS
		? RECENT_INCOMPLETE_TTL_SECONDS
		: INCOMPLETE_RETRY_TTL_SECONDS;
}

export function gameComplete(game: MatchDraftGame): boolean {
	return game.duration > 0 && game.winner !== null &&
		game.players.length === 10 && game.players.every(player => player.heroId > 0) &&
		game.picks.length === 10 && game.picks.every(hero => hero.heroId > 0) &&
		game.bans.length >= 14 && game.bans.every(hero => hero.heroId > 0);
}

/**
 * 一个系列是否已经完整到可以跳过联网重查。
 *
 * 局数必须等于已知总局数，每局都要有 10 名选手、10 个英雄和至少 14 个禁用，并且胜负已解析。
 * 少任何一项都只代表“目前同步到这里”，不能当作最终结果永久缓存。
 */
export function isCompleteSeries(series: MatchSeriesDraft): boolean {
	if (series.total < 1 || series.games.length !== series.total) return false;
	const ordinals = new Set(series.games.map(game => game.ordinal));
	if (ordinals.size !== series.total || series.games.some(game => game.ordinal < 1 || game.ordinal > series.total)) return false;
	return series.games.every(gameComplete);
}

/**
 * 把新抓到的系列与旧缓存合并。
 *
 * 同一个小局优先采用字段更完整的一份；局号保留系列里的权威位次，不按数组下标重排。
 * 这样中间一局暂时缺明细时，后面的小局仍然叫“第 3 局”，不会错位成“第 2 局”。
 */
export function mergeSeriesDrafts(saved: MatchSeriesDraft, fresh: MatchSeriesDraft): MatchSeriesDraft {
	const savedById = new Map(saved.games.map(game => [game.matchId, game]));
	const freshOrdinals = new Set(fresh.games.map(game => game.ordinal));
	const merged = fresh.games.map(game => {
		const old = savedById.get(game.matchId);
		if (!old || old.ordinal !== game.ordinal) return game;
		const oldWeight = old.players.length + old.picks.length + old.bans.length;
		const freshWeight = game.players.length + game.picks.length + game.bans.length;
		const sameWinner = game.winner === null || old.winner === game.winner;
		if (oldWeight <= freshWeight || !sameWinner) return game;
		return { ...game, duration: old.duration > 0 ? old.duration : game.duration, winner: old.winner ?? game.winner,
			players: old.players, picks: old.picks, bans: old.bans };
	});
	// 只有旧缓存本身也在“部分同步”时，才保留它已知、且序号合法的缺失小局；完整旧结果与越界行不能复活。
	if (saved.total === fresh.total && saved.games.length < saved.total) {
		for (const old of saved.games) {
			if (!freshOrdinals.has(old.ordinal) && old.ordinal >= 1 && old.ordinal <= fresh.total) merged.push(old);
		}
	}
	return { games: merged.sort((a, b) => a.ordinal - b.ordinal || a.matchId - b.matchId), total: fresh.total };
}


/**
 * 找定位了系列，却不能把已收录小局当成这场比赛的情况。
 *
 * 典型例子：Liquipedia 与赛程比分是 BO3 1:2，但 STRATZ 的 series 返回 4 局完整有效比赛。
 * 宁可不展示，也不能把 4 局硬挂到一场 BO3 上；胜场超过日历比分同理。
 */
export function seriesConflicts(
	match: { bo?: number; status?: string; homeScore?: number | null; awayScore?: number | null },
	orderedLength: number,
	homeWins: number,
	awayWins: number,
): boolean {
	const completed = match.status === 'completed';
	const knownScore = completed && typeof match.homeScore === 'number' && typeof match.awayScore === 'number';
	const homeScore = knownScore ? match.homeScore! : 0;
	const awayScore = knownScore ? match.awayScore! : 0;
	const expected = homeScore + awayScore;
	if (knownScore && expected > 0) {
		if (homeWins > homeScore || awayWins > awayScore || orderedLength > expected) return true;
	}
	return !!match.bo && orderedLength > match.bo;
}
