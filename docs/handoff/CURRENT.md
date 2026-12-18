---
handoff_schema: 1
updated_at: "2026-12-18T13:07:26+08:00"
updated_by: "Codex"
repo_root: "/Users/jiangwenbin/Documents/mine/hengran/hengran-dota2/site"
git_available: true
branch: "develop"
detached: false
recorded_head: "79e4dff061e832f9227a9a3fd62d6db416eb0475"
head_subject: "fix(events): 修复活动攻略生命周期接线"
upstream: null
ahead: 0
behind: 0
worktree_dirty: true
dirty_code_files: ["docs/events.md", "docs/replay.md"]
dirty_handoff_files: ["docs/handoff/CURRENT.md", "docs/handoff/STATE.md"]
code_worktree_fingerprint: "2b663d4f5d577a02cbad699ba781c41e75bd707ac423f298057ff532b31d8659"
---

# Project Handoff

## Objective

修复线上对局复盘 https://dota2.hiwenbin.com/replay/9151211959 在 STRATZ 返回 429 时整块不可用的问题；新增限时活动「迷乱奇境」攻略，并让活动页、首页入口和 sitemap 在到期后的下一次构建自动下线。

## Status

2026-12-18，`develop`，基于已发布 0.9.0 版本的 `95aef58`。已本地提交 `07edb53`、`876b21e` 完成最初的 STRATZ 429 降级与迷乱奇境攻略，本轮代码审查后又提交 `8c20267`（限流竞态与降级数据口径）和 `79e4dff`（活动攻略生命周期接线）。当前只剩 `docs/events.md`、`docs/replay.md` 与交接文档待做本次文档提交，代码工作区没有未提交改动。未推送远程，未部署生产，未创建新标签或 Release。

## Completed

### 1. STRATZ 429 与复盘降级（`07edb53`）

- 运行时 `stratzGql` 对 429 不再重试，按 `Retry-After` 打开实例级冷却；头缺失时默认 60 秒，可解析范围限制在 1 秒到 5 分钟。5xx 与 Cloudflare 挑战页仍保留重试。
- 构建侧 `stratzApi` 请求间隔由 400ms 提高到 750ms。新增 `stratzQuota` 进程内共享标记，`stratzApi` 或 `stratzRuntime` 任一路径在本轮构建撞到 429，后续 STRATZ 查询直接停止，把额度留给访客。
- `ssrCache` 的 `cached` 支持可选 `staleMs`；复盘与轨迹失败时可回退同实例 24 小时内的旧值。STRATZ 缓存键升至 `review:v6`，OpenDota 降级结果短期缓存 5 分钟。
- 新增 `opendotaReview`，把 OpenDota 公开单局映射为同一份 `MatchReview`：保留十名选手、装备格、击杀死亡助攻、经济/经验曲线、塔与兵营存活数、推塔事件；胜率模型、三路结果、IMP、眼位和逐秒轨迹保持缺失，不补假值。
- 降级页明确标注 OpenDota 来源，外链切到 OpenDota；全员无 IMP 时隐藏整列并改为 9 列，三路缺失时只显示一血卡片；地图回放不出现虚假的轨迹按钮。
- AI 赛后分析提示词与摘要带入真实来源；OpenDota 降级时明确哪些字段看不到。浏览器分析缓存键升至 `d2s-match-ai-v4`。
- 轨迹接口（按 replay id 动态取轨迹的 API）在 429 时返回可读限流提示。

### 2. 迷乱奇境限时攻略（`876b21e`）

- 新增 https://dota2.hiwenbin.com/events/mili/ 攻略页与 `src/components/events/MiliGuide.astro`，正文覆盖玩法循环、阵容定位、纪念品与装备强化、木偶王与疯魔模式、12 月 15 日热修和来源说明；官方规则与 NGA 社区经验分开标注。
- `src/data/events.ts` 登记：`startsAt = 2026-12-03T00:00:00+08:00`；截至 2026-12-18 官方未公布 `officialEndsAt`，字段保持 `null`；`reviewBy = 2027-01-18T00:00:00+08:00`，这是本站编辑复核截止时间，不是官方结束日期。
- `src/lib/eventLifecycle.ts` 统一计算生命周期：上线前不可见，活动期可见；实际下线取 `officialEndsAt` 与 `reviewBy` 更早者；无效开始时间、无效复核截止或坏掉的官方结束时间都按失效配置直接下线。
- 路由与首页入口共用 `activeEvents(EVENTS)`，并由模块导出的 `EVENT_GUIDE_SLUGS` 过滤有正文的活动。`getStaticPaths()` 不依赖页面 frontmatter 局部常量，避免 Astro 预渲染隔离导致未定义。
- 首页顶部增加“限时 · 迷乱奇境攻略 →”，与版本入口并列；活动到期后的下一次构建会移除活动页、首页入口和 sitemap 条目。主导航不变，直播与 OB 仍只保留首页入口。

