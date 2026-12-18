---
handoff_schema: 1
updated_at: "2026-12-18T14:00:03+08:00"
updated_by: "Codex"
repo_root: "/Users/jiangwenbin/Documents/mine/hengran/hengran-dota2/site"
git_available: true
branch: "develop"
detached: false
recorded_head: "3a31d85078c70fe24f9f8db6d6abc23a84068539"
head_subject: "docs: 更新活动攻略、回放与交接说明"
upstream: null
ahead: 0
behind: 0
worktree_dirty: false
dirty_code_files: []
dirty_handoff_files: ["docs/handoff/CURRENT.md"]
code_worktree_fingerprint: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
---

# Project Handoff

## Objective

解决迷乱奇境攻略以长段文字为主、缺少英雄与装备图片的问题，并重做对局复盘里辨识度不足的地图回放。

## Status

2026-12-18，`develop`，最近代码提交 `918918d`（`test: 补充迷乱奇境与回放时间轴自检`）。活动攻略改版、回放视觉重做、纯数据自检、自动检查、离线构建与 Codex IAB 桌面/移动端验收均已完成，业务提交与文档交接已落在本地。未推送、未部署、未更新版本号，版本仍为 0.9.1。

## Completed

### 1. 迷乱奇境攻略（`4ebe2e8`）

- `src/data/miliGuideData.ts` 固化 31 位英雄的结构化快照，来源为 MIT 项目 https://github.com/Onyu1551/dota2-midway_helper 对 Steam 连续 5,000 局的聚合：19,995 个人次、7,739 个通关人次、1,935 局通关，整体通关率 38.7%，采集日 2026-12-18。
- 英雄榜按全模式通关率降序，分成夯（≥44%）、强（41–43.9%）、稳（38–40.9%）、弱（35–37.9%）、拉（<35%）五档。每位英雄有头像、排名、通关率、出场率、样本量与 5 件核心装图标。
- `src/components/events/MiliGuide.astro` 整页改为图片优先：主视觉、五档梯度榜、头像阵容分工、31 位英雄出装图鉴与 6 套社区高难胜利构筑示例。页面明确榜单是全服样本梯度，不是官方强度榜或木偶王/疯魔专项胜率。
- 新增 `src/components/events/MiliItemTile.astro`，统一装备图标、名称、可选携带率角标与紧凑模式。携带率口径是该英雄通关局携带比例，不是单件胜率。
- 官方装备库没有的 17 件迷乱奇境专属装备图标已落到 `public/events/mili/items/`，共约 152KB，由站点自己托管。其余常规装备与英雄头像使用官方静态资源。
- 原有活动生命周期、官方结束状态、复核截止与首页入口不变；活动过期仍由下一次构建自动移除页面与入口。

### 2. 地图回放（`645b8eb`）

- `src/components/player/MatchPlayback.astro` 重做播放器：圆形播放/暂停、阶段、时间、进度条、1×/2×/4×/8×、显示眼位、回到开局、双方名单与图例。
- `src/scripts/matchPlayback.ts` 将静态底图绘制到离屏 canvas 并缓存，每帧只更新动态层。底图新增高地光晕、道路纹理、河道高光、树簇与双肉山坑；建筑分形状，倒塌打叉并带反馈。
- 英雄标记由普通圆点改为阵营描边的头像 token；重叠最多三轮错开，并用细线连回真实位置；支持 40 秒尾迹、焦点提亮、非焦点降透明度、名字胶囊。
- 右侧天辉/夜魇名单展示头像、选手名、KDA、眼位与反眼；点击或悬停可锁定，再点取消。画布 token 点击与名单共用选择状态，点空白取消。
- 新增纯函数 `src/lib/replayMoments.ts` 的 `buildReplayMoments()`，从建筑倒塌与肉山位置采样生成关键时刻列表。建筑按秒与 npcId 去重，未知建筑显示编号；肉山连续同坑且间隔不超过 4 分钟合并，换坑另起一条，文案固定为位置采样，不写成击杀。点击时刻会暂停并跳转。
- 载入按钮有禁用状态与 spinner，失败可重试；OpenDota 降级页仍不显示假的轨迹入口。

### 3. 自检（`918918d`）

- 新增 `scripts/miliGuide.check.ts`：31 位英雄、连续排名、通关率降序、五档阈值、每位 5 件带图核心装、本地图标存在且非空、页面图片接线、来源与口径。
- 新增 `scripts/replayMoments.check.ts`：建筑名、重复去重、肉山合并/换坑/坏点、混合排序，以及头像/名单/关键时刻/画布命中测试的接线。
- 两个脚本已加入 `package.json` 的 `check`。

### 4. 实际验收

