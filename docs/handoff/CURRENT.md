---
handoff_schema: 1
updated_at: "2026-12-31T17:28:30+08:00"
updated_by: "Codex"
repo_root: "/Users/jiangwenbin/Documents/mine/hengran/hengran-dota2/site"
git_available: true
branch: "develop"
detached: false
recorded_head: "42c66bfa95d95f4d105ac7e52c572abbf659eed8"
head_subject: "docs(events): 记录活动专题与图鉴口径"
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

完成 CDEC 与迷乱奇境详细图鉴的代码审查修复，并按用户授权提交、合并到 `main`、发布 `v0.10.1` 与完成线上验收：

1. **斗鱼宝可梦碰碰车 S1（CDEC）**：以本站自绘视觉组织规则、赛程与完整赛事数据（104 位选手总榜、200 场对局阵容、112 位英雄、导师带飞榜、趣味榜、战报与归档摘要），接入选手头像与英雄图标，来源卡片只展示官方赛事页，全程站内阅读。
2. **迷乱奇境详细图鉴升级**：在 `/events/mili/` 站内补齐 2026-12-30 图鉴（版本 7052）的 31 位英雄 153 条改版技能、183 件装备效果/属性/镶孔/完整合成配方与可点击组件、15 关与 9 位首领/33 种怪物/16 位奇遇 NPC、64 个齿轮节点与 30 条实战技巧；保留 12-17 池子与强化口径，页面无第三方外链和新窗口跳转。

## Status

2026-12-31：两项专题的代码与文档已提交到 `develop`：`56373a8`（`feat(events): 增加 CDEC 与迷乱奇境详细图鉴`）与 `42c66bf`（`docs(events): 记录活动专题与图鉴口径`）。审查修复已完成，`/usr/local/bin/pnpm check`、离线构建与构建产物抽查均通过。当前尚未变更版本号、推送、打标签、创建 GitHub Release 或触发生产部署；这些操作已获用户在本轮明确授权，正按发布流程执行。

Git 基线：当前分支 `develop`，HEAD `42c66bf`（尚未推送）；本地 `main`、origin/main、origin/develop 均为 `1c7c58f`。最新已发布版本仍为 v0.10.0：标签 v0.10.0 指向 `4dbb8f0`，最近生产部署工作流 `50261211096`，Cloudflare Worker 版本 `8f2d6e98-ef89-42a3-9f99-e8780653626b`；最后实际线上验收日期为 2026-12-18，本轮生产验收待部署完成后执行。

## Completed

### 1. CDEC 限时活动专题与生命周期

- 在 `src/data/events.ts` 登记 slug `cdec`，专题路由为 /events/cdec/，`officialEndsAt` 与 `reviewBy` 均为 `2027-01-07T00:00:00+08:00`（对应官网赛期 2027-01-06 24:00），到期后下一次构建自动移除页面、首页入口和 sitemap。
- 首页顶部工具条下方新增独立“限时活动”卡片带，活动卡片展示名称、已核对摘要与查看攻略入口并链接到对应专题（含 /events/cdec/）；版本入口仍留在工具条右侧，未加入桌面或移动端主导航。
- `src/components/events/CdecGuide.astro` 为本站原创活动手册：自绘标题字体与赛事票根、身份 token、积分账本与流程；正文完整展示规则、五套阵容、9 日赛程进度与以下完整数据，全程站内阅读、无第三方链接。选手头像与英雄图标通过 `localizeAvatars` / `localizePatchIcons` 走站内本地化资源，并由带首字兜底的 `Avatar` 渲染；页面不托管或复制官方活动图片与身份徽记。

### 2. 完整数据快照（schema 4）

