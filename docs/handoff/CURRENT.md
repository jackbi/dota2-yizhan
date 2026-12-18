---
handoff_schema: 1
updated_at: "2026-12-18T15:31:22+08:00"
updated_by: "Codex"
repo_root: "/Users/jiangwenbin/Documents/mine/hengran/hengran-dota2/site"
git_available: true
branch: "main"
detached: false
recorded_head: "1eba3b5ec335f82dfc4432a4a915e354220e7f46"
head_subject: "chore(release): 版本号定为 0.9.2"
upstream: "origin/main"
ahead: 0
behind: 0
worktree_dirty: false
dirty_code_files: []
dirty_handoff_files: ["docs/handoff/CURRENT.md", "docs/handoff/STATE.md"]
code_worktree_fingerprint: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
---

# Project Handoff

## Objective

发布 DOTA2 驿站 v0.9.2，包含迷乱奇境图片化攻略、地图回放重做及对应审查修复，并完成 GitHub Release、生产部署和线上验收。

## Status

2026-12-18，`main`，`1eba3b5`。版本号已升级到 0.9.2，`main`、`develop`、远端分支与标签 v0.9.2 一致；GitHub Release 已创建，生产部署成功。线上 HTTP、活动页桌面与移动端、复盘页完整数据与播放器交互均已验收。当前工作区只包含本次发布后的交接文档更新。

## Completed

### 1. v0.9.2 发布

- `package.json` 与 `mcp/package.json` 版本同步升级到 0.9.2，版本提交 `1eba3b5`。
- 已推送 `develop` 与 `main`，并创建标签 v0.9.2。
- GitHub Release：https://github.com/jackbi/dota2-yizhan/releases/tag/v0.9.2 ，标题为 v0.9.2，说明按新增、优化、修复、其他变更分类。
- 生产部署工作流 `.github/workflows/rebuild.yml` 成功：https://github.com/jackbi/dota2-yizhan/actions/runs/50244576127 ，对应提交 `1eba3b5ec335f82dfc4432a4a915e354220e7f46`，用时 5 分 16 秒。
- Cloudflare 上传 1921 个静态资产并部署成功，Worker Version ID 为 `0d7d3c78-f093-45bc-9171-44e8ee6d9cc2`。

### 2. 本版包含的用户可见变化

- 迷乱奇境攻略改为英雄梯队卡片、核心出装图片图鉴与高难构筑示例；使用 2026-12-18 的社区统计快照，31 位英雄与 66 件装备目录均已核对。
- 地图回放重绘底图与轨迹表现，英雄使用头像、选择高亮与悬停分离，并补充关键时刻和播放器控件。
- 活动装备图标托管在站点，常规装备与英雄头像继续使用官方静态资源；活动到期或超过人工复核截止时自动下线。

### 3. 线上 HTTP 与内容验收

- 首页 `https://dota2.hiwenbin.com/` 返回 200，58,125 bytes；主导航没有直播、OB 或活动入口，首页保留分屏直播、OB 大家庭与迷乱奇境入口。
- 活动页 `https://dota2.hiwenbin.com/events/mili/` 返回 200，318,622 bytes；包含英雄梯度榜、阵容分工、核心出装图鉴、高难通关构筑、31 位英雄与贝格至友内容。
- 复盘页 `https://dota2.hiwenbin.com/replay/9151211959` 返回 200，119,490 bytes；包含回放画布、10 个选手节点、载入轨迹按钮与关键时刻。
- sitemap-index.xml 和 sitemap-0.xml 均返回 200，索引包含活动页。
- 本次新增的 9 张活动装备 PNG 全部返回 200，content-type 为 image/png，文件大小与本地一致：dc_arcanists_armor.png 12,858、dc_boots_of_bearing.png 12,638、dc_enchanted_quiver.png 10,664、dc_princes_knife.png 12,090、dc_telescope.png 11,708、dc_tranquil_boots.png 11,803、dc_vambrace.png 9,828、dc_vermillion_robe.png 11,599、wand_of_the_brine.png 12,033。

### 4. Codex IAB 线上验收

