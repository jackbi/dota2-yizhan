---
handoff_schema: 1
updated_at: "2026-12-17T17:31:00+08:00"
updated_by: "Codex"
repo_root: "/Users/jiangwenbin/Documents/mine/hengran/hengran-dota2/site"
git_available: true
branch: "develop"
detached: false
recorded_head: "e282880e8f1976205f330a43ef07b561903eb9e1"
head_subject: "feat(draft): 用相对指数与证据覆盖重构阵容对比"
upstream: null
ahead: 0
behind: 0
worktree_dirty: false
dirty_code_files: []
dirty_handoff_files: []
code_worktree_fingerprint: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
---

# Project Handoff

## Objective

完成用户批准的三阶段改版：先解决比赛 BP / 阵容数据缺失与匹配逻辑，再修正阵容分析口径，最后按新版站点风格收敛页面。直播与 OB 只保留首页入口，不加入主导航。

## Status

validated — 2026-12-17 17:31 CST。三阶段代码与文档已完成，本地 `develop` 上代码提交为 `ccb8808`（比赛数据修复）和 `e282880`（阵容分析重构），交接文档随后单独作为 docs 提交。未推送远程，未发布生产。本地预览 `http://127.0.0.1:4387/` 当前运行的是刷新过上游数据的联网构建产物。

## Completed

- 比赛数据（`ccb8808`）：
  - Liquipedia 外部链接提取 Valve 小局 ID（`gameIds`）作为候选线索；OpenDota `proMatches` 回补 90 天滚动索引（最多 20 页、每页 100 条），保留完整性标记，避免停更后沿用断档缓存。
  - 队名解析先按精确名称、明确的 wiki / 去掉末尾 `Esports` 的别名匹配，队标命中会回查队伍信息，不做模糊搜索；缺一方时从已识别队的 STRATZ 当周赛程找对手 ID，再按 ID 取准确队名并严格核对；不合并 `(youth)`、`(academy)` 等不同建制。
  - 候选按 Valve 小局 ID 合并，逐局核对双方队伍与时间窗；支持 `od-<matchId>` 直接小局 ID；STRATZ 系列关系不可用时回落时间相近候选，仍逐局核验。
  - 只有完整系列才跳过重查；缓存按字段完整度合并并保留权威局号；发现系列局数超过 BO、胜场超过日历比分或总局数超过比分之和时判为 `conflict`，不展示且不回退旧的不完整缓存。
  - 比赛页区分 `team`、`schedule`、`conflict`、`detail` 四类缺数据原因并分别提示；赛事主表本身在读取旧缓存时也会去重。
- 阵容分析（`e282880`）：
  - 号位分配优先使用原始位置出场占比 `positionUsage`，胜率只在常用位置做小幅修正；缺失样本不再伪装成 50%，单边没有可用号位样本时不比较号位项。
  - 对位以 25 格为固定分母并按场次收缩；综合权重为 75% 号位 / 25% 对位，可用项按权重归一；输出 0–100 相对优势指数（限幅 15–85），并明确它不是获胜概率或胜率。旧 `winRate` / `edge` 契约已删除。
  - 结果卡同时展示号位 / 对位覆盖率与可信度；结构分、时间曲线、分路对位、近期熟手只作证据展示，不计入相对指数。
  - 默认页签改为「阵容对比」，支持手动 1–5 号位、自动排位和移除英雄；阵容或号位变化后旧结果立即隐藏；无样本号位显示「胜率样本不足」；文字解读改为有配置时单独点击生成，不再自动调用模型。
  - 修复 `renderVerdict` 内局部 `const ai` 遮蔽模型配置导致的 TDZ `ReferenceError`，并在 `draftPage.check.ts` 加回归断言。
  - 联网构建刷新 STRATZ 英雄对位 4,912 对（≥200 场），新英雄贝格至友（id 150）已有 127 组对位与全部 5 个号位的样本。
- 文档：`docs/data-sources.md`、`docs/draft.md` 已更新到新口径，并同步本交接。

## Pending

- 用户验收本地预览效果。
- 推送 `develop`、合并到发布分支、部署生产均未执行，也未获授权。
- 生产发布后需要回读线上 `/draft/`、代表性比赛页与构建日志覆盖率。

## Decisions

- 直播和 OB 只保留首页入口，不重新加入桌面或移动端主导航。
- 阵容对比以相对指数、可信度和覆盖率表达，不命名为胜率；模型只做按需文字解读。
- 比赛数据抓不到时宁可不展示，也不能靠模糊队名把别的比赛挂到当前日历；状态提示必须说明具体缺数据原因。
- 未获授权不执行 `git push`、`wrangler deploy` 或站点定时重建。

## Validation