- fixture `scripts/fixtures/cdec-snapshot-2026-12-31.json` 合并官网公开状态与社区站公开统计接口，口径为 2026-12-31 16:03（UTC+8）：
  - 104 位选手（高级导师 16、中级导师 14、学员 74），总榜含身份、积分、胜负、净变化、近五场、今日战绩与常用英雄，页面提供身份筛选与搜索。
  - 200 场对局记录（195 场已结算、5 场进行中或待开局），按比赛日分组，每场含双方 5 人、身份、英雄、队长标记、积分变化、比分、时长与状态；已结算记录中 3 条选手英雄缺失，如实留空不补造。
  - 112 位英雄，出场 1947 次、选手-英雄组合 1052 个、英雄胜场 974 场，按出场排序并可展开完整使用者明细；源站瘟疫法师胜率截断为 31.2（实算 31.3），其他数据与实算一致。
  - 104 位选手与归档前 10 人补齐 `avatar` / `avatarKey`，112 位英雄补齐 `icon`；构建期本地化 105 个唯一头像、112 个唯一英雄图标，接入身份领跑、总榜、对局阵容、英雄榜与展开使用者、导师搭档、趣味榜、每日战报与归档。
  - 12 组导师带飞榜（社区共 1072 组，展示前 12 组）、16 个趣味榜共 76 行、3 日战报（12-29 共 83 场、12-30 共 85 场、12-31 共 27 场，每日 6 条纪录、12 位英雄与红黑榜）、归档摘要（107 人、93 房间、98 场、543 组带飞、前 10 人）。
  - 汇总：天辉 116 胜、夜魇 79 胜、平 0，总击杀 10841，场均时长 3166 秒（52:46）。

### 3. 迷乱奇境详细图鉴与站内攻略升级

- 新增 fixture `scripts/fixtures/midway-handbook-2026-12-30.json`（图鉴 2026-12-30，客户端版本 7052），整理公开图鉴的结构化事实数据；`scripts/miliGuideFixtures.ts` 扩展 `RawHandbook` 及装备、英雄技能、关卡、首领、怪物、NPC、齿轮与技巧类型，生成器与自检共用。
- 装备：183 件（古董 26、商店 38、散件 119）。除奇遇 NPC 奖励「坚毅之件」（4 孔、无商店配方、无英雄常规池）外，25 件古董均有完整合成路线；每件包含效果、属性、镶孔、配方组件、可合成目标与古董英雄池。`scripts/buildMiliAtlasData.ts` 生成 `src/data/miliAtlasData.ts`；`src/data/miliItemCatalog.ts` 从 66 件扩展到 183 件（32 件本地图标：`public/events/mili/items/` 26 件 + `public/events/mili/antiques/` 6 件；151 件走官方装备库），修正 `dc_quickening_charm` 图标后缀与 `dc_keen_optic` 官方命名映射。
- 英雄：31 位按解锁方式分组（新英雄 2、初始开放 8、100 齿轮解锁 12、剧情解锁 9），共 153 条改版技能，含冷却、魔法消耗与关键数值；支持点击与左右方向键切换。
- 关卡：15 关路线与金币/商店上限/遭遇分支；9 位首领技能与难度数值、33 种怪物、16 位奇遇/后台 NPC 与奖励、2 件工具、难度规则。
- 局外成长与技巧：64 个齿轮节点、8 条路线、146 点满级、100 齿轮解锁英雄；30 条实战技巧（秘闻 13、奇技 17），支持筛选。
- 纪念品补充：186 件纪念品补齐效果文本、通用池/专属池标注（通用池 59 件）与「暂未开放」提示（猴爪、影墟水晶）；`MiliSouvenirCard` 与 `miliSouvenirBrowser` 同步展示。
- 页面接入：`src/components/events/MiliGuide.astro` 导航新增英雄手册、装备图鉴、关卡首领、齿轮升级、实战技巧锚点；新增 `src/components/events/MiliEquipmentBrowser.astro`（搜索/类别筛选/详情弹层/配方组件递归跳转/移动端名称两行不截断）、`src/components/events/MiliHeroHandbook.astro`（头像切换与技能面板）、`src/components/events/MiliStagesGuide.astro`（15 关、首领展开、怪物表横向滚动与移动端滑动提示、NPC 与工具）、`src/components/events/MiliCogsGuide.astro`、`src/components/events/MiliTipsBoard.astro`。移除「查看公开构筑原站」外链，来源卡片不再输出 `href`，页面正文与来源说明均明确全程站内阅读、不跳转第三方。

### 4. 生成脚本、自检与文档

