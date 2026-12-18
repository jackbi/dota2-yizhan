# Project State

## Project

DOTA2 驿站，已上线的玩家资讯、资料、直播与对战工具站。

## Stack

Astro、TypeScript、Tailwind CSS、pnpm、Cloudflare Workers 和 GitHub Actions。

## Architecture

`src/pages` 提供预渲染页和少量按请求渲染接口。`src/lib` 负责上游抓取、纯逻辑、原子构建缓存与健康记录。`src/worker/index.ts` 定时触发 `.github/workflows/rebuild.yml`，发布 `main` 产物；静态列表与动态翻页需要对齐。构建期联网刷新上游，离线构建从 `.cache` 读取数据并写构建报告，因此不含联网才取得的进行中比赛。

数据源健康记录写入健康目录下每个来源的 JSON，构建结束统一汇总；非图片缓存按 180 天 mtime 回收，图片频道 30 天未使用回收。`.cache` 不提交到 Git。

STRATZ 访问分成两条构建/运行路径：`src/lib/stratzApi.ts` 承担构建期数据拉取，请求按 750ms 串行节流；`src/lib/stratzRuntime.ts` 承担运行时请求，按实例冷却，也能由构建入口以显式 `phase = build` 上下文调用。`src/lib/stratzQuota.ts` 是构建进程共享的熔断标记，构建期任一路径收到 429 后同一轮构建停止后续 STRATZ 查询。两条路径都会在等待限速或退避后重新检查冷却与共享熔断。`src/lib/ssrCache.ts` 支持过期加载失败时按 `staleMs` 回退旧值，也支持 `staleWhenNull` 在刷新返回空结果时保留有效旧值。复盘页 `loadMatchReview()` 先取 STRATZ（缓存键 `review:v6`），失败或空结果时按顺序尝试 24 小时内旧缓存和 OpenDota 公开单局（`src/lib/opendotaReview.ts`，5 分钟短期缓存）；OpenDota 故障会继续向上抛出。

限时活动由 `src/data/events.ts` 登记，`src/lib/eventLifecycle.ts` 判断 `upcoming / active / ended`，路由 `src/pages/events/[slug].astro`、首页入口和 sitemap 都只消费当前有效活动。`EVENT_GUIDE_SLUGS` 是正文白名单，需从模块导入供 Astro 隔离作用域的 `getStaticPaths()` 使用；路由再用 `EVENT_GUIDE_COMPONENTS` 把 slug 显式映射到正文组件，缺少映射时构建失败。活动页把登记项作为 props 传入独立正文组件，结束状态与复核日期不在正文写第二份。

迷乱奇境正文由 `scripts/buildMiliGuideData.ts` 从 Steam 聚合快照 `scripts/fixtures/midway-meta-stats-2026-12-18.json` 与玩家图鉴快照 `scripts/fixtures/midway-tujian-2026-12-17.json` 确定性生成 `src/data/miliGuideData.ts`；原始 fixture 类型与唯一热修别名集中在 `scripts/miliGuideFixtures.ts`，版本强度梯队另由 `src/data/miliGuideStrength.ts` 人工维护。页面用 `src/components/events/MiliGuide.astro`、`src/components/events/MiliSouvenirCard.astro`、`src/components/events/MiliUpgradeRows.astro` 渲染，`src/lib/miliUpgradeFormat.ts` 为 Astro 与浏览器共享四档格式化，`src/scripts/miliSouvenirBrowser.ts` 负责英雄切换、方向键、完整英雄强化展开与完整纪念品图鉴搜索。装备名称与图标统一登记在 `src/data/miliItemCatalog.ts`，当前 66 件中有 42 件走官方装备库、24 件活动装备托管在 `public/events/mili/items/`；25 件古董与 186 件纪念品图标分别托管在 `public/events/mili/antiques/` 和 `public/events/mili/souvenirs/`。阵容分工在 `src/data/miliGuideRoles.ts` 按稳定英雄数字 id 引用。地图回放由 `src/scripts/replayRenderer.ts` 负责离屏底图缓存与逐帧绘制，`src/scripts/matchPlayback.ts` 负责 DOM 接线、请求、播放控制与命中测试，`src/lib/replayPalette.ts` 从 `src/styles/global.css` 读取语义 token，`src/lib/replaySelection.ts` 管理悬停与选中，`src/lib/replayMoments.ts` 与 `src/lib/playbackSummary.ts` 共用 `src/lib/dotaMap.ts` 的 `nearestRoshanPit()`。

