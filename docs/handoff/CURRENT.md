---
handoff_schema: 1
updated_at: "2026-12-18T16:52:16+08:00"
updated_by: "Codex"
repo_root: "/Users/jiangwenbin/Documents/mine/hengran/hengran-dota2/site"
git_available: true
branch: "develop"
detached: false
recorded_head: "add419835512d69257706586741f19ba1a0e8274"
head_subject: "fix(events): 修正迷乱奇境图鉴数据口径"
upstream: null
ahead: 0
behind: 0
worktree_dirty: true
dirty_code_files: ["docs/events.md"]
dirty_handoff_files: ["docs/handoff/CURRENT.md", "docs/handoff/STATE.md"]
code_worktree_fingerprint: "1f494b97cc7eb1ea420f9d072570e005236a19196bdb39bcdfc8eee50beb5ff8"
---

# Project Handoff

## Objective

修复迷乱奇境攻略第二轮代码审查发现的 9 项口径、数据完整性与实现问题，完成重新验证并在 `develop` 本地提交；不推送、不部署、不改版本号或 Release。

## Status

2026-12-18，`develop`，当前功能提交 `add4198`（`fix(events): 修正迷乱奇境图鉴数据口径`），位于上一轮活动攻略提交 `e5a1928` 之后。代码、生成数据、自检、离线构建与 Codex IAB 桌面/移动端验收均完成。`docs/events.md` 与两份 handoff 正在工作区等待一个独立文档提交；尚未推送、部署、改版本号或创建 Release。

## Completed

### 1. 英雄强化完整性与缺失样本

- `MILI_HEROES[*].augments` 从每位英雄前 8 条统计改为图鉴完整清单，31 位英雄合计 569 条全部进入生成数据和浏览器 payload。
- 当前快照中 553 条有难 5+ 公开胜利构筑样本，16 条没有样本。无样本条目的 `pickRate` 与 `sample` 保持 `null`，页面显示“暂无样本”，不再伪装成 0% 或 50%。
- 每位英雄面板仍先显示前 8 条有样本的高频强化，并增加可展开的完整强化清单；凯、巨魔战将、贝格至友的同一强化 ID 多形态条目按 `id + abilityName` 完整保留，不误删形态。
- 熊战士正式 key 与热修旧 key 同时存在时优先采用正式 key，`ursa_fury_swipes_dc_bonus_reset_time` 不再作为重复条目叠进同一位英雄。

### 2. 纪念品当前池状态与来源缺口

- `MiliSouvenirPick` 增加 `availability: primary | flex | outside`，由生成阶段对照当前英雄池计算。
- 玛尔斯的青蛙铃铛与朗戈的巫毒法杖只作为 `outside` 历史构筑样本保留，从当前可刷池的 8 件推荐中排除，并在英雄面板单独展示“历史构筑中的当前池外样本 / 当前池外”，不再标成“扩展池”。
- 图鉴来源未列出猴爪、影墟水晶、扭曲锯刃的强化档位。生成器保留空数组，页面明确说明来源未列出，只展示已知名称、图标与价格，不臆造四档数值。

### 3. 结构去重与派生位置

- 新增 `scripts/miliGuideFixtures.ts`，集中原始 fixture 类型与唯一熊战士热修别名；生成器和自检不再各自复制原始接口。
- 新增 `src/lib/miliUpgradeFormat.ts`，Astro 服务端组件与浏览器脚本统一使用同一套 `0` / `0%` → `—`、档位分隔符和强化行格式化。
- 浏览器脚本改为从生成数据导入 `MiliHeroAugment` 等类型，样本口径从内嵌 payload 的 communityBuilds 与 communityMinDifficulty 字段读取，不再写死 1,745。
- 25 件英雄古董池的“价格降序、同价名称升序”移到生成数据阶段，页面直接消费，不再在渲染层重排。
- 完整纪念品图鉴的 `<summary>` 已改为纯 phrasing 内容，不再直接包含块级 `<div>`。

### 4. 文档

- `docs/events.md` 已更新 569 条强化的 553/16 口径、`outside` 历史样本、3 件无强化档位条目、共享模块职责与新的自检范围。

## Decisions

