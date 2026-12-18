---
handoff_schema: 1
updated_at: "2026-12-18T13:29:54+08:00"
updated_by: "Codex"
repo_root: "/Users/jiangwenbin/Documents/mine/hengran/hengran-dota2/site"
git_available: true
branch: "develop"
detached: false
recorded_head: "69dbec9aa99b03d01c54dcac5de24edeb71a5b93"
head_subject: "chore(release): 版本号定为 0.9.1"
upstream: null
ahead: 0
behind: 0
worktree_dirty: false
dirty_code_files: []
dirty_handoff_files: []
code_worktree_fingerprint: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
---

# Project Handoff

## Objective

修复线上对局复盘 https://dota2.hiwenbin.com/replay/9151211959 在 STRATZ 返回 429 时整块不可用的问题；新增限时活动「迷乱奇境」攻略，并让活动页、首页入口和 sitemap 在到期后的下一次构建自动下线。

## Status

2026-12-18，`develop`，最新代码提交 `69dbec9`（`chore(release): 版本号定为 0.9.1`）。STRATZ 429 降级、迷乱奇境限时攻略、两轮代码审查修复与文档已随 v0.9.1 推送到 `develop`、`main` 并创建 GitHub Release，生产工作流 `50230280652` 已成功部署，线上首页、活动攻略页、sitemap 与复盘页均已完成验收。代码工作区干净，本交接文档待随提交收口。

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

### 5. 版本发布与生产验收

- 版本提交 `69dbec9` 将根 `package.json` 与 `mcp/package.json` 更新为 0.9.1，已推送到 `develop` 和 `main`，并创建轻量标签 v0.9.1、GitHub Release https://github.com/jackbi/dota2-yizhan/releases/tag/v0.9.1 。
- 生产工作流 `50230280652` 成功完成（4 分 27 秒），Cloudflare Worker 当前版本 ID 为 `01ba5c14-11ee-427f-9ece-f75d88509be2`。
- 生产构建报告：17 个赛事、624 场（Liquipedia 系列 246、OpenDota 单局 378、进行中 0）；Liquipedia 主表仍不可用，继续标记为 2026-11-19 13:18 UTC 的过期快照；OpenDota 赛果 2026-12-18 04:48 UTC，90 天历史已完整接续。
- 生产阵容明细：Liquipedia 系列匹配 218/246（88.6%），514 个小局（其中 STRATZ 513）；另收录 378 场 OpenDota 单局；完整系列 206 套、完整单局 378 场；缺数据为队伍未识别 20、未定位小局 7、赛制或比分冲突 1、明细待同步 0。
- 线上 HTTP 检查：首页、https://dota2.hiwenbin.com/events/mili/ 、https://dota2.hiwenbin.com/sitemap-index.xml 、https://dota2.hiwenbin.com/sitemap-0.xml 、https://dota2.hiwenbin.com/replay/9151211959 均为 200；sitemap 已包含活动攻略页。复盘页 SSR 响应约 15.5 秒。
- Codex 站内浏览器截图验收：首页顶部有「限时 · 迷乱奇境攻略」入口，仍保留「分屏直播」与「OB 大家庭」，主导航没有直播或 OB；活动页完整渲染并写明「官方未公布结束日期」与 2027-01-18 复核截止；复盘 `9151211959` 标题为 Lebanon vs Indonesia，显示「共 10 名选手 · 数据来自 STRATZ」、选手明细、IMP、装备与经济经验列，不再出现「数据源暂时不可用」或 HTTP 429。

### 6. 验证结果

- `PNPM_CONFIG_VERIFY_DEPS_BEFORE_RUN=false /usr/local/bin/pnpm check` 通过，退出码 0；版本对账确认两边均为 0.9.1。沙箱内 `scripts/mcp.check.mjs` 的线上英雄表对账按既有逻辑跳过。
- `git diff --check` 通过。
- 离线构建成功：`TOURNAMENTS_OFFLINE=1 pnpm build --outDir ./node_modules/.preview-reviewfix`，耗时约 12.6 秒。报告为 760 场（Liquipedia 218、OpenDota 单局 542），阵容匹配 172/218（78.9%），374 个小局（STRATZ 373），完整系列 157 套、完整单局 542 场；缺数据为队伍未识别 27、未定位小局 17、赛制或比分冲突 2、明细待同步 0。生成的活动页面已确认展示登记表中的结束状态与 2027-01-18 复核截止。
- 联网构建成功：`pnpm build --outDir ./node_modules/.preview-reviewfix-online`，耗时 3 分 19 秒。比赛阵容与 BP 真实联网刷新完成，无 STRATZ 429 告警；Liquipedia 仍不可用并继续明确标记为过期缓存。生成的活动页同样通过日期输出检查。
- 发布版本离线构建成功：`TOURNAMENTS_OFFLINE=1 pnpm build --outDir ./node_modules/.preview-v091`，耗时约 12.8 秒，验证版本提交后仍可构建。
- 发布工作流内 `pnpm check`、Cloudflare 部署、百度推送与 IndexNow 步骤均执行完成。百度本轮配额耗尽，推送 0 条；IndexNow 新增推送 1 条并返回 HTTP 200。Reddit 两个版块本轮上游返回 429，页面继续使用缓存并记录告警。

