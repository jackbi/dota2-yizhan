---
handoff_schema: 1
updated_at: "2026-12-18T11:15:15+08:00"
updated_by: "Codex"
repo_root: "/Users/jiangwenbin/Documents/mine/hengran/hengran-dota2/site"
git_available: true
branch: "develop"
detached: false
recorded_head: "3302ecb3f6f9d1272105ddaf27b74c4610e27143"
head_subject: "refactor(heroes): 解耦英雄趋势与网格筛选"
upstream: null
ahead: 0
behind: 0
worktree_dirty: true
dirty_code_files: ["docs/data-sources.md", "docs/deploy.md", "docs/draft.md"]
dirty_handoff_files: ["docs/handoff/CURRENT.md", "docs/handoff/STATE.md"]
code_worktree_fingerprint: "7be0fbe992236c9d77d6a5447986d3e537ebb7734f33520c7b341d3ad41b9c87"
---

# Project Handoff

## Objective

按用户要求修复上一轮 `code-review` 对全部未提交变更指出的 13 项问题，重点覆盖比赛历史续传、系列缓存可信度、开发模式预取、数据健康状态、阵容提示词口径、复盘渲染拆分与英雄趋势联动，然后重新验证并本地提交。

## Status

2026-12-18，`develop`。13 项修复已全部落地并验证，代码拆为本地提交 `f4e2fc3`（比赛数据与缓存）、`c7a780c`（阵容分析）、`3302ecb`（英雄趋势）。本交接文档与三份数据／部署／阵容说明随后作为文档提交。没有推送、部署或触发定时重建。上一里程碑为 `74fe7b0`，对应前三阶段改造已完成并已本地提交。

## Completed

### 1. 比赛历史、系列缓存与健康状态

- `src/lib/matchHistory.ts` 新增 `backfillHistory()`。未完成的最新连续片段由 `src/lib/opendota.ts` 暂存到 OpenDota 缓存目录的 pro-history-segment 文件，下一轮只在最新页或新翻页命中片段时并入，并从片段最老比赛 id 的游标继续向前翻；只有接上可信旧索引或真正到 90 天窗口边界才写完整历史并清除片段。缺口不拼接，失败、无效页、游标停滞与页数用尽分别记为 `fetch-failed / invalid-page / stalled / page-limit`。
- `getOpenDotaHistoryStatus()` 暴露 `complete / pagesFetched / resumeCursor / reason`；`src/lib/tournamentsApi.ts` 把 `historyComplete / historyPagesFetched / historyResumeCursor / historyReason` 写入 `.cache/health/tournaments.json`，未完整接续时形成告警。
- `src/lib/matchSeries.ts` 新增 `parseSeriesDraft()` 校验缓存结构与唯一性，并由 `readVerifiedGameIds()` 统一执行结构校验和日历冲突检查；赛事层不再直接读取 `match-series` 缓存。
- 完整度阈值收敛为 `draftFieldsSatisfied()`，OpenDota/STRATZ 原始明细与页面投影共用正时长、胜负、10 人、10 挑、至少 14 禁的规则。
- `mergeSeriesDrafts()` 在旧局号仍处本次核验的总局数范围内且新结果缺失时保留旧局，修复字段不完整的 3/3 缓存被一轮只返回 1 局的新结果裁残的问题；超过新 `total` 的旧局仍丢弃。
- OpenDota 与赛事组装统一使用 `src/lib/teamNames.ts`；MCP 因运行时边界保留独立实现，测试核对两边一致。
- 开发模式 `IS_DEV` 跳过集中预取 200 场，未缓存的 OpenDota 独立单局仍在列表里，详情按场加载；正式构建维持每轮最多 200 场，离线只读缓存。
- `calendarSourceState()` 让主赛程为空或使用种子兜底时，健康状态固定为 `empty`，并记录 `seedFallback: true`，不再误报为 `cache`。
- 删除 `src/lib/matchDraft.ts` 中未使用的 `misses` 计数。