- 活动页真实渲染：标题、五档梯度、31 位英雄、核心装图片、阵容分工、高难构筑以及社区总构筑 2,396 / 难 5+ 构筑 1,745 均可见，主导航没有直播与 OB。
- 活动页运行状态：共 381 张图片，按页面加载进度已加载 345 至 361 张，0 张破图、0 个控制台 error；默认宽度与 390×844 移动端均满足 `scrollWidth === clientWidth`，无横向溢出。
- 复盘页刷新后显示完整 STRATZ 数据，标题为 `Lebanon vs Indonesia · 对局复盘 · DOTA2 驿站`，没有显示 429 或 OpenDota 降级提示；10 名选手与 1024×1024 逻辑尺寸的画布正常。
- 点击「载入英雄轨迹」后按钮消失、轨迹画布正常显示；选择 4× 后播放，进度从 0 前进，暂停时显示「播放回放」且倍速保持 `aria-pressed=true`，点击「回到开局」后进度回到 0。
- 复盘页 390×844 移动端：`clientWidth = scrollWidth = 380`，画布 304×304 位于 x=38 至 342，10 名选手均在页面内；交互期间控制台没有 error。

### 5. 发布前检查

- `pnpm check` 通过，MCP 检查显示根包与 MCP 包版本均为 0.9.2。
- `git diff --check` 通过。

## Decisions

- 版本提交 `1eba3b5` 已打标签并发布；发布后的交接文档提交保留在标签之后，属于正常文档同步，不移动标签，也不重新部署业务代码。
- 活动攻略作为限时内容维护，数据来自确定性的 fixture 与生成脚本；超过复核截止、活动提前结束或热修影响结论时应更新数据或下线。
- 直播与 OB 只保留首页入口，不加入主导航；限时活动也只放首页入口。
- 当前发布、版本号与 GitHub Release 已获用户明确授权并完成。

## Risks And Blockers

- 生产构建日志仍有数据源警告：20 场队伍未识别、7 场未定位小局、1 场赛制或比分冲突；Liquipedia 主赛程使用 `2026-11-19 13:18 UTC` 的旧快照。这些告警不阻塞静态站发布，但会影响对应比赛的阵容数据完整度。
- GitHub Actions 仍提示 Node 20 deprecation；当前不影响部署结果。
- 活动页包含懒加载图片，IAB 验证时未强制滚动命中全部 381 张；已确认已加载图片 0 破图，且本地完整验收覆盖全部 381 张。
- STRATZ 偶发 429 已由运行时冷却、24 小时旧缓存与 OpenDota 降级处理；本次线上刷新后完整 STRATZ 数据可用，但上游额度仍可能再次波动。

## Pending

- 无未完成的业务修复或发布动作。
- 本文件的文档提交会位于 v0.9.2 标签之后，并同步到 `main` 与 `develop`。

## Next Steps

1. 后续发布前继续检查生产构建的数据源警告，重点处理未识别队伍与赛制冲突样本。
2. 迷乱奇境热修或活动结束节点到来时，更新统计快照、复核截止时间或让自动下架逻辑移除入口和页面。
3. STRATZ 再次限流时观察线上复盘是否按预期使用旧缓存或切换到 OpenDota 降级。

## Key Files

- 活动攻略：`src/components/events/MiliGuide.astro`、`src/data/miliGuideData.ts`、`src/data/miliItemCatalog.ts`、`src/data/miliGuideRoles.ts`、`scripts/buildMiliGuideData.ts`、`scripts/fixtures/midway-meta-stats-2026-12-18.json`、`public/events/mili/items/`。
- 回放：`src/components/player/MatchPlayback.astro`、`src/scripts/matchPlayback.ts`、`src/scripts/replayRenderer.ts`、`src/lib/replayPalette.ts`、`src/lib/replaySelection.ts`、`src/lib/replayMoments.ts`、`src/lib/dotaMap.ts`。
- 发布与交接：`package.json`、`mcp/package.json`、`docs/handoff/CURRENT.md`、`docs/handoff/STATE.md`。

## Validation

- 自动检查：`pnpm check` 通过。
- 差异检查：`git diff --check` 通过。
- 发布：GitHub Release 与生产部署工作流成功。
- 线上 HTTP：首页、活动页、复盘页、两个 sitemap 与 9 张新增 PNG 全部 200。
- 浏览器：Codex IAB 完成活动页桌面/移动端与复盘页完整数据、轨迹载入、4× 播放、暂停、重置及移动端布局复验，控制台无 error。

## Knowledge Base References

None