## Decisions

- 限流处理采用多层退让：降低构建占额、失败读旧缓存、STRATZ 不可用再降级到 OpenDota；不依赖单一根因。
- 构建期入口必须显式声明 `phase = build`，收到 429 后同时触发进程内共享熔断；运行时只做 isolate 冷却。等待限速或退避后的请求在真正发起前重新检查状态，不依赖进入方法时的旧判断。
- 空响应不覆盖仍有效的旧复盘：仅在显式开启 `staleWhenNull` 且未超过 `staleMs` 时保留旧值。两个来源都故障时向上抛出真实错误，只有明确的 404/空对局才表示没有数据。
- 降级数据必须保留真实缺失，不能把没有胜率、三路、IMP、眼位或轨迹写成均等值或零值。
- OpenDota 曲线缺口直接截断，OpenDota 降级页的 AI 分析不得再请求 STRATZ 轨迹；两套来源不能在同一份分析里悄悄混用。
- 活动攻略的生命周期写入数据登记和纯函数判断；官方结束与本站复核分开建模，复核截止不是官方活动结束时间。
- 活动正文日期统一从路由传入的登记项读取；slug 到正文组件采用显式映射，缺正文时构建失败，不生成回首页的空壳活动页。
- 限时活动入口只放首页，不扩大主导航；直播与 OB 仍只在首页出现。
- 用户已明确授权本次推送、生产部署、版本号更新和 GitHub Release；后续发布仍需按仓库规范单独确认。

## Risks And Blockers

- 线上复盘 `9151211959` 本次直接返回了 STRATZ 正常数据，因此 OpenDota 降级横幅只通过自动断言和离线构建验证，未在生产部署后实际触发；STRATZ 运行时限流仍可能发生，需要继续观察。
- Liquipedia 当前仍限流或验证，线上/本地继续使用旧主赛程快照；当前缺数据为 20 场队伍未识别、7 场未定位小局、1 场赛制或比分冲突，需要后续数据恢复或维护，不能靠猜测消除。
- OpenDota 公共接口自身也有限流；若 STRATZ 与 OpenDota 同时不可用，复盘页会显示可读错误，已有 24 小时内缓存仍会兜底。运行时冷却只在当前 Workers isolate 内生效，不是跨实例全局配额控制。
- 生产构建观察到 Reddit r/DotA2 与 r/compDota2 返回 429，已退回过期缓存；百度普通收录配额耗尽，本轮推送 0 条，IndexNow 推送成功 1 条。
- 未执行真实模型调用，只验证了提示词、摘要来源标注与浏览器缓存版本切换。

## Pending

- 本次版本、标签、Release 与生产部署均已完成，无发布待办。
- 继续观察 STRATZ 运行时 429 与 OpenDota 降级触发情况，确认后续限额恢复或再次故障时仍能显示正确来源与缺失字段。
- Liquipedia 恢复后确认主赛程状态切换为新鲜或可用缓存，复查 20/7/1 场缺数是否下降；百度配额按日恢复情况继续观察。

## Next Steps

1. 后续内容改动继续在 `develop` 开发并运行 `pnpm check` 与构建；发布时按仓库流程同步 `main`、更新版本号和 Release。
2. 观察线上 9151211959 在 STRATZ 限流时的真实降级表现，如再次出现整页错误，优先检查 Worker 日志、缓存命中与冷却状态。
3. Liquipedia 恢复后确认主赛程状态切换为新鲜或可用缓存，复查 20/7/1 场缺数是否下降。

## Key Files

- 限流与复盘：`src/lib/stratzRuntime.ts`、`src/lib/stratzCooldown.ts`、`src/lib/stratzQuota.ts`、`src/lib/stratzApi.ts`、`src/lib/stratzPlayer.ts`、`src/lib/playerHeroes.ts`、`src/lib/obPlayers.ts`、`src/lib/ssrCache.ts`、`src/lib/matchReview.ts`、`src/lib/opendotaReview.ts`、`src/lib/matchReviewProjection.ts`、`src/scripts/matchAnalysis.ts`、`src/components/player/MatchReview.astro`、`src/components/player/MatchTable.astro`、`src/pages/replay/[id].astro`。
- 限时活动：`src/lib/eventLifecycle.ts`、`src/data/events.ts`、`src/pages/events/[slug].astro`、`src/components/events/MiliGuide.astro`、`src/pages/index.astro`。
- 测试：`scripts/stratzCooldown.check.ts`、`scripts/openDotaReview.check.ts`、`scripts/eventLifecycle.check.ts`、`scripts/ssrCache.check.ts`、`scripts/matchAnalysis.check.ts`。
- 文档：`docs/replay.md`、`docs/data-sources.md`、`docs/events.md`、`docs/handoff/CURRENT.md`、`docs/handoff/STATE.md`。

## Validation

- 见上方「验证结果」与「版本发布与生产验收」中的实际命令、离线与联网构建报告、GitHub Actions 结果、HTTP 与 Codex IAB 截图验收记录。
- 生产部署与线上 IAB 验收已完成；STRATZ 正常数据的复盘页已实际验收，OpenDota 降级分支仍只有自动断言与离线构建证据。

## Knowledge Base References

None