- `PNPM_CONFIG_VERIFY_DEPS_BEFORE_RUN=false /usr/local/bin/pnpm check` 通过。`scripts/mcp.check.mjs` 中线上英雄表对账因沙箱网络按既有逻辑跳过，其余全部通过，包括 `miliGuide` 4 组与 `replayMoments` 4 组断言。
- `git diff --check` 通过。
- 离线构建成功：`TOURNAMENTS_OFFLINE=1 PNPM_CONFIG_VERIFY_DEPS_BEFORE_RUN=false /usr/local/bin/pnpm build --outDir ./node_modules/.preview-ux-final`。生成活动攻略页 HTML，数据源报告仍为 760 场（Liquipedia 218、OpenDota 单局 542），阵容 172/218（78.9%），374 个小局，完整系列 157、完整单局 542。Wrangler 本机日志 EPERM 警告不影响产物。
- Codex IAB 桌面活动页：五档梯度榜、英雄头像与核心装小图、出装图鉴、高难构筑均正常；从顶部滚到底触发懒加载后 380 张图片全部 `complete && naturalWidth > 0`，无破图。
- Codex IAB 移动端活动页（390×844）：无横向滚动，梯度榜、装备图鉴和来源说明排版正常。
- Codex IAB 本地回放 `9151211959`：等待轨迹接口返回后正常显示新版底图、英雄头像、建筑、肉山与眼位。实测播放推进与暂停、8× 倍速、点击关键时刻跳到 15:07 并暂停、名单点击锁定与再次取消、地图头像真实点击锁定 heroId 97 与再次点击取消、关闭眼位、回到开局归零。
- Codex IAB 移动端回放（390×844）：画布、播放器、名单、关键时刻与图例无横向溢出；浏览器控制台无 error/warn。
- 验收后停止本地预览服务；未做线上验收。

## Decisions

- 活动榜的“强度”必须讲清是全服样本通关率梯度，不写成官方榜单或高难专项胜率；装备占比写携带率，不冒充单件胜率。
- 活动页更新快照时同步核对来源、采集日、样本量与页面口径；专属活动装备图标由站点托管，避免官方装备库缺图。
- 回放继续用真实坐标示意图，不引入游戏内贴图或大体积地图资源；把计算型底图缓存到离屏 canvas。
- 回放肉山数据只有位置采样，不生成“击杀肉山”文案；认不出的建筑只显示编号。
- 直播与 OB 仍只保留首页入口，不进入主导航。
- 当前只授权本地提交，未授权推送、部署、改版本号或创建 Release。

## Risks And Blockers

- 英雄梯度与社区构筑是 2026-12-18 的静态快照，后续热修会改变平衡；活动下线机制会移除页面，但活动期内数据更新仍需人工刷新快照。
- 17 件专属装备图片来自社区公开数据，常规装备和英雄头像仍依赖官方域名；若官方静态资源变更或网络不可达，页面会出现外链图片加载失败，自检只校验本地专属图标存在。
- 回放轨迹依赖 STRATZ `playbackData`，覆盖范围、录像保留期、429 与网络状态决定能否载入；本次只验证了 `9151211959` 当次返回成功的路径，未重新验证失败重试的真实上游响应。
- 离线构建沿用既有缓存；Liquipedia 主赛程仍为旧快照，数据源告警与之前相同，不是本轮引入。
- 未运行真实模型调用，本轮也没有改动 AI 赛后分析或阵容分析逻辑。

## Pending

- 无。文档与交接提交已完成。
- 推送、线上部署、版本号与 Release 未获本任务授权。

## Next Steps

1. 提交文档与交接，确认工作区干净后再决定是否推送或发布。
2. 后续热修后更新 `src/data/miliGuideData.ts` 快照、`MILI_GUIDE_META`、来源区与 `scripts/miliGuide.check.ts` 的样本断言。
3. 如需进一步打磨回放，优先在真实 STRATZ 429/无录像/网络失败场景验证重试与提示，不要用假轨迹补齐。

## Key Files

- 活动攻略：`src/components/events/MiliGuide.astro`、`src/components/events/MiliItemTile.astro`、`src/data/miliGuideData.ts`、`public/events/mili/items/`、`scripts/miliGuide.check.ts`。
- 地图回放：`src/components/player/MatchPlayback.astro`、`src/scripts/matchPlayback.ts`、`src/lib/replayMoments.ts`、`scripts/replayMoments.check.ts`。
- 文档：`docs/events.md`、`docs/replay.md`、`docs/handoff/CURRENT.md`、`docs/handoff/STATE.md`。

## Validation

- 自动检查：`pnpm check` 退出码 0，见上方跳过项与实际断言。
- 构建：离线全站构建成功，见上方报告。
- 浏览器：Codex IAB 桌面与 390×844 移动端活动页、回放页均完成实机验收。

## Knowledge Base References

None