- `scripts/buildCdecGuideData.ts` 确定性生成 `src/data/cdecGuideData.ts`，导出快照元数据、规则、身份定义、赛程、选手、对局、英雄、带飞榜、趣味榜、战报与归档；胜率校验容差 0.11。审查修复删除未使用的 `CDEC_TOP_PLAYERS`、`CdecGuideEvent` 与 `TimedEventGuide` 引用。
- `scripts/cdecGuide.check.ts` 13 组断言覆盖 schema 4、16:03、104 人、200 场、112 英雄、16 趣味榜、12 组带飞、3 日战报、归档、生命周期、生成数据导出、头像/图标字段与本地化接线、来源区仅官方卡片、页面结构与锚点/交互标记/无外链；`scripts/eventLifecycle.check.ts` 覆盖 cdec 登记、路由与自动下线。
- `scripts/buildMiliGuideData.ts` 合并纪念品效果、池状态与「暂未开放」标记并扩展 `MILI_GUIDE_META` 数量口径；`scripts/buildMiliAtlasData.ts` 生成 `src/data/miliAtlasData.ts`；`scripts/miliGuide.check.ts` 扩展为 15 组，覆盖 183 件装备目录/图标/配方/镶孔/升级目标/古董英雄池、31 位英雄 153 条技能、15 关/9 首领/33 怪物/16 NPC、64 齿轮节点/8 路线与 30 条技巧，并断言页面无第三方外链、无 `target="_blank"`、无硬编码颜色；古董池校验归一化 `item_` 前缀后双向核对，修复 `id="mili-equipment-data"` 断言。
- `docs/events.md`、`docs/branding.md`、`docs/handoff/CURRENT.md`、`docs/handoff/STATE.md` 同步为 CDEC schema 4 与迷乱奇境 2026-12-30 详细图鉴口径；新增 CDEC 身份强调色已登记为专题色、不进入站点主题梯度。

### 5. 本轮代码审查修复

- 新增 `src/lib/miliSouvenirStatus.ts`（纪念品「暂未开放 / 通用池 / 专属池」标签）与 `src/lib/miliHeroHandbook.ts`（英雄解锁分组、`miliUnlockText()` 与 `MiliHeroHandbookView`），供 Astro 组件与浏览器脚本共享。
- `src/lib/articleHtml.ts` 复用仓库已有 `escapeHtml()` 并补单引号转义；`miliEquipmentBrowser.ts`、`miliSouvenirBrowser.ts`、`miliHeroHandbookBrowser.ts` 删除各自重复实现，统一从共享模块引入。
- `MiliStagesGuide.astro` / `miliGuideFixtures.ts` / `buildMiliAtlasData.ts`：`lane` 改为 `string | null`，无分支遭遇不再输出 `null`；`99999` 等占位时长显示「无计时」；关卡/怪物/NPC 数量按数据派生；补充隐藏关阿哈利姆从 N6 起以 25% 概率出现的文案。
- `MiliCogsGuide.astro`：路线节点数、需解锁英雄数与总费用改由数据派生（当前 22 位、2200 齿轮）。
- `MiliHeroHandbook.astro` / `miliHeroHandbookBrowser.ts`：日期统一为 12 月 10 日，英雄数与齿轮费用派生，补齐 `tablist -> tab -> tabpanel` 可访问性语义与方向键作用域，默认选中通过 payload `defaultHeroId` 保持 SSR 与客户端一致。
- `CdecGuide.astro`：赛期年份、日期范围、比赛日数量、描述、比赛场次、战报天数、归档人数与日程进度列数均改为数据派生；战报默认展开改为 `report.date === snapshotDate`；`#hex` / `rgb()` 改为主题变量或 `color-mix`，新增 CDEC 身份强调色 token 并登记在 `docs/branding.md`。
- 自检保持 15 组 / 13 组，并新增共享模块引用、tab 语义、日期口径、隐藏关、无计时、动态解锁汇总等回归断言。

## Decisions

