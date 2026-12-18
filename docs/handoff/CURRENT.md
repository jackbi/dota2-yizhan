---
handoff_schema: 1
updated_at: "2026-12-18T14:50:38+08:00"
updated_by: "Codex"
repo_root: "/Users/jiangwenbin/Documents/mine/hengran/hengran-dota2/site"
git_available: true
branch: "develop"
detached: false
recorded_head: "d8d1533f3eecf09a4f4567c7c5e735de66da8b00"
head_subject: "docs: 同步活动与回放实现说明"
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

按代码审查结果修复迷乱奇境攻略的数据统计与图片展示问题，以及地图回放的渲染组织、主题色与选择交互问题，并重新验证、拆分本地提交。

## Status

2026-12-18，`develop`，已提交到 `d8d1533`（含 `00b0ca4`、`100f618`、`0759c6c`、`d8d1533`）。活动攻略与回放修复已完成，自动检查、离线构建和 Codex IAB 桌面/移动端验收均通过。本轮只做本地提交，未推送、未部署、未改版本号，版本仍为 0.9.1。

## Completed

### 1. 迷乱奇境攻略（`00b0ca4`）

- 新增原始统计快照 `scripts/fixtures/midway-meta-stats-2026-12-18.json` 与确定性生成脚本 `scripts/buildMiliGuideData.ts`，`src/data/miliGuideData.ts` 由 fixture 生成，不再手写派生统计。
- 核心装按 `win_pct` 降序、同率按 `n` 降序、再按 key 升序选前五。高难构筑取最高 `diff`，同难度取最大 `sec`，再按构筑 id 升序。缺图装备与构筑不再被静默丢弃。
- 新增 `src/data/miliItemCatalog.ts`，当前 66 件目录装备全部有完整中文名与图片：42 件常规装备走官方装备库，24 件活动装备托管在 `public/events/mili/items/`。本轮补齐 9 张活动装备 PNG，并校验格式与尺寸。
- `src/data/miliGuideRoles.ts` 按稳定英雄数字 id 引用阵容分工，页面解析失败时直接构建失败，避免静默少头像。
- MiliHero 的 `n5` 字段更名为 `hardWinBuilds`，MILI_GUIDE_META 的 `steamWins` 字段更名为 `steamClearPlayers`，页面展示社区总构筑 2,396 与难 5+ 构筑 1,745，口径与原始字段一致。
- 删除 MiliTier 的 `label`、`color`、`soft` 字段，阶梯颜色改由 CSS 主题变量控制。
- 加强 `scripts/miliGuide.check.ts`，逐项对照 fixture 核对 31 位英雄排名、样本、前五装备、最高难构筑、66 件装备、24 张本地图标与页面接线。

### 2. 回放渲染与交互（`0759c6c`）

- 将 Canvas 渲染器从 `src/scripts/matchPlayback.ts` 拆出到 `src/scripts/replayRenderer.ts`，控制器保留 DOM 接线、请求、播放控制、时间轴与命中测试。
- 新增 `src/lib/replayPalette.ts`，回放画布与名单共用 `src/styles/global.css` 的语义 token。删除 `src/lib/dotaMap.ts` 的硬编码 `SIDE_COLOR` 与 `wardKindColor()`，渲染器只保留 `MAP_ART` 地形美术色，spinner 改用 `gold` token。
- 新增 `src/lib/replaySelection.ts`，pointer hover 与 selected 分离。名单只监听非触屏 `pointerenter` 与 `pointerleave`，键盘 focus 不写入 hover，点击切换或取消会清掉 hover。
- `nearestRoshanPit()` 下沉到 `src/lib/dotaMap.ts`，`src/lib/replayMoments.ts` 与 `src/lib/playbackSummary.ts` 共用坑位判断，32 格离群阈值收为 `ROSHAN_PIT_SAMPLE_RADIUS`。
- `src/components/player/MatchPlayback.astro` 天辉/夜魇名单改为单一 rosterSections 循环，保留原有数据属性、KDA 与眼位统计。
- 新增 `scripts/replaySelection.check.ts` 并加入 `pnpm check`。扩展 `scripts/replayMoments.check.ts`，覆盖共享肉山几何、32 格阈值、名单单循环、控制器/渲染器拆分、主题 token 与键盘 focus 约束。

### 3. 许可与文档（`100f618`、`d8d1533`）

- `NOTICE` 补充 `https://github.com/Onyu1551/dota2-midway_helper` 的完整 MIT 许可、版权声明与游戏图标许可范围说明。
- `docs/events.md` 更新为 66 件装备目录、24 张本地活动图标、快照生成脚本与排序规则。
- `docs/replay.md` 更新为控制器与渲染器拆分、主题 token、pointer-only hover 与共享肉山几何。

### 4. 实际验收

