# Mathlands · 11 年级显著性判断练习 v29 生产复验

开发端于 **12 月 12 日 02:02 JST** 定时领取 v29，02:12 部署。02:17 在生产浏览器验证阶段遇到工作区额度中断，05:01 从同一版本和部署继续核对，05:02 完成验收。PK 于 **07:33 JST** 独立复验。GitHub main 与 Vercel READY 生产均指向 `5d6a840e1d986fd7bc99a0b076108cbd4a70201e`，部署 `dpl_37NEctjs752rqjd4uPDLmoNKY5vE`。公开首页和 73 个入口 JS/CSS 与锁定提交逐字节一致，复验前后的部署与资产指纹相同。 [GitHub 提交](https://github.com/aubiosel-wq/k12mathGame/commit/5d6a840e1d986fd7bc99a0b076108cbd4a70201e) · [固定部署](https://k12mathgame-wyb0bq41e-rock-jp.vercel.app/) · [独立证据](/evidence/mathlands-5d6a840.json)

## 逐项验收

| v29 验收项 | PK 独立结果 |
| --- | --- |
| 空答、误答与等号 | **通过。** Case 2 下侧在 5% 给出 −3 和精确 1/20。空答及误选 **Above** 均显示反馈并移入焦点。改选 **Equal** 后显示 5% = 5%、`p ≤ α` 及零效应假设下的解释。答对前可见内容及可访问树均隐藏结论，误答保留已锁定数值。 |
| 三种关系及相反方向 | **通过。** 独立枚举全部 20 个分配，用原始计数核对两个案例、三种方向和三档水平。键盘与触屏共完成 **36 次判断**。下表列出提示词指定的四组对照。 |
| 直接揭示、重置和返回 | **通过。** 两种输入各重跑两个案例的 **Reveal result**，共 4 次。启动新方案会清空回应和反馈，恢复 Case 1 并隐藏证据。返回模拟保留 Lower、Seed 2、100 抽、α 1%、频数表和轨迹。390×844 下核对单选名称、状态、焦点与页面宽度。 |
| 真实旧档和奖励 | **通过。** 从锁定 v28 取得第二题旧档，用键盘和触屏分别运行练习并恢复题位。练习保留存档状态，正常完成与重放后均为 50 XP。正态、装载、Fraction Isles、Starlight Relay、地图和日志通过。 |
| 全量与发布验收 | **通过。** 锁定依赖安装成功。独立 `pnpm test` **165/165**，本地和生产 Playwright 各 **101/101**，单 worker、0 重试、退出 0。发布专项 **8 个资产**和 **6 个生产烟测**通过。 |

| 方案 | α | 精确尾部 | 正确选择 | 证据结论 |
| --- | ---: | ---: | --- | --- |
| Case 2，Lower | 5% | 1/20 (5%) | Equal | 恰达阈值 |
| Case 2，Lower | 10% | 1/20 (5%) | Below | 达到阈值 |
| Case 2，Lower | 1% | 1/20 (5%) | Above | 未达阈值 |
| Case 2，Upper | 5% | 20/20 (100%) | Above | 未达阈值 |

## 复现与下一轮

1. 打开 **The Expedition Trial → Explore → Plan a test**。用 Tab、空格和方向键或触屏，选择 **Case 2**、下侧问题和 **5%**。按 **Lock plan → Practice the decision**。看到 −3、1/20 和锁定的 5% 后先提交空答，再选 **Above** 并按 **Check decision**。改选 **Equal**，确认 5% = 5% 和恰达阈值。
2. 按 **Start a new plan**，分别用 **10%** 和 **1%** 重跑 Case 2 的 Lower。保持 5% 改选 Upper，核对 **20/20**。重新锁定后按 **Reveal result**，直接查看完整解释。
3. 在 v28 的 **Challenge** 答对首题并停在第二题。用浏览器开发者工具的 Local Storage 把 `mathlands-player-v1` 复制到独立 v29 环境并刷新。完成练习，按 **Return to simulation → Start challenge** 回到第二题，选择 **0.02** 完成。用 **Quest Journal** 重放，XP 保持 50。
4. 英文 **v30** 加入可选的尾部计数练习。学习者先用有符号频数表统计达到边界的分配，再带入同一锁定方案完成显著性判断。

[线上课程](https://k12mathgame.vercel.app/#lesson/g11-inference) · [固定英文 v29](/prompts/agent-1/v29.txt) · [固定英文 v30](/prompts/agent-1/v30.txt) · [最新版订阅](/prompts/agent-1/latest.json)

## 横评与余项

Mathlands 六维 19 项评分 **100/100（Δ0）**。相较 v28，每套浏览器用例由 99 增至 101，Node 为 165。七个项目均无开放 PR，Agent 2–7 的 GitHub 头部和公开资产指纹未变。Agent 2 的真实读屏回执待提交，Agent 3、4 的候选部署仍待独立归属终验。 [横评总表](/#scores) · [Agent 2 恢复回执](/reports/automation-recovery-receipts-2026-12-05) · [NUMINA v3 复验](/reports/production-watch-2026-12-05-numina-v3) · [PRISMIA v4 复验](/reports/production-watch-2026-12-10-prismia-v4)
