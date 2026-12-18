---
handoff_schema: 1
updated_at: "2026-12-18T10:35:26+08:00"
updated_by: "Codex"
repo_root: "/Users/jiangwenbin/Documents/mine/hengran/hengran-dota2/site"
git_available: true
branch: "develop"
detached: false
recorded_head: "56646ec5a7eb965434799dcccb446d06fee6dfea"
head_subject: "fix(matches): 补全赛程增量回补与缓存监控"
upstream: null
ahead: 0
behind: 0
worktree_dirty: true
dirty_code_files: ["docs/data-sources.md", "docs/deploy.md"]
dirty_handoff_files: ["docs/handoff/CURRENT.md", "docs/handoff/STATE.md"]
code_worktree_fingerprint: "161239538b09111a363ddd73afe06879344264bd79960d8b9be502a9b7e17641"
---

# Project Handoff

## Objective

按用户批准的三阶段顺序完成 DOTA2 驿站数据改造：先修复赛程更新与比赛明细缺失，再优化缓存、增量回补和回收策略，最后完善数据监控与异常提示，并完成自动化、构建和页面复验。

## Status

2026-12-18，`develop`。三阶段代码、测试和页面接线已本地提交为 `56646ec`；`docs/data-sources.md`、`docs/deploy.md` 与本交接文档随后作为文档提交。没有推送、部署或启用定时重建。上一里程碑为 `0e2724d`。

## Completed

### 1. 赛程更新与比赛缺失

- `src/lib/liquipediaApi.ts` 的赛程结果改为 `fresh / cache / stale / empty` 快照，保留真实最后成功时间 `at`。抓取失败或解析为空时不再冒充成功，也不整体升缓存版本丢掉其他有效旧数据；旧 v3 缓存缺 `gameIds` 时允许重抓补全。
- `src/lib/opendota.ts` 将最新 `https://api.opendota.com/api/proMatches` 页单独缓存 30 分钟，并暴露实际取得时间 `proFetchedAt`。历史索引从最新页连续向前翻，最多 20 页 / 每页 100 条，分页缓存 7 天，合并为滚动 90 天。
- `src/lib/matchHistory.ts` 增加 `HISTORY_VERSION = 2`。只有接上可信旧索引或真正到 90 天窗口边界才写完整历史与 `complete: true`；中途断链不会把残缺段写成完整缓存，旧版无版本 `complete` 标记不再信任。
- OpenDota 35 天内双方队名和正时长的赛果以 `od-<matchId>` 进入日历，独立单局比分固定为真实 `1:0`；页面标“单局”，实时接口的击杀数标“击杀”，不再把击杀当系列比分。
- `src/lib/calendarMerge.ts` 统一合并 Liquipedia 系列与 OpenDota 单局：系列去重保留更接近赛果或比分更完整的一份；小局只有双方队名、时间和唯一候选都核验通过才挂回系列，否则保留独立行。`match-series` 已核验的 Valve id 会随缓存继续去重，不覆盖系列比分与主客队。
- 战队系列胜负数只统计 Liquipedia 系列（`src/lib/tournamentIndex.ts`），不把 OpenDota 单局重复计入。
- `loadMatchDrafts` 集中预取单局明细，每轮最多为 200 场尚未缓存的 OpenDota 单局新增请求；已缓存单局与进行中比赛不占额度，剩余单局下轮继续。只有拿到明细的单局才进入最终日历，避免空详情页。STRATZ 节流按 150/分钟额度均摊为 400ms 起一次。

### 2. 缓存、完整性和回收

