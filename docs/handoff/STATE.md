# Project State

## Project

DOTA2 驿站，已上线的玩家资讯、资料、直播与对战工具站。

## Stack

Astro、TypeScript、Tailwind CSS、pnpm、Cloudflare Workers 和 GitHub Actions。

## Architecture

src/pages 提供预渲染页和动态接口。src/lib 负责上游抓取、纯逻辑与构建缓存。src/worker/index.ts 定时触发 .github/workflows/rebuild.yml，发布 main 产物。静态列表与动态翻页需要对齐。构建期联网刷新上游，离线构建只读 `.cache`，因此不含联网才取的进行中比赛。

## Decided Behavior

- 直播与 OB 入口只保留在首页，不加入桌面或移动端主导航。
- 比赛阵容按 Valve 小局 ID、双方队伍 ID 与时间窗核对后挂到日历系列。缺数据区分 `team`、`schedule`、`conflict`、`detail`；冲突时宁可不展示，不能串场或回退不完整缓存。
- 阵容对比使用 0–100 相对指数（75% 号位 / 25% 对位，按可用项归一，限幅 15–85），它不是获胜概率；结果同时展示可信度与覆盖率。结构、时间曲线、分路对位与近期熟手只展示，不进入指数。模型文字解读只在用户点击时按需调用。
- 号位分配优先使用位置出场占比，胜率只做小幅修正，缺失样本不按 50% 充数。

## Constraints

日常开发用 `develop`，发布用 `main`。推送、发布分别需授权，遵循 `AGENTS.md`。Liquipedia 不得绕过限流或验证；不得用模糊队名硬配比赛。

## Docs Index

`docs/data-sources.md`、`docs/draft.md`、`docs/handoff/CURRENT.md`。未引用外部知识库文档。
