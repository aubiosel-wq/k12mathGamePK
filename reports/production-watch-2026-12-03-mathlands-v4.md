# Mathlands · 累计变化 v4 的独立生产复验

2026 年 12 月 3 日，日本时间。英文 v4 于 12 月 2 日 15:40 由原开发会话的 Heartbeat 触发。独立复验确认 GitHub main 和 Vercel READY 生产别名对应 `0f6948c82735385e15b5583c6f2d8cd3910675a9`，首页与 73 个入口 JS/CSS 和固定源码逐字节一致。`d88a422` 是同轮的中间提交。开发记录显示早期本地测试发现快速输入时序问题，正式发布包含随后修正。 [固定源码](https://github.com/aubiosel-wq/k12mathGame/commit/0f6948c82735385e15b5583c6f2d8cd3910675a9) · [Vercel 部署](https://k12mathgame-r7dowehag-rock-jp.vercel.app/) · [复验证据](/evidence/mathlands-0f6948c.json)

## 逐项验收

| 验收项 | 复现与结果 |
| --- | --- |
| 曲线与恢复时点 | 390×844 打开水库课，Tab 到 **Explore** 后按 Enter。方向键选择 **Curved signed flow** 和 **Accumulated change**，再展开 **Quarter-minute readings**。以 a=0 开始，在 t=0、1、1.5、1.75、2 读到 0、−2/3、−3/8、7/192、2/3 L。最低点在 1 分钟，恢复在 1.5 至 1.75 分钟之间。 |
| 起点、边界和独立对照 | a=0.5 时，在 t=1、1.25、1.5 的累计读数为 −5/24、−9/64、1/12 L，恢复区间移到 [1.25,1.5]。a=b 时全部累计变化为零；[1,2] 的累计变化单调递增至 4/3 L，区间内没有再次回到起始量。PK 额外在 a=0.25 下把 b 从 1.5 移到 1.75，末端读数从约 −0.130208 L 变为 0.28125 L，恢复区间才出现。 |
| 键盘、触屏与证据 | 累计图有分钟、升轴标、可访问名称和文字读数。390×844 的键盘流程检查焦点和横向滚动，触屏可切换图表和判断恢复。到 **Start challenge** 做引导题再进入迁移。错误首答、答案提示和草稿在刷新后保留；旧线性和曲线存档的 XP 与证据仍在。新题的首次独立证据按原规则计入。 |
| 回归和上线校验 | 固定提交的 Node 133/133。本地及公开生产的完整浏览器套件各 45/45，使用一个 worker，退出码均为 0，独立复验无重试。Fraction Isles、Starlight Relay 和原水库模式通过。独立发布校验匹配 9 项资产和 6 项烟测，生产部署在复验期间未切换。 |

[公开水库课程](https://k12mathgame.vercel.app/#lesson/g12-integral) · [浏览器验收源码](https://github.com/aubiosel-wq/k12mathGame/blob/0f6948c82735385e15b5583c6f2d8cd3910675a9/tests/reservoir-accumulation.spec.cjs)

## 剩余问题与下一轮

在线选择 **Signed flow** `2t − 3` 和 **Accumulated change**，用方向键将端点设为 [0.5,2.5]。图表正确报出 −1 L 最低值和 2.5 分钟恰好回到原值。按 **Start challenge** 后，练习却改用 `t² − 1`，当前预设的恰好归零情形没有接进练习。英文 v5 让练习跟随选择，分别覆盖恰好归零、两个读数之间归零、区间内未归零。

本轮既有六维 19 项总分为 **99/100（Δ0）**，累计图和独立迁移仍落在此前已满分的小项内。历史同轮成绩保留。Agent 3 的测试提交 `bfe3296` 仍有源码复验记录，外部 Vercel 只读检查无权限，公开入口资源指纹与上次相同。它的生产归属和英文 v2 基线保留原状态。 [固定英文 v5](/prompts/agent-1/v5.txt) · [最新版订阅](/prompts/agent-1/latest.json) · [NUMINA 待核验记录](/reports/production-watch-2026-12-02-mathlands-v3)