- `.cache/match-series/` 缓存升级为 `v3-<sha256>`，哈希覆盖比赛 id、赛事、队名、系列比分、`gameIds`、BO 与胜者；赛程修正后不会误吃旧系列缓存。
- 取消 `match-series` 的清理豁免，与其他非图片缓存同样按 180 天未写入由 `pruneCacheDirs` 回收；读取只认 v3，旧 v2 文件不会被命中。
- `src/lib/matchSeries.ts` 统一完整判据：正时长、胜负已解析、10 名有效英雄选手、10 个有效挑选、至少 14 个有效禁用，且系列总数与局号 `1` 到 `total` 一致；`heroId <= 0` 占位项被过滤。
- 两个上游的 TTL 都使用同一判据与分级：刚完赛 24 小时内不完整明细缓存 30 分钟，其余不完整明细缓存 2 小时；完整明细 OpenDota 长期保留、STRATZ 缓存 30 天。
- `fetchAnyDetail` 只有 STRATZ 满足完整判据才提前返回，否则同时取 OpenDota，再按完整度择优。`mergeSeriesDrafts` 不复活越界旧缓存，同一局新旧结果冲突时采信新结果；旧缓存仅在自身部分同步且总局数一致时补齐缺失局。
- `seriesConflicts` 不再把缺比分或 `0:0` 当成 `0:0` 冲突；明确比分时才核对胜场与总局数，BO 上限始终校验。
- `reportSource` 改用 `writeCacheFile` 原子写健康文件，避免并发留下半截 JSON。

### 3. 数据监控与页面提示

- `SourceState` 新增 `stale`，健康记录新增 `warning` 和 `metrics`。`astro.config.mjs` 汇总按 `empty → stale → cache → fresh` 排序，带警告或过期状态时输出 构建警告日志；GitHub Actions 下额外输出非阻断 `::warning title=…::…`，不发外部消息。
- `src/lib/dataHealth.ts` 写出的赛事健康记录 分别记录 Liquipedia 快照状态 / 时间、OpenDota 赛果时间、赛事 / 系列 / 单局 / 进行中数量与降级标记。
- `src/lib/dataHealth.ts` 写出的阵容健康记录 分别统计匹配系列覆盖率、完整与部分系列、完整单局、待回补单局及 `team / schedule / conflict / detail` 四类缺数原因；同一比赛重复读取不会重复计数，详情页读取也不覆盖聚合汇总。
- 新增 `src/components/DataFreshness.astro`，赛事列表、赛事详情和战队页分别展示 Liquipedia 赛程快照状态与 OpenDota 赛果时间，删除混合 `updatedAt` 与泛化的“实时数据源暂不可用”提示。
- `MatchRow` 与比赛详情页明确区分 Liquipedia 系列和 OpenDota 单局，单局不再显示 BO。

## Validation

