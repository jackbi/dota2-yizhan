---
handoff_schema: 1
updated_at: "2026-12-18T12:31:39+08:00"
updated_by: "Codex"
repo_root: "/Users/jiangwenbin/Documents/mine/hengran/hengran-dota2/site"
git_available: true
branch: "develop"
detached: false
recorded_head: "876b21e55410af5de31b3a81d99af1789be27057"
head_subject: "feat(events): 增加限时迷乱奇境攻略"
upstream: null
ahead: 0
behind: 0
worktree_dirty: true
dirty_code_files: ["docs/data-sources.md", "docs/events.md", "docs/replay.md"]
dirty_handoff_files: ["docs/handoff/CURRENT.md", "docs/handoff/STATE.md"]
code_worktree_fingerprint: "849d412cc5ef5c891d40d6e9ec49458cd48a2963ce01ecb4e3d10ddf7bb5b798"
---

# Project Handoff

## Objective

修复线上对局复盘 https://dota2.hiwenbin.com/replay/9151211959 在 STRATZ 返回 429 时整块不可用的问题；新增限时活动「迷乱奇境」攻略，并让活动页、首页入口和 sitemap 在到期后的下一次构建自动下线。

## Status

2026-12-18，`develop`，基于已发布 0.9.0 版本的 `95aef58`。两项代码改动已经完成并做了本地提交：`07edb53`（STRATZ 限流与复盘降级）、`876b21e`（迷乱奇境限时攻略）。当前工作区只剩文档与交接记录待提交。未推送远程，未部署生产，未创建新标签或 Release。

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

### 3. 验证结果

- `git diff --check` 通过。
- 全量检查通过，包含新增的 `scripts/stratzCooldown.check.ts`、`scripts/openDotaReview.check.ts`、`scripts/eventLifecycle.check.ts`，以及 `scripts/ssrCache.check.ts`、`scripts/matchAnalysis.check.ts`、`scripts/playerHeroes.check.ts` 的补充断言。沙箱内 `scripts/mcp.check.mjs` 的联网英雄对账按既有逻辑跳过，整体退出码为 0。
- `TOURNAMENTS_OFFLINE=1 /usr/local/bin/pnpm build --outDir ./node_modules/.preview-stratz3` 成功，耗时约 11.34 秒。构建报告：760 场（Liquipedia 系列 218、OpenDota 单局 542）；阵容匹配 172/218（78.9%），374 个小局（STRATZ 373）；完整系列 157 套、完整单局 542 场；缺数据为队伍未识别 27、未定位小局 17、赛制或比分冲突 2、明细待同步 0。Liquipedia 主快照仍是 2026-10-28 07:52 UTC 的旧快照。
- 最终代码联网构建（输出目录 `./node_modules/.preview-online3`）成功，耗时 3 分 3 秒；报告同样为 760 场、172/218（78.9%）、完整的 157 套系列与 542 场单局，没有出现构建期 429 告警。此前同一改动链的 `.preview-online2` 联网构建也成功（4 分 47 秒）。
- 确定性的 429 集成断言通过：模拟 STRATZ 返回 429 且带 `Retry-After: 120` 时只请求上游一次，不重试；随后请求 OpenDota 一次并返回 `source: opendota`，冷却期内重复访问与轨迹接口不再触碰 STRATZ。
- 本地预览（最终代码）请求 https://dota2.hiwenbin.com/replay/9151211959 ：HTTP 200，实际回退到 OpenDota，标题为 `Mongolia vs Venezuela · 对局复盘`，页面标出“OpenDota（降级）”，保留十名选手、29 分钟曲线、12 条建筑事件；不出现原始 `STRATZ 请求失败：HTTP 429`，不出现 IMP 表头，团队分隔行 `colspan="9"`，缺失三路时一血卡片为单列。
- 静态断言通过：https://dota2.hiwenbin.com/events/mili/ 、https://dota2.hiwenbin.com/news/220545/ 、https://dota2.hiwenbin.com/news/220546/ 均存在且本地 HTTP 200；首页有限时入口且保留分屏直播与 OB 大家庭；主导航不含直播或 OB；sitemap 包含该活动页；攻略页含官方未公布结束日期与 2027-01-18 编辑复核说明。

## Decisions

- 限流处理采用多层退让：降低构建占额、失败读旧缓存、STRATZ 不可用再降级到 OpenDota；不依赖单一根因。
- 降级数据必须保留真实缺失，不能把没有胜率、三路、IMP、眼位或轨迹写成均等值或零值。
- 活动攻略的生命周期写入数据登记和纯函数判断；官方结束与本站复核分开建模，复核截止不是官方活动结束时间。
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

- 限流与复盘：`src/lib/stratzRuntime.ts`、`src/lib/stratzCooldown.ts`、`src/lib/stratzQuota.ts`、`src/lib/stratzApi.ts`、`src/lib/ssrCache.ts`、`src/lib/matchReview.ts`、`src/lib/opendotaReview.ts`、`src/components/player/MatchReview.astro`、`src/components/player/MatchTable.astro`、`src/pages/replay/[id].astro`。
- 限时活动：`src/lib/eventLifecycle.ts`、`src/data/events.ts`、`src/pages/events/[slug].astro`、`src/components/events/MiliGuide.astro`、`src/pages/index.astro`。
- 测试：`scripts/stratzCooldown.check.ts`、`scripts/openDotaReview.check.ts`、`scripts/eventLifecycle.check.ts`、`scripts/ssrCache.check.ts`、`scripts/matchAnalysis.check.ts`。
- 文档：`docs/replay.md`、`docs/data-sources.md`、`docs/events.md`、`docs/handoff/CURRENT.md`、`docs/handoff/STATE.md`。

## Validation

- 见上方「验证结果」中的实际命令、构建报告、HTTP 200 响应、静态页面断言与 429 集成断言。
- 生产部署与线上 IAB 验收未执行，原因见「Risks And Blockers」与「Pending」。

## Knowledge Base References

None
