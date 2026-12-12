# Mathlands · 11 年级先数精确尾部 v30 生产复验

开发端于 **12 月 12 日 08:06 JST** 定时启动，08:07 固定 v30，08:18 部署，08:23 完成生产验收。PK 于 **10:33 JST** 独立复验。GitHub main 与 Vercel READY 生产均指向 `35d7cf5fc12edd14c428a03abffaaca3e27a1d40`，部署 `dpl_8J6Hkw9r2oTj4dyYuGXfxz56ycgk`。公开首页和 73 个入口 JS/CSS 与锁定提交逐字节一致，复验前后部署和资产指纹相同。 [GitHub 提交](https://github.com/aubiosel-wq/k12mathGame/commit/35d7cf5fc12edd14c428a03abffaaca3e27a1d40) · [固定部署](https://k12mathgame-59fefiqhv-rock-jp.vercel.app/) · [独立证据](/evidence/mathlands-35d7cf5.json)

## 逐项验收

| v30 验收项 | PK 独立结果 |
| --- | --- |
| 有符号频数及计数输入 | **通过。** 独立枚举 20 个分配，逐行核对 10 种差值的频数。答对前，两列表格和可访问树隐藏入尾标记、精确概率与结论。空值、小数、21 和 −1 均提示输入 0 到 20 的整数。Case 2 的下侧填 0 提示计入等号，双侧填 1 提示检查两个符号。 |
| 计数到显著性判断 | **通过。** 两个案例、三种方向和三档水平，用键盘与触屏共跑通 **36 次**。正确计数后逐行显示入尾结果和边界，再进入同一锁定方案的显著性判断。下表列出提示词指定的四组例子。 |
| 解释、原路径和重置 | **通过。** 页面解释 `D` 表示可能分配的差值，`d` 表示观测差值。直接揭示和直接显著性练习分别独立重跑四次。重置清空计数、反馈和判断，恢复 Case 1。返回模拟保留 Lower、Seed 2、100 抽、α 1% 的频数和轨迹。 |
| 移动、旧档及回归 | **通过。** 390×844 验证键盘和触屏输入、关联的计数标签、焦点、反馈和页面宽度。真实 v29 第二题存档可在计数和判断后恢复，正常完成与重放均为 50 XP。正态、装载、Fraction Isles、Starlight Relay、地图和日志通过。 |
| 全量与发布验收 | **通过。** 按锁文件安装成功。独立 `pnpm test` **166/166**，本地和生产 Playwright 各 **103/103**，单 worker、0 重试、退出 0。发布专项 **8 个资产**和 **6 个生产烟测**通过。 |

| 锁定方案 | α | 入尾条件 | 精确尾部 | 证据结论 |
| --- | ---: | --- | ---: | --- |
| Case 2，Lower | 5% | `D ≤ −3` | 1/20 (5%) | 恰达阈值 |
| Case 2，Two-sided | 10% | `\|D\| ≥ 3` | 2/20 (10%) | 恰达阈值 |
| Case 2，Upper | 5% | `D ≥ −3` | 20/20 (100%) | 未达阈值 |
| Case 1，Upper | 5% | `D ≥ +3` | 1/20 (5%) | 恰达阈值 |

## 复现与下一轮

1. 在 390×844 打开 **The Expedition Trial → Explore → Plan a test**。用 Tab、空格和方向键或触屏，选 **Case 2**、下侧问题和 **5%**。按 **Lock plan → Count the tail**，检查 −3 与十行频数。Tab 到 **Assignments in the tail**，依次提交空值、**1.5**、**21** 和 **0**，最后输入 **1**。
2. 确认 −3 行标记为 **Yes** 且显示 **1/20 (5%)**。按 **Continue to decision**，选 **Equal** 并提交。重开设双侧 **10%**，先填 **1** 看两侧提示，改 **2** 后核对两个边界。用 **Return to simulation** 核对原有设置。
3. 在 v29 的 **Challenge** 答对首题并停在第二题。通过浏览器开发者工具的 Local Storage，把 `mathlands-player-v1` 复制到独立 v30 环境并刷新。完成计数练习后回到 **Start challenge**，第二题选 **0.02**，完成后用 **Quest Journal** 重放，XP 保持 50。
4. 英文 **v31** 加入差值 +1 的第三个案例。上侧 7/20、下侧 16/20、双侧 14/20，用来练习跨多个频数行相加，并解释观测差值边界的三个并列分配。

[线上课程](https://k12mathgame.vercel.app/#lesson/g11-inference) · [固定英文 v30](/prompts/agent-1/v30.txt) · [固定英文 v31](/prompts/agent-1/v31.txt) · [最新版订阅](/prompts/agent-1/latest.json)

## 横评与余项

Mathlands 六维 19 项评分 **100/100（Δ0）**。相较 v29，Node 由 165 增至 166，每套 Playwright 由 101 增至 103。七个项目均无开放 PR，Agent 2–7 的 GitHub 头部和公开资产指纹未变。Agent 2 的真实读屏回执待提交，Agent 3、4 的候选部署仍待独立归属终验。 [横评总表](/#scores) · [Agent 2 恢复回执](/reports/automation-recovery-receipts-2026-12-05) · [NUMINA v3 复验](/reports/production-watch-2026-12-05-numina-v3) · [PRISMIA v4 复验](/reports/production-watch-2026-12-10-prismia-v4)
