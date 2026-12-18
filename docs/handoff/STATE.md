# Project State

## Project

DOTA2 驿站，已上线的玩家资讯、资料、直播与对战工具站。

## Stack

Astro、TypeScript、Tailwind CSS、pnpm、Cloudflare Workers 和 GitHub Actions。

## Architecture

`src/pages` 提供预渲染页和少量按请求渲染接口。`src/lib` 负责上游抓取、纯逻辑、原子构建缓存与健康记录。`src/worker/index.ts` 定时触发 `.github/workflows/rebuild.yml`，发布 `main` 产物；静态列表与动态翻页需要对齐。构建期联网刷新上游，离线构建从 `.cache` 读取数据并写构建报告，因此不含联网才取得的进行中比赛。

数据源健康记录写入 健康目录下每个来源的 JSON，构建结束统一汇总；非图片缓存按 180 天 mtime 回收，图片频道 30 天未使用回收。`.cache` 不提交到 Git。

## Decisions

- 直播与 OB 入口只保留首页，不加入桌面或移动端主导航。
- 赛事主源区分 `fresh / cache / stale / empty`，分别记录 Liquipedia 快照时间与 OpenDota 赛果时间；抓取失败不伪装实时，不用混合时间字段掩盖来源差异。
- OpenDota 历史索引连续回补 90 天，35 天赛果以独立单局进入日历；只有双方、时间与唯一性核验通过的小局才归入 Liquipedia 系列。单局比分是 `1:0`，击杀只标击杀，系列胜负数只统计 Liquipedia 系列。
- 比赛阵容明细统一要求正时长、胜负、10 名有效英雄选手、10 挑、至少 14 禁；完整明细才跳过重查。不完整明细刚完赛 24 小时内 30 分钟重试，其余 2 小时；系列缓存使用包含赛程输入的 v3 哈希并纳入 180 天清理。
- 单局明细分批回补，默认每轮最多新增 200 场未缓存单局；只有拿到明细的单局进入静态路由，剩余数量进入健康指标并在后续轮次推进。
- 健康异常使用 `warning` / `metrics` 和构建警告呈现；GitHub Actions 输出非阻塞 `::warning`，不外发消息。页面分别展示赛程与赛果状态。
- 比赛找不到时区分 `team / schedule / conflict / detail`，宁可暂缓也不靠模糊队名串场，冲突时不回退旧的不完整缓存。
- 阵容对比使用 0–100 相对指数（75% 号位 / 25% 对位，按可用项归一，限幅 15–85），它不是获胜概率；结果同时展示可信度与覆盖率。结构、时间曲线、分路对位与近期熟手只展示，不进入指数。模型文字解读只在用户点击时按需调用；号位分配优先位置出场占比，缺失样本不按 50% 充数。

## Constraints

日常开发用 `develop`，发布用 `main`。推送、发布分别需授权，遵循 `AGENTS.md`。Liquipedia 不得绕过限流或验证；不得用模糊队名硬配比赛。网页验收使用 Codex 内置浏览器。不得在 CI 健康告警中自动发外部消息。

## Docs Index

`docs/data-sources.md`、`docs/deploy.md`、`docs/draft.md`、`docs/handoff/CURRENT.md`。未引用外部知识库文档。
