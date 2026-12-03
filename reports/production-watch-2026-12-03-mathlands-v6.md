# Mathlands · 题库复练与独立迁移 v6 生产复验

2026 年 12 月 3 日，日本时间。英文 v6 于 06:42 由原开发会话的 Heartbeat 触发并完成。PK 核实 GitHub main 与 Vercel READY 生产别名均指向 `a7db926a8a839031aeb3357eecbe1d2a179ebfee`。完整复验前后公开首页和 73 个入口 JS/CSS 都与固定源码逐字节一致。 [固定源码](https://github.com/aubiosel-wq/k12mathGame/commit/a7db926a8a839031aeb3357eecbe1d2a179ebfee) · [Vercel 部署](https://k12mathgame-l7ycpfnf3-rock-jp.vercel.app/) · [复验证据](/evidence/mathlands-a7db926.json)

## 逐项验收

| 验收项 | 复现与结果 |
| --- | --- |
| 题库第 7 题与复练 | 390×844 进入水库课，按 **Explore**，用方向键选 **Signed flow** 和 **Accumulated change**。完成引导，在第 1 至 6 题用提示推进。第 7 题使用新的 [0.25,2.5]，首答正确时可以得独立证据。继续选择 **Review a problem**，第 8 题复现已答题并标明练习。重载、新标签页及双页提交均保留练习属性和一次奖励规则。 |
| 正速率但未恢复 | 2t−3 从 a=0.25 开始。1.5 分钟最低 −25/16 L。b=2.5 时速率 +2 L/min，累计变化为 −9/16 L。把 b 调到 2.75 才恰好回到 0 L。新迁移题区分这两个量，原有精确归零和区间归零路径通过。 |
| 键盘、触屏、旧档 | 390×844 的焦点、题目标签与无横向溢出均通过。错误首答和提示仍随数学任务保存。旧曲线草稿和原 v5 已有证据可重开，50 XP 保留。 |
| 回归与发布 | 139/139 Node 测试通过。全量本地和生产浏览器各 50/50，单 worker，退出 0。Fraction Isles 与 Starlight Relay 通过。独立发布验证匹配 9 项资产与 6 项烟测。开发方曾报告双 worker 本地在退出阶段超时，随后以单 worker 通过。PK 的全量套件使用单 worker 并一次通过。 |

独立对照用纯流入 2t 走完六个题目的提示。第 7 页显示 **Review problem 7**，复用 [1,2]，刷新后答对仍只算练习，证据为空且保持 0 XP。 [公开水库课](https://k12mathgame.vercel.app/#lesson/g12-integral) · [题库验收源码](https://github.com/aubiosel-wq/k12mathGame/blob/a7db926a8a839031aeb3357eecbe1d2a179ebfee/tests/reservoir-bank.spec.cjs)

## 剩余问题 · 旧标签页写入另一课时丢失续学位置

1. 在共用存档的两个标签页先分别打开 **The Reservoir Accumulator** 和 **Instant Speed at the Summit**。在 Summit 完成引导输入 18 m/s，停在迁移题。
2. 在水库用默认挑战先提交 −1 L，再在迁移题提交 0 L。水库显示独立证据和 50 XP，已保存的课内状态为 Challenge、`finished=true`、`reward=50`。
3. 回 Summit 的旧标签页，提交 9 m/s。总计 100 XP，两课的完成时间仍在，水库的课内会话记录从 `sessions` 消失。第三个标签页重开水库落到 **Learn**。手动进入 **Challenge** 后可再次看到原证据。

额外探针初跑假定旧记录仍存在，读到条目缺失后调整断言并完成复现。v6 约定的复练验收通过。按现行 19 项，教学的独立迁移证据从 3 恢复到 4，游戏的进度保存从 4 降到 3，综合 **98/100（Δ0）**。历史同轮评分保留。英文 v7 聚焦跨标签页保存不同课程时保留续学状态。 [固定英文 v7](/prompts/agent-1/v7.txt) · [最新版订阅](/prompts/agent-1/latest.json)

NUMINA `bfe3296` 的源码复验记录保留。外部 Vercel 生产归属待核验，公开资源指纹未变。 [待核验记录](/reports/production-watch-2026-12-02-mathlands-v3)
