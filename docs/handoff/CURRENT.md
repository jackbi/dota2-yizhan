---
handoff_schema: 1
updated_at: "2026-12-18T11:52:07+08:00"
updated_by: "Codex"
repo_root: "/Users/jiangwenbin/Documents/mine/hengran/hengran-dota2/site"
git_available: true
branch: "develop"
detached: false
recorded_head: "bd8de1f50caa7c129b3ffc98c6c5fbdd4190313f"
head_subject: "chore(release): 版本号定为 0.9.0"
upstream: null
ahead: 0
behind: 0
worktree_dirty: false
dirty_code_files: []
dirty_handoff_files: ["docs/handoff/CURRENT.md", "docs/handoff/STATE.md"]
code_worktree_fingerprint: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
---

# Project Handoff

## Objective

在比赛数据、缓存监控、阵容分析、英雄趋势与站点改版完成后，发布 `v0.9.0`：升级版本号，推送 `develop` 与 `main`，创建标签和 GitHub Release，通过现有 GitHub Actions 部署到 Cloudflare，并复验线上页面。

## Status

2026-12-18，`develop`。`v0.9.0` 已发布并部署成功。版本提交为 `bd8de1f`，`main`、`develop` 与标签 `v0.9.0` 已推送到 GitHub；GitHub Release 已创建；生产部署工作流 `50217394102` 成功，线上运行的是 `bd8de1f` 的构建产物。发布后已用 Codex IAB 验收线上页面。本文档记录随后单独提交并同步到两个分支，不改变已部署代码与 `v0.9.0` 标签。

## Completed

### 1. 代码审查 13 项修复

- 比赛历史跨轮续传与缺口隔离、系列缓存结构校验与冲突判断、残缺旧局保留、统一队名归一与完整度判据、开发模式跳过集中预取、种子兜底状态修正均已完成，代码提交为 `f4e2fc3`。
- 阵容提示词区分可靠样本与缺失样本，复盘渲染拆成纯函数，代码提交为 `c7a780c`。
- 英雄趋势改为显式数据 Props 与可见 id 事件联动，代码提交为 `3302ecb`。
- 说明文档与交接记录提交为 `3aeb2f6`、`f514c02`。
- 本地完整检查、离线构建、交接检查与 IAB 本地复验均通过，详细历史口径见上一阶段记录与 `docs/data-sources.md`、`docs/draft.md`。

### 2. `v0.9.0` 版本与发布

- `package.json` 与 `mcp/package.json` 同步从 `0.8.0` 升级为 `0.9.0`，提交为 `bd8de1f`，消息为 `chore(release): 版本号定为 0.9.0`。
- `develop`、`main` 与标签 `v0.9.0` 均已推送，发布提交为 `bd8de1f`。
- GitHub Release 已创建，标题仅为 `v0.9.0`，说明按“新增 / 优化 / 修复 / 其他变更”整理，并附完整变更比较链接。
- Release 地址：https://github.com/jackbi/dota2-yizhan/releases/tag/v0.9.0
- 通过仓库现有的 `rebuild.yml` 手动触发生产构建与部署：https://github.com/jackbi/dota2-yizhan/actions/runs/50217394102
- 工作流全部步骤成功，耗时 14 分 29 秒；Cloudflare 上传 1895 个静态文件，Worker 版本 ID 为 `7b8a0cfd-946a-41b8-8e9b-c67f34348ebd`，启动时间 19ms；百度推送与 IndexNow 步骤也成功。

### 3. 生产构建数据

- 线上构建恢复并合并了 CI 滚动缓存，赛事日历为 16 个赛事、612 场：Liquipedia 系列 246 场、OpenDota 单局 366 场、进行中 3 场。
- OpenDota 90 天历史状态为已完整接续；Liquipedia 快照为 `2026-11-19T13:18:00Z`，状态 `stale`，本次没有取得新的主赛程快照。
- 比赛阵容与 BP 为联网抓取：系列匹配 218/246（88.6%），514 个小局，其中 STRATZ 513；完整系列 206 套；另收录 OpenDota 单局 366 场且全部完整。
- 线上构建仍有 27 场 OpenDota 单局等待后续构建回补；缺数分类为 `team 20 / schedule 7 / conflict 1 / detail 3`。这些计数已进入健康告警，不是页面静默空白。
- Cloudflare 部署成功，生产域名 `https://dota2.hiwenbin.com` 已返回新版本页面。

### 4. 线上 IAB 验收