- 复用现有 `src/data/events.ts` 限时活动机制与 events/[slug] 动态路由，活动在 2027-01-07 00:00（UTC+8）自动下线。
- 页面定位是参考官方与社区信息后由本站重组的站内“活动手册”，数据补齐但版式与视觉全部自绘，积分示例由本站计算，编辑观察明确不是官方结论。
- 页面全程站内展示：不设官网、实时榜单、观战大厅、社区站或直播间外链，不嵌入第三方页面；来源区卡片只展示官方赛事页，正文仍保留公开统计不代表官方的口径说明，fixture 的 sources 元数据保留来源审计记录。选手头像与英雄图标走站内本地化资源，不复制官方活动图片与身份徽记；原始抓取与合并脚本位于临时目录，未纳入仓库。
- 页面只消费静态快照，不在构建时请求官网或社区站；数据更新通过替换 fixture 与重跑生成器完成。
- 迷乱奇境详细图鉴以本站原创组件呈现：装备详情弹层、配方组件跳转、英雄手册、关卡首领、齿轮路线与技巧筛选均为站内交互；不跳转原站、不设第三方外链、不复制参考站代码或素材，来源区只保留说明文本与站内官方新闻入口。
- 迷乱奇境保留双快照口径：古董池、纪念品池与强化数值来自 2026-12-17 版本 7038；详细装备/英雄技能/关卡/齿轮/技巧来自 2026-12-30 版本 7052。页面与来源区分别标注，不混写成一个日期。
- 用户已在本轮明确授权修复后提交、合并到 `main`、变更版本号（`v0.10.1`）、推送、创建 GitHub Release 与生产发布；发布与线上验收结果在完成后记录。
- 直播与 OB 仍只保留首页入口，不加入主导航；CDEC 活动专题同样只使用首页入口。

## Risks And Blockers

- 快照固定在 2026-12-31 16:03，后续会与实时状态漂移；页面已标注快照时间与时效说明，发布前如需最新数据必须重新整理 fixture 并重建数据。
- 完整榜单、对局、英雄、带飞榜、趣味榜与战报来自独立第三方公开统计，可能存在口径差异或更新滞后；页面已标注来源与“不代表官方”，不提供实时刷新。
- 赛制与活动事实依赖官方公开页面口径，官网可能调整规则或赛期；`officialEndsAt` 与 `reviewBy` 需人工维护。
- 页面数据量较大（`dist/client/events/cdec/index.html` 约 4.8MB、gzip 约 217KB，含 200 场对局、16 个趣味榜与全部头像/图标引用），后续如需优化可考虑按比赛日懒渲染或拆分数据；当前桌面与移动端加载正常。
- 迷乱奇境详细图鉴把 183 件装备、31 位英雄技能、15 关、64 个齿轮节点与 186 件纪念品铺到同一页，页面与图片数量明显增加；装备图标有 151 件依赖官方装备库 dota2.com.cn，离线环境下这些远程图片无法显示；公开图鉴快照固定为 2026-12-30，后续版本改动会与页面产生漂移，发布前如已改版需刷新 fixture 并重跑两份生成脚本。
- 本轮验证范围为本地静态构建产物与内置浏览器，未做生产部署验收、实体手机触控测试或第三方站点实时可达性验证。
- 2026-12-18 之后未重新核验线上页面、Cloudflare 当前部署或活动状态；最新生产状态仍以 2026-12-18 记录为准。

## Pending

- 变更版本号为 `0.10.1`（`package.json` 与 `mcp/package.json`），复跑 `/usr/local/bin/pnpm check` 与离线构建。
- 将 `develop` 合并到 `main`（预期快进），推送 `develop`、`main`，创建并推送标签 `v0.10.1`。
- 创建 GitHub Release（标题 `v0.10.1`，按仓库发布说明分类），触发 `.github/workflows/rebuild.yml` 生产部署。
- 记录工作流 run ID、Cloudflare Worker 版本 ID，使用 Codex 内置浏览器验收线上首页、`/events/cdec/`、`/events/mili/`，然后提交发布后的最终交接记录。

## Next Steps

1. 提交 `chore(release): 版本号定为 0.10.1`，合并 `develop` 到 `main` 并推送两边分支。
2. 创建并推送 `v0.10.1` 标签，发布 GitHub Release，触发生产部署并记录 run ID / Worker 版本 ID。
3. 线上验收首页活动入口与两个专题页（桌面/移动端、无横向溢出、无第三方外链或 `target="_blank"`、无控制台错误），把发布与验收结果写回 `CURRENT.md` / `STATE.md`。
4. 后续如需刷新快照，按 `docs/events.md` 替换对应 fixture、重跑 `buildCdecGuideData.ts` / `buildMiliGuideData.ts` / `buildMiliAtlasData.ts`，再跑 `/usr/local/bin/pnpm check` 与离线构建。

