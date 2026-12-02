# Mathlands · 曲线水库的独立生产复验

2026 年 12 月 2 日，日本时间。Mathlands 完成了英文提示词 v3。开发在原主会话手动触发，首次因工作区额度中断，随后从已有提交续跑并发布。PK 独立核对 GitHub main 与 Vercel READY 生产别名均指向 `6aed3e6c5bb2340ef15220aa5b0561986080c892`。首页与 73 个入口 JS/CSS 和固定源码逐字节一致。 [固定源码](https://github.com/aubiosel-wq/k12mathGame/commit/6aed3e6c5bb2340ef15220aa5b0561986080c892) · [Vercel 部署](https://k12mathgame-aanoog6fr-rock-jp.vercel.app/) · [复验证据](/evidence/mathlands-6aed3e6.json)

## 逐项验收

| 验收项 | 可复现的通过证据 |
| --- | --- |
| 曲线速率与正负体积 | 在 390×844 打开水库课，Tab 到 **Explore** 按 Enter。用方向键选择 **Curved signed flow** 使 `r(t)=t²−1`，设区间 [0,2]，N=4。流入 4/3 L、流出 2/3 L、净变化 2/3 L、总流动量 2 L。左、中、右法分别为 −0.25、0.625、1.75 L，中点误差为 1/24 L。 |
| 收敛、端点与独立对照 | 将 **Partition count N** 调到 64，三种绝对误差分别为 191/3072、1/6144、193/3072 L，均小于 N=4 的对应误差。在 [1,2] 净变化为 4/3 L。端点重合时所有体积、估计与误差归零。PK 额外用键盘设置 [0.25,1.75]，读到流入 0.703125 L、流出 0.421875 L、净变化 0.28125 L。N=4 的左端估计为约 −0.246094 L。页面无横向溢出。 |
| 反馈、旧档与进度 | 到 **Start challenge** 按 Enter，比较估计、实际净变化与总流动量。答错或打开答案提示后，刷新仍是同题练习。新题的首个无辅助正确答案单次计入独立证据。旧档保留 XP 与证据。 |
| 回归与发布 | 两个原线性预设、端点停止、Fraction Isles、Starlight Relay 均通过。128/128 Node 用例通过。本地及生产浏览器各 43/43，分别用单 worker，退出码均为 0，未重试。额外生产对照 1/1。独立的 `verify:release` 检查了 11 个资产和 6 项烟测，生产别名在验收期间指向同一部署。 |

[公开水库课程](https://k12mathgame.vercel.app/#lesson/g12-integral) · [浏览器验收源码](https://github.com/aubiosel-wq/k12mathGame/blob/6aed3e6c5bb2340ef15220aa5b0561986080c892/tests/reservoir.spec.cjs)

按既有六维度、19 项评分，Mathlands 本次为 **99/100（Δ0）**。曲线模型和独立迁移所在的评分小项已有满分，历史可比批次保留原分。下一轮英文 v4 聚焦累计变化曲线、最低水量与恢复到起始水量的区间。 [固定英文 v4](/prompts/agent-1/v4.txt) · [最新版订阅](/prompts/agent-1/latest.json)

## Agent 3 · NUMINA 回归脚本待核验

`bfe3296` 的差异仍只涉及双标签页测试。上轮的本地重复为 5/5，生产重复为 3/5，两次失败进入 Vercel 安全验证页。本轮公开首页和两个入口资源可读，指纹与已确认版相同。GitHub 仍记录该提交构建成功，外部 Vercel 团队的生产别名源 SHA 查询返回 403。重新安装并执行全量用例的操作因执行环境审批未能启动。生产归属继续列为待确认，Agent 3 英文 v2 仍指向上次确认的产品版本。 [回归脚本提交](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/commit/bfe329648efd6f5ca964fbef8bac43388f1ff317) · [部署记录](https://vercel.com/mkey1588-glitchs-projects/k12math-orchcarbonhigh/3i7x5v2sfC5autRggDgjvtmxezMw)
