---
handoff_schema: 1
updated_at: "2026-12-18T16:28:00+08:00"
updated_by: "Codex"
repo_root: "/Users/jiangwenbin/Documents/mine/hengran/hengran-dota2/site"
git_available: true
branch: "develop"
detached: false
recorded_head: "21c115eaf9d75bdbaf859d089f329ddf89ec7209"
head_subject: "feat(events): 补充迷乱奇境强度梯队与完整图鉴"
upstream: null
ahead: 0
behind: 0
worktree_dirty: true
dirty_code_files: ["NOTICE", "docs/events.md"]
dirty_handoff_files: ["docs/handoff/CURRENT.md", "docs/handoff/STATE.md"]
code_worktree_fingerprint: "d69e3681099be81424d10f2dc7ff827fb2003351cc61eaa8fb683714458b4751"
---

# Project Handoff

## Objective

重构迷乱奇境攻略：把“版本强度梯队”和 Steam 全服通关表现拆开，补齐 31 位英雄的完整古董池、纪念品池、纪念品强化与通用物品强化，并保持页面可快速按图扫读。

## Status

2026-12-18，`develop`，功能提交 `21c115e`，位于 `9806a86`（v0.9.2 发布交接）之后。功能、生成数据、图鉴图标与自检已完成并提交；`docs/events.md`、`NOTICE` 和本交接的文档更新待随下一次本地提交落盘。尚未推送、部署、改版本号或创建新 Release。

## Completed

### 1. 数据与口径

- Steam 全服样本继续使用 `scripts/fixtures/midway-meta-stats-2026-12-18.json`，没有更换统计快照。样本为 5,000 局、19,995 人次、7,739 个通关人次、1,935 局通关，整体通关率 38.7%。
- 通关率、出场率、核心装携带率只进入“全服通关表现”和参考徽章，不再用来自动切“夯 → 拉”。
- `src/data/miliGuideStrength.ts` 新增人工版本强度梯队、复核日期、判断依据和 31 位英雄逐位说明。当前分为夯 6、强 7、稳 9、弱 6、拉 3，同档不分先后。它明确标为本站 2026-12-18 编辑判断，综合高难机制、成型速度、生存容错、12 月 15–17 日热修与公开高难构筑。
- `scripts/fixtures/midway-tujian-2026-12-17.json` 固化玩家图鉴快照，记录日期 2026-12-17、客户端版本 7038、31 位英雄、25 件古董、186 件纪念品、569 个英雄强化与 5 项通用物品强化。
- 31 位英雄的古董池全部来自静态映射，每位 11–16 件，并集覆盖全部 25 件古董。纪念品池区分英雄池与扩展池。
- 纪念品和强化的选取率来自 1,745 条难 5+ 公开胜利构筑，是带入构筑的比例，不是单件胜率。四档数值中的 `0` / `0%` 显示为 `—`，没有样本的通用强化显示“暂无样本”。
- 熊战士旧统计键 `ursa_fury_swipes_dc_bonus_reset_time` 只通过一条显式别名映射到 `item_dark_carnival_affix_ursa_fury_swipes_dc_max_swipe_stack`，不恢复模糊前缀匹配。

### 2. 页面与交互

- `src/data/miliGuideData.ts` 由 `scripts/buildMiliGuideData.ts` 从两份 fixture 确定性生成。
- `src/components/events/MiliGuide.astro` 重写为图片化页面，包含五档英雄梯队、25 件古董总览、31 行英雄古董池、难 5+ 前 12 件纪念品、按英雄切换的纪念品与强化面板、5 项通用物品强化、独立的全服表现区、核心出装和原有玩法内容。
- `src/components/events/MiliSouvenirCard.astro` 与 `src/components/events/MiliUpgradeRows.astro` 统一渲染四档强化。默认热门纪念品卡最多展示前 6 行强化，完整条目展示全部行。
- `src/scripts/miliSouvenirBrowser.ts` 提供英雄 tab 点击与左右方向键、roving `tabIndex`、面板 `aria-labelledby`，以及完整 186 件纪念品图鉴的名称搜索和详情展开。
- 25 张古董图标位于 `public/events/mili/antiques/`（约 100 KB），186 张纪念品图标位于 `public/events/mili/souvenirs/`（约 760 KB），均为本地 WebP。纪念品字典只内嵌一次，避免 31 位英雄重复携带完整强化 JSON。
- `docs/events.md` 与 `NOTICE` 已写入人工梯队、图鉴数据、图片托管和第三方归属口径，等待本轮文档提交。图鉴资料与图标不声明适用 MIT 或 Apache-2.0；Onyu 聚合统计仍保留 MIT 声明。

### 3. 生命周期与长期约束

- 活动登记继续由 `src/data/events.ts` 与 `src/lib/eventLifecycle.ts` 控制。当前官方结束日期为 `null`，本站复核截止仍为 2027-01-18 00:00（UTC+8）。
- 直播与 OB 只保留首页入口，没有加入主导航。
- 本功能提交没有改变版本号，也没有改动 v0.9.2 标签或生产部署。

## Decisions