### 3. 代码审查修复（`8c20267`）

- `stratzRuntime` 增加显式 `phase = build` 上下文。批量选手英雄池、OB 资料等构建入口收到 429 时会同步打开 `stratzQuota` 共享熔断；运行时仍只做 isolate 冷却，不会永久污染 Worker 实例。
- `stratzRuntime` 与 `stratzApi` 在等待限速或退避之后、真正 `fetch()` 之前重新检查冷却与共享熔断，避免并发请求在另一个请求已触发 429 后继续消耗额度。
- `ssrCache` 新增 `staleWhenNull`。STRATZ 刷新返回空结果时，仍在 24 小时兜底窗口内的旧复盘与轨迹不会被 `null` 覆盖。OpenDota 同时故障时保留异常，不再把双源临时故障说成“没有复盘数据”。
- OpenDota 投影遇到经济或经验曲线的 `null` 时在缺口前截断，不再写成零差值。STRATZ 与 OpenDota 共用的位掩码计数和装备格归一移到 `src/lib/matchReviewProjection.ts`。
- OpenDota 降级页面点击 AI 分析时不再请求回放轨迹 API，避免冷却恢复或旧缓存命中后把 STRATZ 轨迹混入降级数据。

### 4. 活动生命周期审查修复（`79e4dff`）

- `src/components/events/MiliGuide.astro` 从路由 props 接收当前 `TimedEventGuide`。顶部结束状态、复核截止与底部时效说明统一读取 `officialEndsAt` 和 `reviewBy`，不在正文维护第二份日期。
- 活动动态路由使用 `EVENT_GUIDE_COMPONENTS` 做 slug 到正文组件的显式映射。白名单与正文映射不一致时构建期直接失败，不再生成静默重定向回首页的空壳地址。

### 5. 验证结果

- `pnpm check` 通过，退出码 0。新增或补充的断言覆盖 `staleWhenNull`、OpenDota 缺口曲线截断、降级页不取轨迹、构建期 429 phase 接线、活动正文动态日期与缺失正文失败关闭。沙箱内 `scripts/mcp.check.mjs` 的线上英雄表对账按既有逻辑跳过。
- `git diff --check` 通过。
- 离线构建成功：`TOURNAMENTS_OFFLINE=1 pnpm build --outDir ./node_modules/.preview-reviewfix`，耗时约 12.6 秒。报告为 760 场（Liquipedia 218、OpenDota 单局 542），阵容匹配 172/218（78.9%），374 个小局（STRATZ 373），完整系列 157 套、完整单局 542 场；缺数据为队伍未识别 27、未定位小局 17、赛制或比分冲突 2、明细待同步 0。生成的活动页面已确认展示登记表中的结束状态与 2027-01-18 复核截止。
- 联网构建成功：`pnpm build --outDir ./node_modules/.preview-reviewfix-online`，耗时 3 分 19 秒。比赛阵容与 BP 真实联网刷新完成，无 STRATZ 429 告警；Liquipedia 仍不可用并继续明确标记为过期缓存。生成的活动页同样通过日期输出检查。

## Decisions