## Decisions

- 直播与 OB 入口只保留首页，不加入桌面或移动端主导航；限时活动也只放首页入口，不扩容主导航。
- STRATZ 429 不在一次请求内重试：运行时打开实例级冷却（`Retry-After` 缺失时默认 60 秒，范围 1 秒到 5 分钟），构建期入口显式传 `phase = build`，收到 429 后通过共享标记停止本轮后续查询。并发请求在等待限速或退避后、真正发起请求前重新检查状态。5xx 与 Cloudflare 挑战页仍保留有限重试。
- 复盘的 STRATZ 结果与轨迹在加载失败时可回退同实例 24 小时内的旧值；刷新成功但返回空结果时，`staleWhenNull` 也不得覆盖仍在兜底窗口内的有效旧值。STRATZ 与 OpenDota 都故障时保留真实异常，只有明确 404 或空对局才表示没有复盘。OpenDota 降级结果缓存 5 分钟，便于 STRATZ 恢复后尽快换回完整数据。
- 降级数据必须保留胜率模型、三路结果、IMP、眼位、逐秒轨迹等真实缺失，不用估算值补齐；OpenDota 曲线遇到 `null` 在缺口前截断，不画成零差值。降级页面、对抗明细、地图回放、提示词和本地分析缓存必须标注真实来源；OpenDota 降级页点击 AI 分析不请求 STRATZ 轨迹，避免混用两套来源。全员无 IMP 时整列隐藏，三路全缺时不显示空的“均势”卡片。赛后 AI 分析仍由读者主动点击，本地缓存键升至 `d2s-match-ai-v4`。
- 限时活动到点自动下线：实际下线时间为 `officialEndsAt` 与本站 `reviewBy` 更早者；`officialEndsAt` 未公布时保持 `null`，不能用复核截止冒充官方结束日期。坏配置失败关闭，下一次构建移除页面、首页入口和 sitemap 条目，已打开标签页刷新后才消失。
- 活动正文从路由接收登记项并据此渲染结束状态、复核日期与时效说明。白名单活动没有对应正文组件时构建期失败，不生成重定向回首页的空壳页。
- 当前「迷乱奇境」登记：2026-12-03 开始，官方截至 2026-12-18 未公布结束日期，本站复核截止 2027-01-18 00:00（UTC+8）。
- 迷乱奇境版本强度梯队由 `src/data/miliGuideStrength.ts` 人工维护，复核日为 2026-12-18，综合高难机制、成型速度、生存容错、12 月 15–17 日热修和公开高难构筑逐位分档。不得用 Steam 通关率阈值自动重算五档，也不能标成官方榜；Steam 通关率、出场率与样本人次独立展示为全服表现参考。
- 活动攻略派生统计以两份 fixture 为唯一输入并由生成脚本重建。核心装按携带率降序、同率按样本降序、再按 key 升序选前五；最高难构筑按难度、用时、构筑 id 排序。缺图装备或构筑不得静默丢弃，未登记装备、未知古董或纪念品、无法映射的英雄强化直接构建失败。
- 玩家图鉴快照固定为 2026-12-17、客户端版本 7038，包含 31 位英雄、25 件古董、186 件纪念品、569 条英雄强化和 5 项物品强化。纪念品和强化选取率来自 1,745 条难 5+ 公开胜利构筑，不是胜率；强化固定按普通、罕见、稀有、传说四档展示，`0` / `0%` 显示为 `—`，无公开样本必须保留 `null` 并显示“暂无样本”。全部 569 条英雄强化均进入数据和浏览器 payload，其中 553 条有样本、16 条无样本；同一强化 ID 的不同英雄形态以 `id + abilityName` 区分。纪念品统计带 `primary / flex / outside` 当前池状态，池外历史构筑单列、不进入当前池推荐；猴爪、影墟水晶、扭曲锯刃的来源空强化档位也必须明确保留，不推导补造。熊战士旧统计键只保留显式别名，正式 key 同时存在时优先正式 key，不做模糊前缀匹配。英雄古董池由生成层按价格降序、同价名称升序；四档格式化统一由 `src/lib/miliUpgradeFormat.ts` 提供，自检仍独立计算预期值与排序。
- 活动装备目录当前 66 件，其中 42 件常规装备走官方装备库，24 件活动装备图标托管在 `public/events/mili/items/`；25 张古董与 186 张纪念品本地 WebP 分别位于 `public/events/mili/antiques/` 与 `public/events/mili/souvenirs/`。图鉴条目与图标不声明适用 MIT 或 Apache-2.0，归属说明必须保留在 `NOTICE`。阵容分工按稳定英雄数字 id 引用，id 对不上时构建失败。英雄头像与常规装备仍依赖官方静态资源。
- 回放底图仍是真实坐标示意图，不引入游戏内贴图。静态地形与光晕缓存到离屏 canvas，每帧只绘制动态层；渲染器与控制器的职责分离，回放语义色统一读取主题 token，Canvas 渲染层只保留地形美术色。英雄用阵营描边头像 token，重叠自动错开并连回真实位置；肉山只写位置采样，不写成击杀，未知建筑只显示编号。
- 回放关键时刻与名单/画布共享选择状态，点击建筑或肉山时刻会暂停并跳转。选择与 pointer hover 分离，名单只在非触屏 `pointerenter` 与 `pointerleave` 更新 hover，键盘 focus 不写入 hover，点击切换或取消会清掉瞬态高亮。播放器提供播放暂停、倍速、眼位开关与重置，加载失败可重试，OpenDota 降级页不提供假的轨迹入口。
- 肉山坑位几何由关键时刻与打法摘要共用 `nearestRoshanPit()`，32 格离群阈值只在时间轴中维护。
- 赛事主源区分 `fresh / cache / stale / empty`，分别记录 Liquipedia 快照时间与 OpenDota 赛果时间；抓取失败不伪装实时，不用混合时间字段掩盖来源差异。
- OpenDota 历史索引连续回补 90 天并支持跨轮续传，90 天窗口超过单轮 20 页时保留最新连续片段，不从缺口另一端拼接旧索引。35 天赛果以独立单局进入日历；只有双方、时间与唯一性核验通过的小局才归入 Liquipedia 系列。单局比分是 `1:0`，击杀只标击杀，系列胜负数只统计 Liquipedia 系列。
- 比赛阵容明细统一要求正时长、胜负、10 名有效英雄选手、10 挑、至少 14 禁，由 `draftFieldsSatisfied()` 共用；完整明细才跳过重查。不完整明细刚完赛 24 小时内 30 分钟重试，其余 2 小时；系列缓存使用包含赛程输入的 v3 哈希并纳入 180 天清理。读取系列缓存和小局 id 必须经过统一结构校验与日历冲突检查；合并时可在当前核验总局数内保留缺失的旧局，越界旧局不得复活。
- 单局明细分批回补，正式构建每轮最多新增 200 场未缓存单局；开发模式跳过集中预取并按详情按需加载，离线构建只读缓存。只有拿到明细的单局进入静态路由，剩余数量进入健康指标并在后续轮次推进。
- 健康异常使用 `warning` / `metrics` 和构建警告呈现；GitHub Actions 输出非阻塞 `::warning`，不外发消息。页面分别展示赛程与赛果状态。
- 主赛程为空或退回种子时健康来源固定为 `empty` 并记录 `seedFallback`；OpenDota 历史未完整接续时记录 `historyComplete / historyResumeCursor / historyReason` 并告警。
- 比赛找不到时区分 `team / schedule / conflict / detail`，宁可暂缓也不靠模糊队名串场，冲突时不回退旧的不完整缓存。
- 阵容对比使用 0–100 相对指数（75% 号位 / 25% 对位，按可用项归一，限幅 15–85），它不是获胜概率；结果同时展示可信度与覆盖率。结构、时间曲线、分路对位与近期熟手只展示，不进入指数。模型文字解读只在用户点击时按需调用；号位分配优先位置出场占比，缺失样本不按 50% 充数，页面与提示词都必须标为中性估值或样本不足，不能写成实测胜率。
- 英雄趋势组件从显式英雄数据创建链接与图片，通过可见 id 事件响应筛选，不依赖英雄网格的 DOM、内联样式或节点克隆。
- 站点队名归一统一使用 `src/lib/teamNames.ts`；MCP 因独立运行时保留等价实现，并由检查脚本对账。

