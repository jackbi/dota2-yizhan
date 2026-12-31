---
handoff_schema: 1
updated_at: "2026-12-31T14:47:18+08:00"
updated_by: "Codex"
repo_root: "/Users/jiangwenbin/Documents/mine/hengran/hengran-dota2/site"
git_available: true
branch: "develop"
detached: false
recorded_head: "1c7c58fa4fe337095c120f85bfecc2b3f763c42b"
head_subject: "docs(handoff): 记录 v0.10.0 发布与线上验收"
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

将已验收的迷乱奇境第二轮攻略更新发布为 v0.10.0，完成推送、生产部署、GitHub Release 与线上页面验收。

## Status

2026-12-18，v0.10.0 已发布。版本提交 `4dbb8f0` 已推送到远端 develop 与 main，标签 v0.10.0 已推送，GitHub Release 已创建，生产重建工作流 `50261211096` 成功，Cloudflare Worker 当前版本为 8f2d6e98-ef89-42a3-9f99-e8780653626b。线上 https://dota2.hiwenbin.com/events/mili/ 已通过 HTTP 与 Codex 内置浏览器桌面、移动端验收；本交接文档在发布后单独提交，不改变发布标签指向。

2026-12-31 刷新新会话交接检查点。已完成 Git 状态与交接一致性核对；本次没有重新抓取线上页面、重新部署或重新执行发布验收，下面的发布与线上验收记录均保持 2026-12-18 的实际结果口径。

## Completed

### 1. 迷乱奇境攻略内容

- 人工维护的版本强度梯队覆盖 31 位英雄，分「夯、强、稳、弱、拉」五档，明确是本站编辑判断，不使用全服通关率阈值自动计算。
- 25 件古董总览与 31 位英雄完整古董池均已上线，每个英雄行按价格降序展示可刷古董图标。
- 186 件纪念品图鉴、四档强化数值和 569 条英雄强化全部进入页面；其中 553 条有公开高难构筑样本，16 条保留 `null` 并明确显示“暂无样本”。
- 纪念品按英雄展示当前英雄池、扩展池与高频强化，支持英雄切换、方向键切换、完整强化展开、纪念品搜索与四档数值查看。

### 2. 审查口径修复

- 玛尔斯的青蛙铃铛与朗戈的巫毒法杖属于历史构筑样本但当前池外，页面单列为“当前池外”，不进入当前推荐。
- 猴爪、影墟水晶、扭曲锯刃的来源未列出强化档位，页面明确说明并仅展示名称、图标与价格。
- 共享 fixture 类型、四档格式化与生成层排序已统一，避免服务端与浏览器展示口径漂移。

### 3. 版本、推送与发布

- `package.json` 与 `mcp/package.json` 版本号均已更新为 0.10.0，版本提交为 `4dbb8f0`（chore(release): 版本号定为 0.10.0）。
- 远端 develop、main 与标签 v0.10.0 均已推送；`main` 通过 fast-forward 对齐 `develop`。
- GitHub Release：https://github.com/jackbi/dota2-yizhan/releases/tag/v0.10.0 ，标题 v0.10.0，正式版且非草稿。
- 手动触发 `.github/workflows/rebuild.yml`，运行 `50261211096`（job `155020053384`）成功；Cloudflare 上传 2,111 个文件，部署成功，当前 Worker 版本 ID 为 8f2d6e98-ef89-42a3-9f99-e8780653626b。

### 4. 线上验收

- `https://dota2.hiwenbin.com/events/mili/` 返回 HTTP 200，页面标题为“迷乱奇境攻略：强度梯队、古董池、纪念品强化与出装图鉴 · DOTA2 驿站”。
- 线上内嵌 payload 与页面 DOM：31 位英雄、5 档强度梯队、25 件古董总览、31 行英雄古董池、186 件纪念品、569 条英雄强化。
- 玛尔斯与朗戈在线切换正常，均显示“历史构筑中的当前池外样本 / 当前池外”；风行者完整强化 18 条中包含 1 条“暂无样本 / 公开胜利构筑中暂未出现”。
- 搜索“扭曲锯刃”“猴爪”“影墟水晶”均得到“找到 1 / 186 件”，展开后均显示“图鉴来源未列出强化档位，当前仅展示名称、图标与价格。”
- 图片加载：页面共 1,133 张图片，强制加载剩余懒加载图片后全部完成，破图数为 0；强度梯队 31 张、古董区 451 张全部加载。
- 浏览器控制台：无 error 或 warn。
- 移动端（Chrome 设备模拟 390×844、DPR 3、移动与触控）：页面 `clientWidth = scrollWidth = 390`，无整页横向溢出；英雄标签条为容器内 `overflow-x: auto` 横向滚动，搜索框、强度、古董与纪念品区域均在视口内。

