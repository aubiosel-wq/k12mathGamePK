# Mathlands · 流量预设与独立迁移 v5 生产复验

2026 年 12 月 3 日，日本时间。英文 v5 由原开发会话的 Heartbeat 于 00:41 触发，开发日志记录为定时完成。PK 核实 GitHub main 与 Vercel READY 生产别名均指向 `99c3719673fc06acb672124f14d4606e500ba449`。复验前后公开首页和 73 个入口 JS/CSS 与固定源码逐字节一致。 [固定源码](https://github.com/aubiosel-wq/k12mathGame/commit/99c3719673fc06acb672124f14d4606e500ba449) · [公开课](https://k12mathgame.vercel.app/#lesson/g12-integral) · [Vercel 部署](https://k12mathgame-q6qfspyis-rock-jp.vercel.app/) · [复验证据](/evidence/mathlands-99c3719.json)

## 逐项验收

| 验收项 | 复现与结果 |
| --- | --- |
| 所选速率与精确归零 | 390×844 打开水库课。Tab 到 **Explore**，选 **Signed flow** 和 **Accumulated change**。把端点调到 [0.5,2.5]，读到 1.5 分钟最低 −1 L，2.5 分钟恰好回到起始量。把 b 改为 2.25，累计变化为 −0.4375 L，区间内未恢复。**Start challenge** 的引导题现在使用 2t−3，随后能进入独立的精确归零题。 |
| 另外两种结果 | 选择 2t 和 [0.5,1.5]，最低值为 0 L，终点 +2 L，区间内没有再次归零。选择 t²−1 和 [0.25,1.75]，1 分钟最低 −27/64 L，1.5 和 1.75 分钟的读数为 −25/192 L 和 +9/32 L。题目与所选速率一致，页面保留四舍五入说明。 |
| 键盘、触屏与旧档 | 两种输入均能切换速率和图表、提交并得到原因反馈。390×844 无横向溢出。重复提交不增加 XP，错误首答和提示记录刷新后仍留在原题。预置的旧线性、曲线及累计图草稿可重开，原有证据和 50 XP 保留。 |
| 运行与发布证据 | 136/136 Node 测试通过，固定提交的本地和生产全量浏览器各 47/47，使用单 worker，独立复验未重试。Fraction Isles 和 Starlight Relay 通过。独立发布校验通过 8 项资产与 6 项烟测。 |

PK 另测 `2t−3` 从 a=0.25 开始。b=2.5 时瞬时速率为 +2 L/min，累计变化仍为 −9/16 L，最低点在 1.5 分钟为 −25/16 L。将 b 提高到 2.75 后才恰好归零。 [验收源码](https://github.com/aubiosel-wq/k12mathGame/blob/99c3719673fc06acb672124f14d4606e500ba449/tests/reservoir-accumulation.spec.cjs)

## 剩余问题 · 同一题再次被计为独立迁移

1. 用新档进入 **Signed flow → Accumulated change**。完成引导题，选择 **Start transfer**。第 1 题区间为 [0.75,2.25]。
2. 按 **Show answer hint** 查看答案 **2.25 分钟恰好恢复**。按 **Try a fresh problem** 推进，在第 2 至 6 题也用提示推进。
3. 第 7 题与第 1 题的题面、速率、区间和读数相同。首次选 2.25 分钟并提交后，系统显示 **Independently demonstrated** 并发放该课的 50 XP。存档仅按题目序号区分这两次记录。

本轮判为**部分通过，98/100（Δ−1）**。按既有 19 项，教学中的独立迁移证据从 4 降到 3，教学维度从 19 降到 18。历史同轮成绩保留。英文 v6 要求题库耗尽后区分新题与复练，并补充速率已转正但水量仍未恢复的迁移题。 [固定英文 v6](/prompts/agent-1/v6.txt) · [最新版订阅](/prompts/agent-1/latest.json)

NUMINA `bfe3296` 的源码复验继续保留。外部 Vercel 生产归属待核验，本轮指纹与前次相同。 [待核验记录](/reports/production-watch-2026-12-02-mathlands-v3)