## Constraints

日常开发用 `develop`，发布用 `main`。推送、发布、版本号变更和 GitHub Release 分别需授权，遵循 `AGENTS.md`。Liquipedia 与 STRATZ 不得绕过限流或验证；不得用模糊队名硬配比赛。网页验收使用 Codex 内置浏览器，不自行启动外部 Chrome。不得在 CI 健康告警中自动发外部消息。

## Milestones

- 三阶段赛程、缓存与监控改造已提交：`56646ec`、`74fe7b0`。
- 2026-12-18 完成代码审查 13 项修复并提交：`f4e2fc3`（比赛数据与缓存）、`c7a780c`（阵容分析）、`3302ecb`（英雄趋势），文档与交接随后提交。
- 2026-12-18 发布 0.9.0 版本：版本提交 `bd8de1f` 已推送到 `develop`、`main` 并打标签；GitHub Release https://github.com/jackbi/dota2-yizhan/releases/tag/v0.9.0 ；生产部署工作流 `50217394102` 成功，Cloudflare Worker 版本 ID `7b8a0cfd-946a-41b8-8e9b-c67f34348ebd`；首页、英雄、阵容分析、资讯、赛事与比赛详情已线上验收。
- 2026-12-18 完成 STRATZ 429 退让、OpenDota 复盘降级、迷乱奇境限时攻略与自动下线机制，并完成第二轮代码审查修复（`07edb53`、`876b21e`、`8c20267`、`79e4dff`）。
- 2026-12-18 发布 0.9.1 版本：版本提交 `69dbec9` 已推送到 `develop`、`main` 并打标签 v0.9.1；GitHub Release https://github.com/jackbi/dota2-yizhan/releases/tag/v0.9.1 ；生产部署工作流 `50230280652` 成功，Cloudflare Worker 版本 ID `01ba5c14-11ee-427f-9ece-f75d88509be2`；线上首页、迷乱奇境活动攻略页、sitemap 与复盘 `9151211959` 已通过 HTTP 和 Codex IAB 验收，复盘页正常显示 STRATZ 数据。
- 2026-12-18 完成迷乱奇境图片化攻略与地图回放重做：活动统计与装备目录修复、MIT 许可、回放渲染拆分、主题色与选择修复及自检已包含在 v0.9.2 中。
- 2026-12-18 发布 0.9.2 版本：版本提交 `1eba3b5` 已推送到 `develop`、`main` 并打标签 v0.9.2；GitHub Release https://github.com/jackbi/dota2-yizhan/releases/tag/v0.9.2 ；生产部署工作流 `50244576127` 成功，Cloudflare Worker 版本 ID `0d7d3c78-f093-45bc-9171-44e8ee6d9cc2`；首页、迷乱奇境攻略页、复盘 `9151211959`、sitemap 与新增 PNG 已完成线上 HTTP 验收，Codex IAB 复验活动页与回放页的桌面/移动端、图片加载、轨迹载入、4× 播放、暂停和重置均正常。生产构建仍有 20 场队伍未识别、7 场未定位小局、1 场赛制或比分冲突以及 Liquipedia 主赛程旧快照告警。
- 2026-12-18 完成迷乱奇境攻略第二轮内容补齐：人工版本强度梯队、31 位英雄完整古董池、186 件纪念品图鉴、纪念品四档强化与 5 项通用物品强化已随功能提交 `21c115e` 进入 `develop`，并纳入 v0.10.0 发布。
- 2026-12-18 完成迷乱奇境攻略第二轮代码审查修复：完整保留 569 条英雄强化并区分 553 条有样本与 16 条无样本，分离池外历史纪念品，明确 3 件无强化档位来源条目，共享 fixture 类型与四档格式化，将古董池排序移到生成层。修复提交 `add4198` 已完成全仓检查、离线构建与 Codex IAB 桌面/移动端验收，并纳入 v0.10.0 发布。
- 2026-12-18 发布 0.10.0 版本：版本提交 `4dbb8f0` 已推送到 `develop`、`main` 并打标签 v0.10.0；GitHub Release https://github.com/jackbi/dota2-yizhan/releases/tag/v0.10.0 ；生产部署工作流 `50261211096` 成功，Cloudflare Worker 版本 ID `8f2d6e98-ef89-42a3-9f99-e8780653626b`；线上迷乱奇境攻略页完成 HTTP 与 Codex IAB 桌面/移动端验收，31 位英雄强度梯队、25 件古董总览与 31 行完整古董池、186 件纪念品、569 条英雄强化、池外历史样本、无样本提示、三件空强化来源说明及 1,133 张图片加载均正常，控制台无错误或警告。

## Docs Index

`docs/data-sources.md`、`docs/deploy.md`、`docs/draft.md`、`docs/replay.md`、`docs/events.md`、`docs/handoff/CURRENT.md`。未引用外部知识库文档。