- 版本强度梯队是人工编辑判断，不按通关率阈值自动分桶，也不称为官方榜。Steam 通关率保留为独立事实区，读者可以同时看到热度和熟练度影响。
- 古董池、纪念品池和强化数值以固定日期的玩家图鉴快照为准；每次热修或池子变化后重新核对 fixture、生成文件和自检，不把快照描述成实时接口。
- 用户可见的四档强化使用「普通 / 罕见 / 稀有 / 传说」顺序，`0` 与 `0%` 表示该档没有数值，统一显示为破折号。
- 活动内容继续受 `reviewBy` 生命周期约束。过期或热修改动足以作废主要结论时，更新数据或提前把复核截止改到当前时间之前。

## Risks And Blockers

- 人工梯队会随着热修、纪念品改动和高难实践变化。当前判断日期为 2026-12-18，没有自动调权逻辑，需要在后续版本节点人工复核。
- `https://miluantujian.com/` 是玩家非官方资料，上游可能修订名称、强化数值或图标。本地快照与图片已固定，更新快照前不得删除 `NOTICE` 中的来源与权利说明。
- 当前工作区只剩 `NOTICE`、`docs/events.md` 与交接文档的本地提交，功能代码已经是 `21c115e`。
- 直接执行 /usr/local/bin/pnpm check 时，pnpm 11.25 的依赖状态检查会尝试访问内部 npm registry 并因网络隔离失败。使用 --config.verify-deps-before-run=false 后同一检查链全部通过；本轮未改依赖。
- 离线全量构建仍报告既有赛事数据告警。本次日志为 Liquipedia 主表旧快照 2026-10-28，已匹配 172 / 218 个系列（78.9%），374 个小局，另有 542 场 OpenDota 单局；未识别队伍 27、未定位小局 17、赛制或比分冲突 2。它们与本轮迷乱奇境改动无关，继续按原数据监控跟进。

## Pending

- 提交 `docs/events.md`、`NOTICE`、`CURRENT.md` 与 `STATE.md` 的文档更新。
- 推送、发布和更新版本号需要后续明确授权，本轮未执行。

## Next Steps

1. 完成并检查本轮文档提交，确认 `git status` 干净且本地 `develop` 领先已记录的 v0.9.2 发布线。
2. 获得推送和发布授权后，再决定是否把本活动改版纳入下一版本；发布前重新测一次目标环境，不使用旧 v0.9.2 标签覆盖。
3. 后续遇到 12 月热修、新英雄加入活动或活动结束日期公布时，先更新两份 fixture 与人工梯队，再重新生成并运行 `scripts/miliGuide.check.ts`。

## Key Files

- 活动页面与交互：`src/components/events/MiliGuide.astro`、`src/components/events/MiliSouvenirCard.astro`、`src/components/events/MiliUpgradeRows.astro`、`src/scripts/miliSouvenirBrowser.ts`。
- 数据与人工判断：`src/data/miliGuideStrength.ts`、`src/data/miliGuideData.ts`、`scripts/buildMiliGuideData.ts`、`scripts/fixtures/midway-meta-stats-2026-12-18.json`、`scripts/fixtures/midway-tujian-2026-12-17.json`。
- 本地图标：`public/events/mili/antiques/`、`public/events/mili/souvenirs/`、`public/events/mili/items/`。
- 自检：`scripts/miliGuide.check.ts`。
- 文档：`docs/events.md`、`NOTICE`、`docs/handoff/CURRENT.md`、`docs/handoff/STATE.md`。

## Validation

- 数据生成：node --experimental-strip-types scripts/buildMiliGuideData.ts 成功，输出 31 位英雄、25 件古董、186 件纪念品与 66 件核心装目录。
- 图鉴自检：node --experimental-strip-types scripts/miliGuide.check.ts 通过 10 组断言。
- 全仓检查：/usr/local/bin/pnpm --config.verify-deps-before-run=false check 通过全部检查链。MCP 的线上英雄俗称对账因当前网络隔离跳过，其余检查通过。
- 差异检查：`git diff --check` 通过，功能提交 220 个文件，其中 211 个是 WebP 图标。
- 离线构建：`TOURNAMENTS_OFFLINE=1 ./node_modules/.bin/astro build --outDir ./node_modules/.preview-mili18` 成功，服务端构建约 12 秒。
- Codex IAB 桌面验收：默认视口下 0 张破图、0 个控制台 error，`scrollWidth === clientWidth`（1270）。五档梯队、25 件古董、英雄古董池、前 12 件热门纪念品、英雄切换面板、完整 186 件图鉴均实际渲染。
- Codex IAB 交互验收：点击切换到贝格至友后标题、纪念品与强化更新为 33 件池。左右方向键从贝格至友切到森海飞霞。展开完整图鉴，搜索「训练瞄准镜」得到 `找到 1 / 186 件`，展开后看到四档强化文本，清空搜索恢复 `共 186 件`。
- Codex IAB 移动端验收：`390×844` 下 `clientWidth = scrollWidth = 380`，0 张破图、0 个控制台 error。检查了首屏、强度梯队、古董总览、英雄古董池、英雄纪念品面板和完整图鉴。英雄 tab 行可横向滚动，属于预期交互，没有导致页面横向溢出。
- 未验证：没有执行线上生产验收，没有在实体手机上测试触控，没有重新抓取图鉴站点或 Steam 实时数据，也没有创建新 Release。

## Knowledge Base References

None