- 首页采用新版版式：上方保留分屏直播与 OB 大家庭入口，主导航仅有首页、开黑房间、资讯、赛事、战队、阵容分析、版本、英雄、装备九项；首屏出现官方资讯、社区热议、赛程与赛果、周胜率趋势和在线人数；官方资讯首条为新英雄贝格至友。
- 英雄页显示 128 位英雄，英雄 id 150 存在并链接到 `/heroes/150/`；新英雄详情页标题为“贝格至友 · 英雄资料 · DOTA2 驿站”，页面无横向溢出。
- 英雄趋势视图默认显示胜率、周变化、出场、出场占比、禁用占比及段位／位置／最少场次筛选。切换到智力筛选并选“不限场次”后，英雄图鉴可见 35 位，趋势表同时为 35 行；筛选为“至少 2000 场”时趋势表按样本门槛显示 33 行，符合预期。
- 阵容分析默认进入“阵容对比”页签。线上录入双方共十名英雄后，“分析双方阵容”按钮解锁；点击后正常展示相对指数、可信度、号位样本、对位覆盖与限制说明。本次线上结果为相对指数 50:50、可信度中、号位样本 6/10（11,498 场）、对位覆盖 10/25（3,758 场），缺失号位显示“胜率样本不足”，文字解读保持主动点击。
- 资讯页官方新闻图片正常加载；切到“完美世界 20”后前八个封面均加载成功，自然宽度 702–1053px；打开首条完美世界资讯详情，标题为“ESL中国区挑战赛S4将于12月26日在上海市长宁区举办”，正文三张图片均加载成功（945 / 1080 / 1080px）。
- 赛事页显示“赛程暂用旧快照，上次成功 2026.11.19 21:18”与独立的“OpenDota 赛果于 2026.12.18 11:28”，区分来源和新鲜度；列表包含进行中与完赛的 OpenDota 单局和赛事入口。
- 比赛详情 `/matches/od-9150850724/` 正常显示 PuckChamp vs Yellow Submarine、“单局（Valve 比赛）”、OpenDota / STRATZ 来源、禁用英雄和已加载的队标图片，页面无横向溢出。

## Decisions

- 直播与 OB 只保留首页入口，不进入桌面或移动端主导航。
- Liquipedia 限流或验证时只保留真实旧快照并告警，不绕过限制，也不用混合时间冒充新鲜。
- 版本号采用 `0.9.0` 标识本次比赛数据、阵容分析、英雄趋势与首页改版；根包与 MCP 包版本保持一致。
- 发布通过仓库既有 GitHub Actions 工作流执行，保留 `.cache` 滚动恢复、完整检查、Cloudflare 部署和搜索推送，不在本地绕过流水线。
- GitHub Release 只写面向读者的变更清单，标题只写版本号，末尾附完整变更比较链接。
- 历史缺口与待回补单局允许跨构建继续收敛，但必须在健康记录和构建告警中明确数量。

## Risks And Blockers

- Liquipedia 仍处于限流或验证状态，线上仍使用 2026-11-19 的旧快照；无法保证主赛程与全部 Liquipedia 系列覆盖在下一轮自动恢复，需要等上游恢复后观察。
- 线上本次构建尚有 27 场 OpenDota 单局等待后续构建回补，另有 20 场队伍未识别、7 场未定位小局、1 场赛制或比分冲突、3 场明细待同步；后续定时运行应逐步收敛，但不能靠放宽匹配或编造数据消除。
- 本次未点击“生成文字解读（可选）”，未执行真实模型调用；只验证了结果卡与按需按钮正常出现。
- GitHub Actions 出现 Node.js 20 action 弃用提示（checkout / cache / setup-node / pnpm / wrangler action 被强制运行在 Node 24），本次部署成功，后续应安排升级 action 主版本。
- 工作流默认推高缓存键，但仓库 `.cache` 的长期持久化仍取决于 GitHub Actions 缓存服务；若缓存被淘汰，下一轮会按设计进入分批回补。

## Pending

- 当前发布任务无待完成代码。
- 观察后续定时构建能否把 27 场待回补单局与 3 场明细待同步继续收敛。
- Liquipedia 恢复后确认主赛程转为 `fresh` 或可用缓存，并检查未匹配系列是否减少。
- 可选：另行验证真实模型文字解读，以及升级工作流中的 Node 20 actions。

## Next Steps

1. 让 Cloudflare Cron 按每 30 分钟触发常规重建，查看后续健康告警中的待回补和未匹配数量是否下降。
2. Liquipedia 恢复后抽检赛事页快照时间与匹配覆盖率，确认 246 场系列与 OpenDota 单局的归并情况。
3. 安排依赖维护任务，将工作流 action 升级到支持 Node 24 的版本，避免未来强制迁移失效。

## Key Files

- 发布与版本：`package.json`、`mcp/package.json`、`.github/workflows/rebuild.yml`、`wrangler.jsonc`。
- 数据与缓存：`src/lib/matchHistory.ts`、`src/lib/opendota.ts`、`src/lib/matchSeries.ts`、`src/lib/matchDraft.ts`、`src/lib/tournamentsApi.ts`、`src/lib/dataHealth.ts`、`src/lib/teamNames.ts`。
- 阵容与英雄：`src/lib/draftPrompt.ts`、`src/scripts/draftBoard.ts`、`src/components/HeroTrends.astro`、`src/pages/heroes.astro`。
- 文档：`docs/data-sources.md`、`docs/deploy.md`、`docs/draft.md`、`docs/handoff/CURRENT.md`、`docs/handoff/STATE.md`。

## Knowledge Base References

None

## Validation

- 发布前完成代码检查、离线构建、交接检查与本地浏览器复验；`pnpm check` 与 `git diff --check` 均通过。
- GitHub Actions 生产部署工作流 `50217394102` 的全部步骤成功，线上 Worker 已切换到发布提交 `bd8de1f` 的构建产物。
- 已在 Codex IAB 打开生产域名并检查首页、英雄列表与新英雄详情、阵容分析、资讯列表与详情、赛事页和一场 OpenDota 单局详情；页面数据、图片、筛选与交互正常，未出现横向溢出。
- 真实模型文字解读保持未调用；发布后没有重新执行 Liquipedia 抓取。
