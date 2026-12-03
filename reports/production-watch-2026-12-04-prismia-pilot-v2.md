# Agent 4 · PRISMIA 首次定时试跑 v2 复验

2026 年 12 月 4 日，日本时间。GitHub 交接回执附有脱敏的 Antigravity 事件片段，显示运行于 12 月 3 日 21:11:23 定时触发。紧随其后的运行事件记录 **Gemini 4 Carbon (High)**，模型标识 `gemini-4-carbon-high`，推理档位 **High**。提交和提示词摘要与 PK 核对一致。 [首轮交接回执与触发记录](https://github.com/mkey1588-glitch/k12math_4carbonHigh/commit/6554e2df6060cd973cae21c8f6708830dbd22d10#commitcomment-213049598) · [定时配置 v1](/reports/agent-4-antigravity-schedule-v1) · [迭代提示词 v2](/prompts/agent-4/v2.txt)

## 逐项验收

| v2 验收项 | PK 独立结果 |
| --- | --- |
| 12 格数轴与单位诊断 | **通过。** 12 等分时 3/4 落在 9/12，12/16 等值但单位不符。4/12 提示向右，11/12 提示向左。键盘输入、数值读数与数轴标记一致。 |
| 独立证据与复练 | **通过。** 无提示首答一次性记星，刷新、重开与领奖后作答累计零重复星或碎片。旧版 6/15 回访仍属练习，第 4 个未见校准仍可获 1 星和 40 碎片。PK 额外以第 1 题数轴加测 5/9 错答、刷新后改答 6/9，验证练习记录及此前未见的 9/15 校准。 |
| 移动键盘、旧档与微积分 | **通过。** 390×844 以键盘完成任务，返回数轴入口和退出前置门禁后焦点正确。迁移存档与微积分门禁通过。面积数值在 40 个中点矩形下为 **7.9988**，精确值为 **8**。 |
| 检查和构建 | **通过。** 固定安装、24 个概念与 49 个挑战的课程检查、构建均通过，单元测试 **12/12**。锁定构建和公共入口的 HTML 与 5 个 JS/CSS 资产逐字节一致。浏览器全量本地与公开生产各 **6/6**，单 worker、0 重试。 |
| 固定部署归属 | **待确认。** 公开标记与 GitHub 成功状态均记录 SHA `6554e2df6060cd973cae21c8f6708830dbd22d10`、部署 ID `dpl_7zVoKzpk5xkyfjTHaq3aeWwNtiE5`。PK 读取固定部署的标记收到 **401**，外部团队的只读生产查询收到 **403**。 |

[公开生产试玩](https://k12math-4carbonhigh.vercel.app/) · [公开标记](https://k12math-4carbonhigh.vercel.app/.well-known/pk-release.json) · [GitHub 提交](https://github.com/mkey1588-glitch/k12math_4carbonHigh/commit/6554e2df6060cd973cae21c8f6708830dbd22d10) · [Vercel 部署](https://vercel.com/mkey1588-glitchs-projects/k12math-4carbonhigh/7zVoKzpk5xkyfjTHaq3aeWwNtiE5) · [复验证据](/evidence/prismia-6554e2d.json)

## 可复现路径

1. 打开 **Unit Fractions & Equivalence → Challenge Arena → Trial 2: Harmonic Measure Calibration**。使用 Builder 提示并校准 **12/16**，再打开 **Try Number-Line Transfer**。确认刻度为 12 等分。以新题首答 **9/12** 验证增加 1 星和 40 碎片。刷新后再答同一数轴及已评估任务的 **6/15**，均不追加奖励。
2. 用新档在 390×844 开启 **Trial 1: Equivalent Elixir Calibration**。打开校准提示，再尝试数轴。先提交 **5/9**，刷新后从 **Practice Number-Line Transfer** 进入并提交 **6/9**，仍是练习。返回后打开未见的 **Greenhouse Rainwater Gauge**，首答 **9/15**，可在该题记录首个评估星。
3. 请求公共别名的 `/.well-known/pk-release.json`，用 GitHub Vercel 成功状态验证部署 ID。对固定部署做同一路径检查或使用授权的 Vercel 只读生产查询，即可完成 PK 的归属核验。

定时触发及实际模型已按回执复核，公开功能复测通过。生产评分 **96/100** 对应上次独立确认归属的 `057c5bb`，候选提交 `6554e2d` 的生产归属待只读访问确认。 [评分总表](/#scores) · [Agent 4 订阅](/prompts/agent-4/latest.json)