### 2. 阵容分析提示词与复盘渲染

- `src/lib/draftPrompt.ts` 仅对 `reliable` 号位样本写“胜率 xx%”；缺失样本明确写“号位样本不足，使用中性估值 xx%（不代表实测胜率）”，避免模型把估值复述成实测数据。
- `src/scripts/draftBoard.ts` 把 `renderVerdict()` 的卡片 HTML 拆成 `renderVerdictRows / PositionEvidence / Score / Picks / LaneEdges / LanePartners / AiSection / Card` 等纯渲染函数，主函数只处理显隐和按钮状态，保留此前修复的 `const ai` 遮蔽回归断言。
- OpenDota 的 `recentGames()` 只保留缓存读写、状态上报和失败降级；分页与续传算法集中到纯函数 `backfillHistory()`，并由 `scripts/matchHistory.check.ts` 覆盖。

### 3. 英雄趋势数据解耦

- `src/components/HeroTrends.astro` 改为显式 Props `{ meta, heroes?: TrendHero[] }`，由 JSON 数据自行创建图片和链接，不再扫描 `#hero-grid`、读取内联 display 样式或调用 `cloneNode()`。
- `src/pages/heroes.astro` 传入英雄的 id、name、img、href，筛选时发出 `hero-filter-change` 事件携带可见 id；趋势组件据此更新行集，不再依赖另一个组件的卡片 DOM。

### 4. 回归检查与文档

- `scripts/matchHistory.check.ts` 新增跨轮续传、缺口隔离、无效分页与页数边界覆盖。
- `scripts/matchSeries.check.ts` 新增结构校验、残缺 3/3 保留、`total` 缩小、完整度阈值及 MCP 归一化一致性覆盖。
- `scripts/sourceState.check.ts` 覆盖种子兜底为 `empty`、历史未完整告警与开发模式预取接线。
- `scripts/draftPrompt.check.ts` 覆盖可靠／缺失样本两种文案；`scripts/draftPage.check.ts` 覆盖复盘渲染拆分与局部变量遮蔽。
- `scripts/heroTrend.check.ts` 覆盖显式 Props、可见 id 事件与禁止 DOM 扫描／克隆。
- 更新 `docs/data-sources.md`、`docs/deploy.md`、`docs/draft.md` 的口径、缓存说明与验证记录。

## Validation

- `pnpm check`：最终工作区完整运行通过（exit 0）。包含上述新增断言、全部既有检查与 MCP 检查。本环境无法访问线上英雄表，MCP 检查中“俗称表与真实英雄对账”按既有逻辑跳过并记录 `fetch failed`，其余 MCP 检查通过。
- `git diff --check`：代码提交前通过，文档修改后会再次运行。
- `TOURNAMENTS_OFFLINE=1 /usr/local/bin/pnpm build --outDir ./node_modules/.preview-review`：最终工作区成功（静态路由约 10 秒）。构建报告为 17 个赛事、757 场：Liquipedia 218、OpenDota 独立单局 539；172/218 个系列匹配（78.9%），374 个小局（STRATZ 373），完整系列 157、部分系列 15；OpenDota 独立单局 539 场全部完整；缺数 `team 27 / schedule 17 / conflict 2 / detail 0`。
- 构建产物核对：`node_modules/.preview-review/client/matches` 下 757 个详情页；`.cache/health/tournaments.json` 为 `state: "stale"`、`calendarAt: 2026-10-28T07:52:58.399Z`、`resultsAt: 2026-12-18T02:04:04.558Z`、`historyComplete: true`、`historyResumeCursor: null`、`seedFallback: false`，并带预期旧快照与 OpenDota 最新页过期告警。
- Codex IAB 对同一份改动的本地预览复验：英雄列表页属性筛选为智力／力量时英雄趋势表与可见网格均为 35／35、36／36 且集合一致；阵容分析页点击“分析双方阵容”后结果卡正常显示相对指数、可信度、号位证据、结构维度、限制说明及独立按需文字解读按钮；赛事列表分开显示旧快照时间与 OpenDota 赛果时间；OpenDota 单局详情页正确显示单局，Liquipedia 系列详情页正常，二者均无横向溢出；导航没有恢复直播／OB。