- `PNPM_CONFIG_VERIFY_DEPS_BEFORE_RUN=false /usr/local/bin/pnpm check` 通过。`scripts/mcp.check.mjs` 的线上英雄表对账因沙箱网络按既有逻辑跳过，其余全部通过。`miliGuide` 5 组、`replayMoments` 6 组、`replaySelection` 3 组断言均通过。
- `git diff --check` 通过。
- 离线构建成功：`TOURNAMENTS_OFFLINE=1 PNPM_CONFIG_VERIFY_DEPS_BEFORE_RUN=false /usr/local/bin/pnpm build --outDir ./node_modules/.preview-reviewfix2-final`，退出码 0，构建完成耗时约 12 秒。
- Codex IAB 活动页桌面视口：31 张英雄梯度卡、31 张核心装图鉴卡、6 张高难构筑示例、五档（夯、强、稳、弱、拉）正常。出装图鉴滚动到视口后 187 张图片全部加载，0 破图，0 pending。
- Codex IAB 活动页移动端 390×844：文档 `scrollWidth = clientWidth = 380`，无横向溢出。共 381 张图片全部加载，0 破图，其中 53 张为本地活动图标。梯度卡双列、阵容头像四列、出装图标每英雄五列、构筑卡单列布局正常。
- Codex IAB 回放 `9151211959`：点击「载入英雄轨迹」后正常显示 10 名选手、关键时刻与 1024×1024 画布，控制台无 error/warn。
- 回放桌面默认视口 1280×720：播放后进度从 0 前进到 2 秒并可暂停。4× 倍速播放 1.4 秒从 2 秒推进到 8 秒。点击关键时刻「夜魇中路一塔倒塌」暂停并跳到 12:41（761 秒）。「回到开局」归零。时间轴拖到 841 秒显示 `14:01 / 28:07`。眼位开关可关闭并恢复。
- 回放名单交互：悬停写入 `data-hover=true` 并改变边框与背景。点击锁定后 `aria-pressed=true` 且 hover 立即清除。再次点击取消后 `aria-pressed=false`，指针移开且焦点仍留在按钮上时背景与边框恢复透明，不再残留高亮。`Tab` 到下一名英雄后按 `Enter` 可锁定并再次取消，键盘 focus 不写入 hover。
- Codex IAB 回放移动端 390×844：文档无横向溢出，画布 304×304 位于视口内，10 名选手与播放器控件均在边界内。验收后已停止本地预览服务。

## Decisions

- 活动攻略的派生统计以 fixture 为唯一输入，由脚本确定性生成。任何未登记装备直接失败，避免缺图导致数据静默变少。
- 英雄梯度统一使用全服样本全模式通关率口径，装备携带率只表示该英雄通关局中的携带比例。高难构筑取社区难度最高且用时最长的一套，不包装成稳定胜率。
- 活动专属装备图标由站点托管，常规装备与英雄头像继续使用官方静态资源。
- 回放语义色统一由 CSS 主题 token 提供，Canvas 渲染层仅保留地形美术色。名单悬停只由非触屏指针触发，键盘 focus 仅保留无障碍焦点环，不参与高亮状态。
- 肉山坑位几何由时间轴与打法摘要共用一份实现，离群阈值只在关键时刻逻辑中维护。
- 直播与 OB 只保留首页入口，不加入主导航。
- 当前授权范围是本地修复、验证与提交，未授权推送、部署、版本号变更或 GitHub Release。

## Risks And Blockers

- 活动攻略使用 2026-12-18 的静态快照，后续热修改版需要人工更新 fixture、重新生成数据并核对来源说明。
- 42 件常规装备与英雄头像依赖官方静态资源域名，若官方资源变更或网络不可达仍可能破图。本轮已验证当前可访问环境，自检覆盖本地托管的 24 张活动图标。
- 本轮回放轨迹从本地预览服务成功载入，未重新验证真实 STRATZ 429、无录像与网络失败分支。
- 离线构建沿用既有缓存，数据源报告中 Liquipedia 主赛程仍为 2026-10-28 旧快照，OpenDota 最新赛果索引超过 30 分钟的既有告警仍在。这些问题与本轮活动与回放修复无关。
- 未执行真实模型调用，也未改动 AI 赛后分析与阵容分析逻辑。

## Pending

- 无未完成的业务修复。交接文档提交后工作区应为干净状态。
- 推送、线上部署、版本号与 Release 未获本任务授权。

## Next Steps

1. 如需发布，先获得推送与部署授权，再验证线上 `https://dota2.hiwenbin.com/events/mili/` 与 `https://dota2.hiwenbin.com/replay/9151211959`。
2. 活动热修后更新 `scripts/fixtures/midway-meta-stats-2026-12-18.json`，必要时增补 `src/data/miliItemCatalog.ts` 与 `src/data/miliGuideRoles.ts`，运行生成脚本并重新执行 `pnpm check` 与离线构建。
3. 后续遇到真实 STRATZ 429 时，再补验轨迹重试、旧缓存兜底与 OpenDota 降级页面的线上表现。

## Key Files

- 活动攻略：`scripts/fixtures/midway-meta-stats-2026-12-18.json`、`scripts/buildMiliGuideData.ts`、`src/data/miliItemCatalog.ts`、`src/data/miliGuideRoles.ts`、`src/data/miliGuideData.ts`、`src/components/events/MiliGuide.astro`、`public/events/mili/items/`、`scripts/miliGuide.check.ts`。
- 回放：`src/components/player/MatchPlayback.astro`、`src/scripts/matchPlayback.ts`、`src/scripts/replayRenderer.ts`、`src/lib/replayPalette.ts`、`src/lib/replaySelection.ts`、`src/lib/replayMoments.ts`、`src/lib/dotaMap.ts`、`src/lib/playbackSummary.ts`、`scripts/replayMoments.check.ts`、`scripts/replaySelection.check.ts`。
- 文档：`docs/events.md`、`docs/replay.md`、`docs/handoff/CURRENT.md`、`docs/handoff/STATE.md`、`NOTICE`。

## Validation

- 自动检查：`pnpm check` 退出码 0，仅线上英雄表对账在沙箱内按既有逻辑跳过。
- 静态检查：`git diff --check` 通过。
- 构建：离线全站构建退出码 0。
- 浏览器：Codex IAB 桌面与 390×844 移动端活动页、回放页均完成实机验收，控制台无 error/warn。

## Knowledge Base References

None