- 限流处理采用多层退让：降低构建占额、失败读旧缓存、STRATZ 不可用再降级到 OpenDota；不依赖单一根因。
- 构建期入口必须显式声明 `phase = build`，收到 429 后同时触发进程内共享熔断；运行时只做 isolate 冷却。等待限速或退避后的请求在真正发起前重新检查状态，不依赖进入方法时的旧判断。
- 空响应不覆盖仍有效的旧复盘：仅在显式开启 `staleWhenNull` 且未超过 `staleMs` 时保留旧值。两个来源都故障时向上抛出真实错误，只有明确的 404/空对局才表示没有数据。
- 降级数据必须保留真实缺失，不能把没有胜率、三路、IMP、眼位或轨迹写成均等值或零值。
- OpenDota 曲线缺口直接截断，OpenDota 降级页的 AI 分析不得再请求 STRATZ 轨迹；两套来源不能在同一份分析里悄悄混用。
- 活动攻略的生命周期写入数据登记和纯函数判断；官方结束与本站复核分开建模，复核截止不是官方活动结束时间。
- 活动正文日期统一从路由传入的登记项读取；slug 到正文组件采用显式映射，缺正文时构建失败，不生成回首页的空壳活动页。
- 限时活动入口只放首页，不扩大主导航；直播与 OB 仍只在首页出现。
- 本轮只做本地提交，推送、生产部署、版本号和 Release 需要单独授权。

## Risks And Blockers

- 本轮没有使用 Codex IAB 做截图级视觉验收（先前浏览器工具初始化超时），页面结构和 HTTP 运行结果已通过静态与本地预览断言验证。
- 线上仍是 0.9.0 版本的旧构建；需推送并部署后，对局 9151211959 的降级处理与迷乱奇境活动页才会在生产生效。
- Liquipedia 当前仍限流或验证，线上/本地继续使用旧主赛程快照；27 场队伍未识别、17 场未定位小局、2 场赛制或比分冲突需要后续数据恢复或维护，不能靠猜测消除。
- OpenDota 公共接口自身也有限流；若 STRATZ 与 OpenDota 同时不可用，复盘页会显示可读错误，已有 24 小时内缓存仍会兜底。运行时冷却只在当前 Workers isolate 内生效，不是跨实例全局配额控制。
- 未执行真实模型调用，只验证了提示词、摘要来源标注与浏览器缓存版本切换。

## Pending

- 待用户授权后推送 `develop`，按仓库发布流程合并到 `main`、更新版本号、创建 GitHub Release 并触发生产部署。
- 部署后复验线上对局 9151211959、迷乱奇境活动页、首页限时入口、sitemap 和主导航，再观察 429 是否还会以整页错误出现。
- 继续观察 Liquipedia 恢复情况与缺数分类数量。

## Next Steps

1. 获得推送/发布授权后，先运行 `pnpm check` 和构建流水线，再推送 `develop` 与 `main`。
2. 通过现有 GitHub Actions 部署生产，打开线上对局 9151211959 验证 OpenDota 降级横幅或 STRATZ 正常数据，并检查迷乱奇境活动页的首页入口与 sitemap。
3. Liquipedia 恢复后确认主赛程状态切换为新鲜或可用缓存，复查 27/17/2 场缺数是否下降。

## Key Files

- 限流与复盘：`src/lib/stratzRuntime.ts`、`src/lib/stratzCooldown.ts`、`src/lib/stratzQuota.ts`、`src/lib/stratzApi.ts`、`src/lib/stratzPlayer.ts`、`src/lib/playerHeroes.ts`、`src/lib/obPlayers.ts`、`src/lib/ssrCache.ts`、`src/lib/matchReview.ts`、`src/lib/opendotaReview.ts`、`src/lib/matchReviewProjection.ts`、`src/scripts/matchAnalysis.ts`、`src/components/player/MatchReview.astro`、`src/components/player/MatchTable.astro`、`src/pages/replay/[id].astro`。
- 限时活动：`src/lib/eventLifecycle.ts`、`src/data/events.ts`、`src/pages/events/[slug].astro`、`src/components/events/MiliGuide.astro`、`src/pages/index.astro`。
- 测试：`scripts/stratzCooldown.check.ts`、`scripts/openDotaReview.check.ts`、`scripts/eventLifecycle.check.ts`、`scripts/ssrCache.check.ts`、`scripts/matchAnalysis.check.ts`。
- 文档：`docs/replay.md`、`docs/data-sources.md`、`docs/events.md`、`docs/handoff/CURRENT.md`、`docs/handoff/STATE.md`。

## Validation

- 见上方「验证结果」中的实际命令、离线与联网构建报告、页面输出检查；更早已完成的本地 HTTP 200 与降级页结构验证仍保留为历史记录。
- 生产部署与线上 IAB 验收未执行，原因见「Risks And Blockers」与「Pending」。

## Knowledge Base References

None
