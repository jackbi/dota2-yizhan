# Project State

## Project

DOTA2 驿站，已上线的玩家资讯、资料、直播与对战工具站。

## Stack

Astro、TypeScript、Tailwind CSS、pnpm、Cloudflare Workers 和 GitHub Actions。

## Architecture

`src/pages` 提供预渲染页和少量按请求渲染接口。`src/lib` 负责上游抓取、纯逻辑、原子构建缓存与健康记录。`src/worker/index.ts` 定时触发 `.github/workflows/rebuild.yml`，发布 `main` 产物；静态列表与动态翻页需要对齐。构建期联网刷新上游，离线构建从 `.cache` 读取数据并写构建报告，因此不含联网才取得的进行中比赛。

数据源健康记录写入 健康目录下每个来源的 JSON，构建结束统一汇总；非图片缓存按 180 天 mtime 回收，图片频道 30 天未使用回收。`.cache` 不提交到 Git。

OpenDota 职业历史与分页逻辑集中在纯函数 `backfillHistory()`；未完成的最新连续片段保存在 OpenDota 缓存目录的 pro-history-segment 文件，仅接上已核验数据后才合并主历史并清除片段。英雄趋势由显式数据 Props 接收英雄列表，通过 `hero-filter-change` 事件与网格筛选联动。

## Decisions

- 直播与 OB 入口只保留首页，不加入桌面或移动端主导航。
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

日常开发用 `develop`，发布用 `main`。推送、发布分别需授权，遵循 `AGENTS.md`。Liquipedia 不得绕过限流或验证；不得用模糊队名硬配比赛。网页验收使用 Codex 内置浏览器。不得在 CI 健康告警中自动发外部消息。

## Milestones

- 三阶段赛程、缓存与监控改造已提交：`56646ec`、`74fe7b0`。
- 2026-12-18 完成代码审查 13 项修复并提交：`f4e2fc3`（比赛数据与缓存）、`c7a780c`（阵容分析）、`3302ecb`（英雄趋势），文档与交接随后提交。
- 2026-12-18 发布 `v0.9.0`：版本提交 `bd8de1f` 已推送到 `develop`、`main` 并打标签；GitHub Release https://github.com/jackbi/dota2-yizhan/releases/tag/v0.9.0 ；生产部署工作流 `50217394102` 成功，Cloudflare Worker 版本 ID `7b8a0cfd-946a-41b8-8e9b-c67f34348ebd`；首页、英雄、阵容分析、资讯、赛事与比赛详情已线上验收。

## Docs Index

`docs/data-sources.md`、`docs/deploy.md`、`docs/draft.md`、`docs/handoff/CURRENT.md`。未引用外部知识库文档。