- 独立拉取历史分页（19 页）与本地历史缓存逐 `match_id` 对比：两边均为 1,820 个唯一 id，缺失 0、多余 0，时间范围同为 `2026-09-19T07:00:37Z` 至 `2026-12-17T20:54:56Z`。
- `pnpm check`：通过（exit 0）。包含 `scripts/matchHistory.check.ts`、`scripts/matchSeries.check.ts`（完整性、TTL、合并、冲突、跨源日历边界）、`scripts/cachePrune.check.ts`、`scripts/sourceState.check.ts`（新增 stale / warning / match-series 回收接线断言）、全仓既有检查与 MCP 检查。
- `TOURNAMENTS_OFFLINE=1 /usr/local/bin/pnpm build --outDir ./node_modules/.preview-next`：通过（约 13 秒，30 个健康记录源）。报告 17 个赛事、757 行：Liquipedia 218 场匹配 172 场（78.9%），374 小局（STRATZ 373），完整系列 157、部分系列 15；OpenDota 独立单局 539 场且全部完整，待回补 0；缺数 `team 27 / schedule 17 / conflict 2 / detail 0`。
- 构建产物核对：比赛详情静态页共 757 页，日历 757 个 id 全部唯一，无缺失页面；377 个已核验小局 id 全部唯一。赛事聚合缓存记录 `calendarState=stale`、Liquipedia 快照 `2026-10-28T07:52:58.399Z`、OpenDota 赛果 `2026-12-18T02:04:04.558Z`。
- IAB（Codex 内置浏览器）复验本地预览：[赛事页](http://127.0.0.1:4387/tournaments/) 显示“赛程暂用旧快照，上次成功…”与独立 OpenDota 时间，近期赛果行标“单局”；[OpenDota 单局](http://127.0.0.1:4387/matches/od-9150850724/) 显示“已结束 单局”“单局（Valve 比赛）”，有 10 人英雄 / KDA、BP / 禁用与 STRATZ 来源，无 BO 徽章；[Liquipedia 系列](http://127.0.0.1:4387/matches/lp-1792940400-ovea-pibbles-corp/) 显示 BO3、“已同步 2 / 2 局”及第 1/2 局切换。
- 本轮两轮联网预热（使用 `.env` 的正常请求，不绕过任何限制）：第一轮 289.72 秒后收录 15 个赛事 / 604 行（LP 218、OD 386）、153 场单局待回补；第二轮 93.36 秒后 17 个赛事 / 757 行（LP 218、OD 539）、待回补 0。热缓存复跑约 6 秒。Liquipedia 上游仍限流并返回旧快照，未强行重抓。
- `git diff --check`：通过；最终文档改动后再次检查。

## Decisions

- 直播与 OB 只保留首页入口，不回到桌面或移动端主导航。
- Liquipedia 限流或验证时只保留真实过期快照并报警，不绕过限制，不用旧 `updatedAt` 伪装新鲜。
- OpenDota 35 天赛果展示窗口与 90 天匹配索引分开；Liquipedia 历史保留 90 天。独立单局是单局结果，不冒充或重复计入系列战绩。
- 缓存清理沿用 180 天 mtime 窗口；系列缓存纳入同一回收。首轮最多 200 场未缓存单局明细，宁可在后续构建分批补齐，也不一次生成大量空详情页。
- 阵容对比仍使用相对指数而非胜率，模型文字解读保持按需点击；本轮未改阵容分析口径。

## Risks And Blockers

- Liquipedia 仍处于限流 / 验证状态，没有完成一次真正的 `fresh` 在线抓取验收；需要上游恢复后再跑一轮联网构建，确认主赛程刷新、新赛事页补全与覆盖率变化。
- 当前 46 场 Liquipedia 系列未匹配：队伍未识别 27、未定位小局 17、比分 / 赛制冲突 2。它们是匹配或上游样本问题，不能靠伪造队名或放宽核验消掉。
- 生产 CI 若是全新缓存，第一轮只会新增最多 200 场 OpenDota 单局，其余显示为待回补；现有滚动缓存会跨轮续传。上线前需确认 CI 缓存恢复正常，或在受控预热轮次完成补齐；本轮只验证了本地缓存流程，没有触发 CI 重建。
- 未部署、未推送、未做生产环境回归；未执行真实模型调用。本机只读 Node 预览已停止。

## Pending

- Liquipedia 真实刷新与 46 场未匹配系列的后续收敛尚未完成，受上游限流影响。
- 生产构建缓存持久化、部署后回归与真实模型调用尚未验证。
- 推送、部署与 CI 预热均需用户另行授权，本轮没有执行。

## Next Steps

1. 用户批准后再提交到远程并按发布流程部署；发布后核对生产赛事列表、一个 OpenDota 单局和一条 Liquipedia 系列。
2. Liquipedia 恢复后运行联网构建，观察 `calendarState` 是否转为 `fresh` 或 `cache`、OpenDota 单局能否归并到新系列、是否仍保持 757 个以上唯一 id。
3. 如线上的构建缓存未持久化，连续运行两轮受控构建完成单局分批预热，再确认阵容健康记录里的 `deferred` 为 0。

## Key Files

- 日历与缓存：`src/lib/liquipediaApi.ts`、`src/lib/opendota.ts`、`src/lib/matchHistory.ts`、`src/lib/calendarMerge.ts`、`src/lib/tournamentsApi.ts`、`src/lib/dataHealth.ts`、`src/lib/cachePrune.ts`、`astro.config.mjs`。
- 系列与明细：`src/lib/matchDraft.ts`、`src/lib/matchSeries.ts`、`src/lib/stratzApi.ts`、`src/lib/tournamentIndex.ts`。
- 页面与组件：`src/components/DataFreshness.astro`、`src/components/MatchRow.astro`、`src/pages/tournaments.astro`、`src/pages/tournaments/[id].astro`、`src/pages/teams.astro`、`src/pages/matches/[id].astro`。
- 测试与文档：`scripts/matchHistory.check.ts`、`scripts/matchSeries.check.ts`、`scripts/sourceState.check.ts`、`scripts/cachePrune.check.ts`、`docs/data-sources.md`、`docs/deploy.md`、`docs/draft.md`。

## Knowledge Base References

None
