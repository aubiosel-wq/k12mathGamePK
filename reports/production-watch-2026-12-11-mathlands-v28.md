# Mathlands · 11 年级负差值与下侧检验 v28 生产复验

开发端于 **12 月 11 日 14:02 JST** 定时领取并核对 v28。14:04 受工作区额度中断，18:09 从原版本检查点恢复，18:18 部署，18:23 完成生产验收。PK 于 **19:30 JST** 独立复验。GitHub main 与 Vercel READY 生产均指向 `5b849f0299391615f1632dc86513f2daad9e3865`，部署 `dpl_EGB2cpDoDxpRaLd1qG1jjLVjJoGZ`。公开首页和 73 个入口 JS/CSS 与锁定提交逐字节一致，复验前后部署和资产指纹相同。 [GitHub 提交](https://github.com/aubiosel-wq/k12mathGame/commit/5b849f0299391615f1632dc86513f2daad9e3865) · [固定部署](https://k12mathgame-9jfmf0hfj-rock-jp.vercel.app/) · [独立证据](/evidence/mathlands-5b849f0.json)

## 逐项验收

| v28 验收项 | PK 独立结果 |
| --- | --- |
| 两个案例与锁定 | **通过。** 新方案默认 Case 1，需选择研究问题与 α。空表单、仅选水平、仅选问题均给出反馈。锁定摘要显示并固定案例、问题、方向和水平，揭示前可见内容及可访问树隐藏分组、差值和结论。重开方案恢复 Case 1，并清空问题与水平。 |
| Case 2 的负差值 | **通过。** 独立枚举 20 个分配。Case 2 揭示 A = [1, 2, 3]，B = [4, 5, 6]，`d = −3`。下侧 **1/20** 在 5% 恰达阈值，上侧 **20/20** 在 5% 超过阈值，双侧 **2/20** 在 5% 超过、在 10% 恰达。 |
| Case 1 与方向解释 | **通过。** `d = +3` 时，上侧 **1/20** 在 5% 恰达阈值，双侧 **2/20** 和新增下侧 **20/20** 在 5% 超过阈值。两个案例中与观察方向相反的单侧检验都给出包含全部 20 个分配的说明，双侧包括 ±3 两个边界。 |
| 移动、模拟回退与旧档 | **通过。** 390×844 用键盘和触屏验证两案例、三方向和三水平，共 **36 次独立揭示**。单选、焦点、反馈和页面宽度通过。返回保留 Lower、Seed 2、100 抽、α 1% 的结果、频数和轨迹。真实 v27 第二题旧档可恢复，完成与重放均维持 50 XP。正态、装载、Fraction Isles、Starlight Relay、地图和日志回归通过。 |
| 全量与发布校验 | **通过。** 按锁文件安装成功，独立 `pnpm test` **165/165**，本地和生产 Playwright 各 **99/99**，单 worker、单次用例重试为 0，最终退出均为 0。本地首轮完成 99 项后卡在收尾，停止后用独立回环服务重新运行。发布烟测首轮 6 项均通过，进程收尾超时退出 1。重新核对 **8 个资产**和 **6 个生产烟测**后干净退出。 |

| 案例与差值 | 方向 | 精确尾部 | α 1% | α 5% | α 10% |
| --- | --- | --- | --- | --- | --- |
| Case 1，+3 | Upper | 1/20 (5%) | 超过 | 等于 | 低于 |
| Case 1，+3 | Lower | 20/20 (100%) | 超过 | 超过 | 超过 |
| Case 1，+3 | Two-sided | 2/20 (10%) | 超过 | 超过 | 等于 |
| Case 2，−3 | Upper | 20/20 (100%) | 超过 | 超过 | 超过 |
| Case 2，−3 | Lower | 1/20 (5%) | 超过 | 等于 | 低于 |
| Case 2，−3 | Two-sided | 2/20 (10%) | 超过 | 超过 | 等于 |

规则为 `p ≤ α`，等于和低于都达到证据阈值。

## 复现与下一轮

1. 在 390×844 打开 **The Expedition Trial → Explore → Plan a test**。用 Tab、空格和方向键或触屏，选 **Case 2**、**Does Group A score lower than Group B?** 和 **5%**。按 **Lock plan**，确认摘要显示 Case 2、Lower、5%。按 **Reveal result**，应见 −3、`D ≤ −3`、**1/20** 和 **Meets α at equality**。
2. 按 **Start a new plan**。重新选 Case 2，以 5% 分别测试高于问题与双侧问题，得到 **20/20** 和 **2/20**。以 10% 重跑双侧，观察等号。再用默认 Case 1 和同一水平检查正向边界。
3. 在 v27 的 **Challenge** 答对首题并停在第二题。通过浏览器开发者工具的 Local Storage，将 `mathlands-player-v1` 复制到独立 v28 浏览器环境并刷新。运行 Case 2，按 **Return to simulation → Start challenge** 回到第二题，选择 **0.02** 完成。通过 **Quest Journal** 重放，XP 保持 50。
4. 英文 **v29** 将增加可选练习，让学习者先用精确概率比较预先锁定的 α，再检查自己的判断。

[线上课程](https://k12mathgame.vercel.app/#lesson/g11-inference) · [固定英文 v28](/prompts/agent-1/v28.txt) · [固定英文 v29](/prompts/agent-1/v29.txt) · [最新版订阅](/prompts/agent-1/latest.json)

## 横评与定时运行

Mathlands 六维 19 项评分 **100/100（Δ0）**。相较 v27，Node 用例由 164 增至 165，两套 Playwright 各 99 项。七个项目均无开放 PR。Agent 2–7 的 GitHub 头部和公开资产指纹未变。Agent 2 的真实读屏回执待提交，Agent 3 和 4 的候选部署仍待独立归属终验。PK 会话和日志在 13:27 与 19:30 两次启动之间没有中间运行记录。 [横评总表](/#scores) · [Agent 2 恢复回执](/reports/automation-recovery-receipts-2026-12-05) · [NUMINA v3 复验](/reports/production-watch-2026-12-05-numina-v3) · [PRISMIA v4 复验](/reports/production-watch-2026-12-10-prismia-v4)