## Key Files

- 活动登记与路由：`src/data/events.ts`、`src/pages/events/[slug].astro`、`scripts/eventLifecycle.check.ts`。
- CDEC 数据：`scripts/fixtures/cdec-snapshot-2026-12-31.json`、`scripts/buildCdecGuideData.ts`、`src/data/cdecGuideData.ts`。
- CDEC 页面：`src/components/events/CdecGuide.astro`。
- 迷乱奇境数据：`scripts/fixtures/midway-handbook-2026-12-30.json`、`scripts/miliGuideFixtures.ts`、`scripts/buildMiliGuideData.ts`、`scripts/buildMiliAtlasData.ts`、`src/data/miliGuideData.ts`、`src/data/miliAtlasData.ts`、`src/data/miliItemCatalog.ts`。
- 迷乱奇境页面：`src/components/events/MiliGuide.astro`、`src/components/events/MiliEquipmentBrowser.astro`、`src/components/events/MiliHeroHandbook.astro`、`src/components/events/MiliStagesGuide.astro`、`src/components/events/MiliCogsGuide.astro`、`src/components/events/MiliTipsBoard.astro`、`src/components/events/MiliSouvenirCard.astro`、`src/scripts/miliEquipmentBrowser.ts`、`src/scripts/miliHeroHandbookBrowser.ts`、`src/scripts/miliSouvenirBrowser.ts`。
- 自检与文档：`scripts/cdecGuide.check.ts`、`scripts/miliGuide.check.ts`、`package.json`、`docs/events.md`、`docs/handoff/CURRENT.md`、`docs/handoff/STATE.md`。

## Validation

- `node --experimental-strip-types scripts/cdecGuide.check.ts`：13 组通过。
- `node --experimental-strip-types scripts/miliGuide.check.ts`：15 组通过（含共享转义/状态/解锁、tab 语义、隐藏关、无计时与动态解锁汇总）。
- `node --experimental-strip-types scripts/buildMiliGuideData.ts` 与 `scripts/buildMiliAtlasData.ts`：重建输出与工作区文件一致，确定性通过。
- `node --experimental-strip-types scripts/eventLifecycle.check.ts`：5 组通过。
- `node --experimental-strip-types scripts/articleHtml.check.ts`：10 组通过。
- `/usr/local/bin/pnpm check`：全仓检查通过（含 `miliGuide` 15 组、`cdecGuide` 13 组、`eventLifecycle` 5 组；当前环境默认 `pnpm` shim 会尝试联网解析包管理器，实际使用 `/usr/local/bin/pnpm` 执行）。
- `TOURNAMENTS_OFFLINE=1 /usr/local/bin/pnpm build`：退出码 0，生成 `dist/client/events/cdec/index.html`（约 4.8MB）与 `dist/client/events/mili/index.html`（约 1.8MB）；沙盒下 wrangler 写日志目录出现 EPERM 提示，但不影响构建完成。
- `git diff --check`：通过。
- 构建产物抽查：`mili` 含 4 处 `12 月 10 日`、`22 位需解锁英雄共需 2200 齿轮`、`无计时`、`阿哈利姆在 N6 起以 25%`、`defaultHeroId`，不含 `12 月 9 日` 与 `99999s`；`cdec` 含数据化后的 `104 位`、`112 位`、`200 场`、`第 3 比赛日` 等。
- 此前本地开发服务上的 Codex IAB 验收已覆盖 CDEC 与迷乱奇境的桌面/390×844 移动端布局、头像/图标与交互；本次审查修复后的生产线上验收将在发布完成后补充。
- 未验证：本轮修复后的生产线上页面、Cloudflare 当前部署、实体手机触控、第三方站点当前可达性、活动实时榜单变化、离线环境下官方远程装备图标的加载。

## Knowledge Base References

None