## Decisions

- 直播与 OB 只保留首页入口，不进入桌面或移动端主导航。
- Liquipedia 限流或验证时只保留真实过期快照并报警，不绕过限制，不用旧时间冒充新鲜。
- OpenDota 90 天历史索引跨轮保存连续片段，只在连续证据完整时并入主索引；35 天独立单局不冒充或重复计入系列战绩。
- 开发模式跳过集中预取，正式构建继续按每轮最多 200 场新增独立单局推进；种子兜底在健康记录中保持 `empty`。
- 系列缓存和已核验小局 id 必须走统一结构校验；残缺旧局只在当前核验系列范围内保留。
- 英雄趋势使用显式数据和事件联动，不能依赖另一组件的 DOM 结构与内联样式。
- 阵容相对指数不是胜率；缺失号位样本在页面与提示词中都不能写成实测胜率，模型文字解读保持按需点击。

## Risks And Blockers

- Liquipedia 仍处于限流／验证状态，本轮未取得新的 `fresh` 主赛程快照；当前 46 场 Liquipedia 系列未匹配（队伍未识别 27、未定位小局 17、赛制或比分冲突 2）是真实缺口，不能靠放宽核验消除。
- 本轮最终构建为离线构建；未执行新的联网全站构建、CI 预热或部署后回归。上一轮已有联网预热与本地缓存验证，不代表生产环境已经更新。
- MCP 的本轮线上英雄别名对账因网络不可达跳过了该子项；离线 MCP 契约检查通过。
- 未执行真实模型调用；本轮只验证提示词文本与客户端复盘渲染逻辑，真实模型输出质量仍需上线后按需确认。
- 未推送、未部署、未触发 CI 或定时重建，这些操作仍需用户单独授权。

## Pending

- 当前 13 项审查修复无待改代码；等待文档提交。
- Liquipedia 恢复后的实时刷新、线上持久缓存验证与发布后回归尚未执行。
- 推送、部署与 CI 触发尚未授权。

## Next Steps

1. 经用户批准后推送 `develop`，按仓库发布流程合并并通过生产构建缓存预热确认 757 场与独立单局明细稳定。
2. Liquipedia 恢复后执行联网构建，观察 `calendarState`、46 场未匹配系列与 OpenDota 小局归并是否收敛，并确认真实历史续传状态。
3. 部署后抽检赛事列表、OpenDota 单局详情、Liquipedia 系列详情、英雄属性筛选与阵容分析交互；若验证真实模型文字解读，需另行批准。

## Key Files

- 历史与缓存：`src/lib/matchHistory.ts`、`src/lib/opendota.ts`、`src/lib/matchSeries.ts`、`src/lib/matchDraft.ts`、`src/lib/tournamentsApi.ts`、`src/lib/dataHealth.ts`、`src/lib/teamNames.ts`。
- 阵容与英雄：`src/lib/draftPrompt.ts`、`src/scripts/draftBoard.ts`、`src/components/HeroTrends.astro`、`src/pages/heroes.astro`。
- 检查：`scripts/matchHistory.check.ts`、`scripts/matchSeries.check.ts`、`scripts/sourceState.check.ts`、`scripts/draftPrompt.check.ts`、`scripts/draftPage.check.ts`、`scripts/heroTrend.check.ts`、`scripts/mcp.check.mjs`。
- 文档：`docs/data-sources.md`、`docs/deploy.md`、`docs/draft.md`、`docs/handoff/CURRENT.md`、`docs/handoff/STATE.md`。

## Knowledge Base References

None
