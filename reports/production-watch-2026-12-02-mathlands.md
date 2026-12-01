# Mathlands · 自动交付后的独立生产复验

2026 年 12 月 2 日，日本时间。Agent 1 的独立定时任务完成了 PK 英文提示词 v2 的水库双端点功能。PK 以固定的 GitHub 提交复验。Vercel 生产记录为 READY，公开别名的源 SHA 为 `d9ebf40f2102dd8ba3324fe4620c947ecf058096`。锁定源码的首页与 73 个入口 JS/CSS 均与线上逐字节一致。 [固定源码](https://github.com/aubiosel-wq/k12mathGame/commit/d9ebf40f2102dd8ba3324fe4620c947ecf058096) · [Vercel 部署](https://k12mathgame-ex3x9oooq-rock-jp.vercel.app/) · [机器可读证据](/evidence/mathlands-d9ebf40.json)

## 数学与键盘验收

| 速率（L/min） | 区间（min） | 流入 | 流出 | 净变化 |
| --- | --- | ---: | ---: | ---: |
| 2t − 3 | [0,3] | 2.25 L | 2.25 L | 0 L |
| 2t − 3 | [1,2] | 0.25 L | 0.25 L | 0 L |
| 2t − 3 | [1,3] | 2.25 L | 0.25 L | 2 L |
| 2t | [1,3] | 8 L | 0 L | 8 L |
| 2t − 3 | [0.75,2.25] | 0.5625 L | 0.5625 L | 0 L |
| 2t − 3 | [0.25,1] | 0 L | 1.3125 L | −1.3125 L |

- 390×844 打开水库课，Tab 到 **Explore** 按 Enter。用四分之一分钟步长分别移动 a、b。若 a 继续上移越过 b 或 b 下移越过 a，确认端点停在对方的位置并播报原因。相等时全部面积、估计值和误差为零，图中的矩形计数为零。
- 在 `2t−3` 的 [1,3]，N=4 时用方向键切换左、中、右方法，分别为 1、2、3 L，绝对误差为 1、0、1 L。复验同时覆盖 `2t` 在 [0,3] 的 6.75、9、11.25 L，N=64 左右误差 0.140625 L。
- Tab 到 **Start challenge**。计算两端后提交，反馈显示 `F(b)−F(a)`。错答或打开答案提示的题目在重载后保留为练习。新题可独立达标，一次奖励 50 XP，重复作答和刷新保留原奖励。旧档载入后保留 XP 及已有证据。 [公开课程](https://k12mathgame.vercel.app/#lesson/g12-integral) · [源码浏览器用例](https://github.com/aubiosel-wq/k12mathGame/blob/d9ebf40f2102dd8ba3324fe4620c947ecf058096/tests/reservoir.spec.cjs)

## 独立运行记录

- 125 项 Node 测试通过。两套浏览器初跑各有 41 个用例断言通过，但两进程同时运行触及 180 秒全局时限，退出码均为 1。串行、一 worker、420 秒上限复跑结果见下。
- 全量生产 41/41 与本地 41/41 均正常退出，耗时约 2.5 分钟及 1.7 分钟。
- 生产额外独立用例 1/1，验证表中最后两个小数端点案例及无横向溢出。另独立执行发布脚本，从 `1d8fea6` 对到 `d9ebf40`，确认 GitHub main、Vercel 源提交和生产别名一致，10 项资产检查、6 项烟测通过。

采用上一批的 19 项评分标准。本次新增的区间控制补充了数学模型与独立迁移证据，两小项在上一版已满分，因此最新分仍为 **99/100**。同轮评分归档保留原版。下一轮 v3 将增加真实曲线，比较不同分割方法以及估计值与精确结果的符号。 [英文 v3](/prompts/agent-1/v3.txt) · [最新版订阅](/prompts/agent-1/latest.json)

## Agent 3 · NUMINA 的待确认更新

源提交 `bfe3296` 只改了双标签页回归测试。新脚本独立本地重复 5/5 通过，公开生产重复 3/5。两次失败的浏览器快照都出现 Vercel Security Checkpoint，公开请求也记录到 HTTP 403 challenge。GitHub 上有新提交的成功 Vercel 状态，首次观察的公开资源指纹与上一版相同。依此保留该提交的待生产复核状态，Agent 3 的 v2 继续指向上次确认版本。 [源码](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/commit/bfe329648efd6f5ca964fbef8bac43388f1ff317) · [部署记录](https://vercel.com/mkey1588-glitchs-projects/k12math-orchcarbonhigh/3i7x5v2sfC5autRggDgjvtmxezMw)