- 当前可刷纪念品推荐只展示 `primary` / `flex`；历史构筑出现但当前池外的样本另列，保留事实同时避免误导当前选择。
- 缺失英雄强化样本必须保留 `null` 并显示“暂无样本”，不能补成 0%。图鉴来源没有强化档位的 3 件纪念品不推导或补造四档。
- 古董池顺序、纪念品可用状态和强化缺失状态属于数据事实，在生成层完成；服务端与客户端共享展示格式化，但自检保留独立预期计算和断言。
- 本轮只做本地提交。推送、生产发布、版本号与 GitHub Release 均未获得本轮授权。

## Risks And Blockers

- 攻略仍基于固定快照：统计采集日 2026-12-18，图鉴日期 2026-12-17、客户端版本 7038。上游热修、加池或移除条目后需要替换 fixture 并重新生成。
- 569 条是图鉴条目数，其中同一数值 ID 可因英雄双形态对应不同 `abilityName`；去重断言按 `id + abilityName`，不能改回仅按 ID 去重。
- 离线构建仍带既有赛事数据告警：Liquipedia 主表旧快照，系列 172/218，另有 OpenDota 单局；与本轮活动修复无关。
- 本轮没有重新抓取 Steam、图鉴站点或线上数据，也没有实体手机触控测试。

## Pending

- 提交 `docs/events.md`、`docs/handoff/CURRENT.md` 与 `docs/handoff/STATE.md` 的文档更新。
- 推送、发布、版本号变更和 Release 均等待后续明确授权。

## Next Steps

1. 用独立 docs 提交保存本轮文档与交接，然后确认 `git status` 干净。
2. 等待推送/发布授权；发布前重新执行目标环境构建与线上 IAB 验收。
3. 后续若新增热修或图鉴快照，先替换两份 fixture、运行生成脚本，再核对 569/553/16、池外样本与 3 件空强化状态是否随来源变化。

## Key Files

- 数据生成与结构：`scripts/buildMiliGuideData.ts`、`scripts/miliGuideFixtures.ts`、`src/data/miliGuideData.ts`。
- 展示与交互：`src/components/events/MiliGuide.astro`、`src/components/events/MiliUpgradeRows.astro`、`src/scripts/miliSouvenirBrowser.ts`、`src/lib/miliUpgradeFormat.ts`。
- 自检：`scripts/miliGuide.check.ts`。
- 文档：`docs/events.md`、`docs/handoff/CURRENT.md`、`docs/handoff/STATE.md`。

## Validation

- `node --experimental-strip-types scripts/buildMiliGuideData.ts`：成功重建，输出 31 位英雄、25 件古董、186 件纪念品、66 件目录装备。
- `node --experimental-strip-types scripts/miliGuide.check.ts`：11 组断言全部通过，覆盖 569 条完整强化、553 条有样本、16 条无样本、两条池外历史样本、3 件无强化档位条目、古董池数据层排序、共享格式化和静态接线。
- 使用 pnpm 并关闭运行前依赖校验执行全仓 check：检查链通过；线上英雄俗称对账因网络隔离跳过，其余断言通过。
- `git diff --check`：通过。
- `TOURNAMENTS_OFFLINE=1 ./node_modules/.bin/astro build --outDir ./node_modules/.preview-mili19`：构建成功，活动页生成；Wrangler 本机日志 EPERM 警告不影响产物。
- Codex IAB 桌面验收（1114×1313）：31 个英雄 tab 正常渲染，默认面板已加载；payload 含 569 条强化、16 条无样本、meta 为 1,745 条/难 5+。切换到玛尔斯和朗戈时，池外历史样本独立展示“当前池外”，当前推荐中没有错误“扩展池”；朗戈完整强化展开为 16 张卡并含 1 条“暂无样本”。
- Codex IAB 搜索与空档位验收：搜索“训练瞄准镜”得到“找到 1 / 186 件”；完整图鉴中 3 件无强化档位条目均显示“图鉴来源未列出强化档位，当前仅展示名称、图标与价格”。
- Codex IAB 键盘验收：聚焦英雄 tab 后按 `ArrowRight`，从朗戈切到熊战士，`aria-selected`、焦点、`tabIndex` 与面板标题同步更新。
- Codex IAB 移动端验收（390×844）：文档 `scrollWidth = innerWidth = 390`，英雄面板 `clientWidth = scrollWidth = 322`；完整强化展开后仍无横向溢出，搜索框、池外提示与完整强化卡片可达。
- 浏览器控制台：复验期间无 error 或 warn。
- 未验证：线上生产页面、实体手机触控、上游实时数据重抓、推送与部署结果。

## Knowledge Base References

None