## Decisions

- 本轮为功能发布，版本号采用 0.10.0，而不是补丁版本。
- Release 说明按「新增 / 优化 / 修复 / 其他变更」分类，末尾保留 v0.9.2...v0.10.0 完整变更链接。
- 迷乱奇境强度梯队保持人工编辑判断，不与 Steam 通关率混为一谈。
- 当前池外历史纪念品、缺失强化样本与来源缺失档位必须继续如实标注，不得用 0 或扩展池伪造。
- GitHub Release 与生产部署已完成；后续发布仍遵循推送、发布、版本号与 Release 分别授权的约束。

## Risks And Blockers

- 无发布阻塞。后续若上游热修、英雄池或图鉴变动，需要更新 fixture、人工强度判断与生成数据后重新发布。
- 本次线上验收使用 Codex 内置浏览器与 390×844 设备模拟，未做实体手机触控测试。
- 2026-12-18 之后未重新核验线上页面、Cloudflare 当前部署或活动状态；新会话若继续做线上改动，应先重新检查实时状态。
- 生产构建仍会输出站点已有数据源状态与缓存告警，属于站点持续运行中的上游波动，不影响本次发布成功。

## Pending

- 无待处理的发布或线上修复事项。

## Next Steps

1. 后续若迷乱奇境再次热修或加池，先更新 `scripts/fixtures/` 快照与 `src/data/miliGuideStrength.ts`，重跑生成器和 `pnpm check` 后走新版本发布。
2. 定期检查 Cloudflare 定时重建工作流与线上活动页，活动超过 `reviewBy` 后由生命周期机制自动下线。

## Key Files

- 版本与发布：`package.json`、`mcp/package.json`、`.github/workflows/rebuild.yml`。
- 活动数据：`scripts/fixtures/midway-meta-stats-2026-12-18.json`、`scripts/fixtures/midway-tujian-2026-12-17.json`、`src/data/miliGuideStrength.ts`、`src/data/miliGuideData.ts`。
- 展示与交互：`src/components/events/MiliGuide.astro`、`src/components/events/MiliSouvenirCard.astro`、`src/components/events/MiliUpgradeRows.astro`、`src/scripts/miliSouvenirBrowser.ts`、`src/lib/miliUpgradeFormat.ts`。
- 自检与文档：`scripts/miliGuide.check.ts`、`docs/events.md`、`docs/handoff/CURRENT.md`、`docs/handoff/STATE.md`。

## Validation

- 使用 `/usr/local/bin/pnpm` 并关闭运行前依赖校验执行全仓 check：通过，包含 `scripts/miliGuide.check.ts` 11 组断言与版本号一致性检查（两边都是 0.10.0）。
- `git diff --check`：通过。
- `TOURNAMENTS_OFFLINE=1 /usr/local/bin/pnpm exec astro build -- --outDir ./node_modules/.release-0.10.0`：构建成功；实际由 Astro 写入默认 `dist`，供发布前本地产物校验。
- Git 推送：`develop`、`main` 与标签 v0.10.0 均成功。
- GitHub Release 回读：isDraft=false、isPrerelease=false、tagName=v0.10.0、targetCommitish=main，正文包含完整变更链接。
- GitHub Actions：运行 `50261211096` 的安装、全仓检查、构建、Cloudflare 部署、百度与 IndexNow 推送全部成功。
- Cloudflare 部署日志：`Uploaded 2111 of 2111 assets`，`Deployed dota2-yizhan triggers`，`Current Version ID: 8f2d6e98-ef89-42a3-9f99-e8780653626b`。
- 线上 HTTP：`curl https://dota2.hiwenbin.com/events/mili/` 返回 HTTP 200，Cloudflare 缓存 MISS，HTML 约 1.2 MB，标题正确。
- 线上 Codex 内置浏览器验收：结构与数据计数正确；玛尔斯、朗戈当前池外样本正常；风行者无样本强化正常；三件空强化纪念品提示正常；1,133 张图片全部加载且 0 破图；控制台无 error/warn；390×844 设备模拟无整页横向溢出。
- 未验证：实体手机触控、其他页面的逐页回归；本次仅对发布目标活动页和其静态资源做线上验收。
- 2026-12-31 交接刷新仅核验 Git 与文档状态，未重新执行测试、构建或线上访问。

## Knowledge Base References

None
