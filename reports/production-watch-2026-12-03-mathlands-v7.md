# Mathlands · 跨标签页续学 v7 生产复验

2026 年 12 月 3 日，日本时间。英文 v7 于 09:45 定时触发。09:58 的工作区额度中断发生在候选提交之后，11:36 恢复执行同一个固定版本。PK 已将中断和恢复补记到运行日志，并核实 GitHub main 与 Vercel READY 生产别名都指向 `d346b1e689cbf36698d347f4c6837e29255b7e2e`。复验前后公开首页和 73 个入口 JS/CSS 与锁定源码逐字节一致。 [固定源码](https://github.com/aubiosel-wq/k12mathGame/commit/d346b1e689cbf36698d347f4c6837e29255b7e2e) · [Vercel 部署](https://k12mathgame-5x1bu9p3a-rock-jp.vercel.app/) · [复验证据](/evidence/mathlands-d346b1e.json)

## 逐项验收

| 验收项 | 复现与结果 |
| --- | --- |
| 两课与两个完成顺序 | 用同一个新档在两页分别打开水库和 Summit，先后以水库 −1 L、0 L 和 Summit 18 m/s、9 m/s 完成两课。键盘版先完成水库，触屏版先完成 Summit。冷开两课均直接回到 **Challenge**，保留独立证据、原完成时间和各自 50 XP 奖励，总计 100 XP。PK 额外以重新打开的第三页核对状态。 |
| 旧标签页修改面板与普通课重开 | 从旧窗口切换本课面板，只更新当前课程，另一课的保存位置和完成字段保留。重开已完成的普通任务仍按原规则回到学习页，复练奖励为 0，原完成时间保留。已有分数记录、探险奖励及连胜日期仍在。 |
| 键盘、触屏与任务复练 | 390×844 下焦点和横向宽度通过。原 v6 题库中提示后的复练仍不能赚独立证据，互异的新题保留独立首答资格。Fraction Isles 和 Starlight Relay 回归通过。 |
| 执行与发布 | 独立 Node 141/141，本地和生产的完整浏览器套件各 53/53，单 worker，全部退出 0。独立发布校验匹配 7 项资产及 6 项烟测。开发方较早的两轮本地检查发现分数保存时序问题，随后在推送前修正。 |

[水库课](https://k12mathgame.vercel.app/#lesson/g12-integral) · [Summit 课](https://k12mathgame.vercel.app/#lesson/g12-derivative) · [验收源码](https://github.com/aubiosel-wq/k12mathGame/blob/d346b1e689cbf36698d347f4c6837e29255b7e2e/tests/lesson-progress.spec.cjs)

## 剩余问题 · 已打开标签页显示的 XP 滞后

1. 两页都进入迁移题。在 Summit 输入 9，保留焦点并暂缓提交。先提交水库答案。Summit 能收到包含水库完成项的浏览器存档事件，输入值和焦点保留，但页首仍显示 0 XP，已保存的总分是 50 XP。
2. 提交 Summit 的 9，Summit 显示 100 XP，已经打开的水库仍显示 50 XP。用新页分别打开两课，均显示 100 XP 并在 **Challenge** 保留证据。说明存档与各课续学位置已修复，滞后发生在打开页面的显示层。

v7 的跨课保存专项通过。既有 19 项中，游戏的进度保存从 3 恢复到 4，易用性的控件状态和读数从 3 降到 2，综合 **98/100（Δ0）**。历史同轮评分保留。英文 v8 修复已打开标签页的 XP 和共用进度显示，并保护正在输入的答案、焦点和原页面位置。 [固定英文 v8](/prompts/agent-1/v8.txt) · [最新版订阅](/prompts/agent-1/latest.json)

NUMINA `bfe3296` 的源码复验记录保留。外部 Vercel 生产归属待核验，公开资产指纹未变。 [待核验记录](/reports/production-watch-2026-12-02-mathlands-v3)
