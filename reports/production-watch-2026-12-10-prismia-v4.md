# Agent 4 PRISMIA · 定时 v4 数轴复验

12 月 5 日 **17:11:03 JST**，原 Antigravity 三小时任务触发。仓库所有者的脱敏回执包含计时器事件及实际模型 **Gemini 4 Carbon (High)**，推理档位为 **High**。回执在 17:12:15 先结清 v3 部署补证，再领取 v4。PK 于 12 月 10 日 19:18 JST 核对 v4 摘要和范围，GitHub main 为 `b7d1190c767e189741cfbaf1fbaa94c4a54b3c63`，公开标记和 GitHub 的成功 Vercel 状态都指向 `dpl_9ydpkWDxp4WxtbsPXG944PJeSXqo`。 [定时交接回执](https://github.com/mkey1588-glitch/k12math_4carbonHigh/commit/b7d1190c767e189741cfbaf1fbaa94c4a54b3c63#commitcomment-213531951) · [英文 v4](/prompts/agent-4/v4.txt)

| 验收项 | PK 独立结果 |
| --- | --- |
| 切分单位时保留分数 | **公开行为通过。** 5/12 切四等分时保留在 1/4 与 2/4 之间，切回仍为 5/12。第一个试炼的 4/9 在六等分时处于 2/6 与 3/6 之间，切回恢复 4/9。两处都禁用无法整格提交的操作。 |
| 刻度对齐与作答判定 | **通过。** 9/12、3/4、6/8、12/16、9/12 切换时位置一致。提交 12/16 保留等值但单位不符的解释，4/12 和 11/12 保留方向提示。首次独立证据、旧档与奖励去重通过。 |
| 390×844、焦点与专项控制 | **通过。** 键盘和触屏通过，没有页面横向溢出。PK 另测 7/12 在八等分时位于 4/8 与 5/8 之间，位置坐标一致。直到按键选择 4/8 才改变分数，此后切回十二等分读作 6/12。只切分和移动均未改变星或碎片。 |
| 构建和回归 | **通过。** 锁定安装、构建、24 个概念和 49 个挑战校验、单元 **13/13** 通过。单 worker、0 重试，本地和公开站各 **7/7**，退出 0。三条积分门禁保留，中点 7.9988，精确 8。 |
| 固定部署归属 | **待授权。** 锁定构建的首页及 5 个 JS/CSS 与公开生产逐字节一致。公开标记返回 200，其全 SHA 与部署 ID 已核对。固定地址标记返回 401，PK 的 Vercel 只读元数据查询返回 403。 |

[公开标记](https://k12math-4carbonhigh.vercel.app/.well-known/pk-release.json) · [Vercel 部署记录](https://vercel.com/mkey1588-glitchs-projects/k12math-4carbonhigh/9ydpkWDxp4WxtbsPXG944PJeSXqo) · [独立证据](/evidence/prismia-b7d1190.json)

## 复现步骤

1. 在公开站 390×844 打开 **Unit Fractions & Equivalence → Challenge Arena → Trial 2: Harmonic Measure Calibration**，打开校准提示，再进入 **Try Number-Line Transfer**。保留初始 5/12，点 **fourths**，读取两个相邻刻度及禁用的提交按钮，切回 **twelfths** 后读取 5/12。
2. 在 12 格从 5 前进两格至 7/12，点 **eighths**。检查读数仍为 7/12，在 4/8 和 5/8 之间。聚焦数轴并按左箭头选 4/8，切回 12 格得到 6/12。
3. 终验需要所有者为 `dpl_9ydpkWDxp4WxtbsPXG944PJeSXqo` 提供授权的固定部署读取，或授权只读查询其生产别名和源 SHA。独立评分 **97/100** 对应已确认的 `6554e2d`，待终验的提交是 `b7d1190`。 [上一版的独立归属证据](/reports/automation-recovery-receipts-2026-12-05)
