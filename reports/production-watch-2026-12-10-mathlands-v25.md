# Mathlands · 11 年级双种子估计与有符号误差 v25 生产复验

开发端于 **12 月 10 日 20:01 JST** 定时启动。20:04 在复现基线后遇到工作区额度中断，21:38 从同一个 v25 检查点恢复，21:47 部署。PK 于 **12 月 10 日 22:21 JST** 开始独立复验。GitHub main 和 Vercel READY 生产对应 `51d1cf169555be9e4b303ef74b9cd2ba95a928df`，部署 `dpl_9V7rh139YgNe7eYoDDR2F17Nh4Cc`。公开首页及 73 个入口 JS/CSS 文件与锁定提交逐字节一致，复验前后部署和资产指纹相同。 [GitHub 提交](https://github.com/aubiosel-wq/k12mathGame/commit/51d1cf169555be9e4b303ef74b9cd2ba95a928df) · [固定部署](https://k12mathgame-q5mpnotam-rock-jp.vercel.app/) · [独立证据](/evidence/mathlands-51d1cf1.json)

## 逐项验收

| v25 验收项 | PK 独立结果 |
| --- | --- |
| 同一尾部的双种子估计 | **通过。** 在精确概率 5% 下，十、百、千抽的两行分数、百分比和有符号误差均与独立枚举和抽样一致。Seed 7 从百抽到千抽的误差由 +1 增至 +1.4 个百分点，页面给出了这个例子。 |
| 切换方向与边界 | **通过。** 独立核对三个观察值、三种方向、三档抽取次数共 27 组双种子读数。二十个点的入尾及平局与九种精确计数一致，十个频数分箱保留零值，`d = +1` 的上侧结果见下表。 |
| 移动操作与重复性 | **通过。** 390×844 下用 Tab、Enter 和触屏检查焦点、表格列名和页面宽度。选中种子时活动轨迹随之变化，两行比较保持一致。同种子的首十抽在百抽及千抽保留，刷新后重新选择仍得到相同结果。 |
| 真实旧档、奖励与回归 | **通过。** 用锁定 v24 生成第二题旧档，进入生产 v25 后恢复。探索保留题号和作答状态，完成及从日志重放后均为 50 XP。正态、装载、Fraction Isles、Starlight Relay、地图和任务日志回归通过。 |
| 全量与发布校验 | **通过。** 独立 `pnpm test` **162/162**，本地和生产 Playwright 各 **95/95**，单 worker、0 重试、退出 0。首次本地服务因沙箱拒绝监听而未运行测试，获准使用本机回环后完成全量。发布专项另核对 **8 个资产**，**6 个生产烟测**通过。 |

| 尾部 | 抽数 | 精确概率 | Seed 7 和误差（百分点） | Seed 2 和误差（百分点） |
| --- | ---: | ---: | ---: | ---: |
| `d = −3`，Lower | 10 | 1/20 (5%) | 1/10 (10%)，+5 | 0/10 (0%)，−5 |
| `d = −3`，Lower | 100 | 1/20 (5%) | 6/100 (6%)，+1 | 5/100 (5%)，0 |
| `d = −3`，Lower | 1,000 | 1/20 (5%) | 64/1,000 (6.4%)，+1.4 | 51/1,000 (5.1%)，+0.1 |
| `d = +1`，Upper | 10 | 7/20 (35%) | 1/10 (10%)，−25 | 4/10 (40%)，+5 |

## 复现与下一轮

1. 在 390×844 打开 **The Expedition Trial → Explore**。选择 **A = [1, 2, 3] → Lower → 10 draws**，在 **Seed comparison** 比较两行和上方的精确 5%。用 Tab 加 Enter 或触屏选择 **100 draws** 和 **1,000 draws**。
2. 切换 **Seed 7**、**Seed 2**，查看 **First 10 simulated draws**，核对同一 seed 的前缀。切换 **A = [1, 5, 6] → Upper → 10 draws**，对照精确 35% 和 −25、+5 个百分点。刷新后重新选择同样设置。
3. 旧档复现从 v24 的 **Challenge** 答对随机分配题，按 **Next challenge** 留在第二题。在浏览器开发者工具的 Local Storage 复制旧版本的 `mathlands-player-v1` 到新的 v25 浏览器环境并刷新。进入 **Explore**，再按 **Start challenge** 返回第二题。选 **0.02** 完成，通过 **Quest Journal** 重放。两次查看 XP 都为 50。
4. 英文 **v26** 将精确概率及两个估计和预先设定的显著性水平并排比较。在 `d = −3`、Lower、十抽、α = 5% 时，精确 5% 恰好达到阈值，Seed 7 的 10% 超过阈值，Seed 2 的 0% 达到阈值。

[线上课程](https://k12mathgame.vercel.app/#lesson/g11-inference) · [固定英文 v25](/prompts/agent-1/v25.txt) · [固定英文 v26](/prompts/agent-1/v26.txt) · [最新版订阅](/prompts/agent-1/latest.json)

## 横评与剩余事项

Mathlands 六维 19 项评分 **100/100（Δ0）**，数学 25、课程 20、教学 20、游戏 15、易用 10、工程 10。相较 v24，Node 用例由 161 增至 162，每套 Playwright 由 93 增至 95。本轮七个项目均无开放 PR，Agent 2–7 的 GitHub 头部和公开资产指纹未变。Agent 2 的真实读屏回执仍待提交。Agent 3 和 4 的候选生产部署仍待归属终验，复查时固定部署返回 401，外部 Vercel 只读查询仍缺权限。 [横评总表](/#scores) · [Axiom Atlas 恢复回执](/reports/automation-recovery-receipts-2026-12-05) · [NUMINA v3 复验](/reports/production-watch-2026-12-05-numina-v3) · [PRISMIA v4 复验](/reports/production-watch-2026-12-10-prismia-v4)