- `/usr/local/bin/pnpm check`：通过（exit 0），包含 `matchHistory.check.ts`、`matchSeries.check.ts`、`liquipedia.check.ts`、`draftVerdict.check.ts`（11 组）、`draftPrompt.check.ts`、`draftPage.check.ts`（69 个 id / 52 个脚本引用，含 `const ai` 遮蔽回归）与 `mcp.check.mjs`。
- `TOURNAMENTS_OFFLINE=1 /usr/local/bin/pnpm build --outDir ./node_modules/.preview-final`：通过；读取缓存中的 218 场已结束比赛，匹配 165 个系列、363 个小局（STRATZ 266），覆盖率 75.7%；未匹配 53 场（队伍未识别 27、未定位小局 17、赛制或比分冲突 9、明细待同步 0）。`/draft/` 预渲染 128 个英雄、对位 4,912 对。
- `/usr/local/bin/pnpm build --outDir ./node_modules/.preview-online`（联网）：通过，耗时约 5 分 31 秒。赛事源 Liquipedia / OpenDota 成功，已开赛 222 场（218 已结束 + 4 进行中）匹配 169 个系列、367 个小局（STRATZ 266），覆盖率 76.1%；未匹配 53 场（同上）。STRATZ 英雄对位 4,912 对、时间曲线 128 英雄、线上对位 7,563 格 / 3,291 格（线上对手 / 同路搭档）均为联网刷新。构建时 Wrangler 写本机日志出现 EPERM 警告，不影响构建产物。
- IAB 实机：离线构建已在桌面 `1114×1313` 与移动 `390×844` 验证阵容对比默认页、双方十人录入、自动排位、手动下拉换位后旧结果立即消失、移除英雄后按钮禁用、补齐后重新分析恢复、缺样本显示「胜率样本不足」、整局 BP 推演与 BP 对练正常，且无横向溢出或越界按钮；首页主导航没有直播 / OB，首页保留两个入口。刷新对位缓存后的联网构建产物在 `/draft/` 再次分析同一组已持久化的阵容，实际显示相对指数 51 : 49、可信度「中」、号位样本 10/10 · 20,913 场、对位覆盖 10/25 · 3,758 场、分路对位 −3.6% : 6.8% 及结构 / 线上对位明细，非零对位与分路证据的浏览器展示由此确认。
- 比赛页产物检查：`lp-1793712600-nemiga-gaming-cyberhero` 显示「局数或比分与赛程不一致…暂缓」，`lp-1791630000-legion-wiz-memphis-4` 显示队伍未识别，`lp-1792100700-amaru-gaming-team-revenant` 显示未定位小局，`lp-1793469600-level-up-academy-old-blood` 显示「已同步 3 / 3 局」。
- `git diff --check`：通过。

## Risks And Blockers

- 本轮没有执行真实模型调用。提示词契约、MCP 返回和按钮按需调用逻辑已由单测 / 静态检查覆盖；2026-09-30 的 DeepSeek 验证属于旧版口径。配置 key 后手动点击「生成文字解读」的线上链路仍待实测。
- 未做生产部署后回归、真机或完整性能测试；当前预览只是本机 Node 服务。
- 上游可能限流或要求验证：本轮联网构建中 Reddit 返回 429、活跃战队门户抓取失败而回退过期缓存；Liquipedia 本轮成功，但后续失败时赛事与阵容覆盖会退回最近缓存。
- `.cache` 不随 Git 提交。线上构建首次刷新时需要重新拉取新的 STRATZ 对位；若该轮上游不可用，新英雄相关对位会暂时缺失，下一轮构建才会补齐。

## Next Steps

1. 用户在本地预览验收 `/draft/` 的文案、排位交互与结果卡。
2. 获授权后再推送 `develop`、合并发布并部署；上线后回读 `/draft/`、代表性比赛页和构建覆盖率。
3. 如需验收模型文字解读，在 `/settings/` 配置测试 key 后手动点击按钮，确认成功与失败回落；不要把 key 写进仓库。
4. 后续继续提高比赛覆盖率时，先看 `team`（27 场）与 `schedule`（17 场）；`conflict`（9 场）继续保持不展示，避免串场。

## Key Files

- 比赛数据：`src/lib/matchDraft.ts`、`src/lib/matchSeries.ts`、`src/lib/matchHistory.ts`、`src/lib/teamNames.ts`、`src/lib/opendota.ts`、`src/lib/stratzApi.ts`、`src/lib/tournamentsApi.ts`、`src/lib/liquipediaParse.ts`、`src/pages/matches/[id].astro`、`scripts/matchHistory.check.ts`、`scripts/matchSeries.check.ts`。
- 阵容分析：`src/lib/draftData.ts`、`src/lib/draftScore.ts`、`src/lib/draftVerdict.ts`、`src/lib/draftPrompt.ts`、`src/lib/draftFoe.ts`、`src/pages/draft.astro`、`src/scripts/draftBoard.ts`、`mcp/tools.mjs`、`scripts/draft*.check.ts`。
- 构建与文档：`astro.config.mjs`、`package.json`、`docs/data-sources.md`、`docs/draft.md`。
- 本地预览：`node_modules/.preview-online`（当前 4387 端口）、`node_modules/.preview-final`（离线构建）。

## Knowledge Base References

None
