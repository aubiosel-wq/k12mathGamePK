# Mathlands · 11 年级显著性水平 v26 生产复验

开发端于 **12 月 10 日 23:00 JST** 定时领取 v26。23:10 完成本地旧档回放后遇到工作区额度中断，**12 月 11 日 02:48 JST** 从同一检查点恢复，02:50 部署，02:59 完成生产验收。PK 于 **12 月 11 日 10:22 JST** 独立复验。GitHub main 和 Vercel READY 生产均对应 `7627b238e8336acbde18d89daef12a7ab7521643`，部署 `dpl_25arxS5R6oz4FZNmCEpdmmB7YsAQ`。公开首页及 73 个入口 JS/CSS 与锁定提交逐字节一致，复验前后部署和资产指纹相同。 [GitHub 提交](https://github.com/aubiosel-wq/k12mathGame/commit/7627b238e8336acbde18d89daef12a7ab7521643) · [固定部署](https://k12mathgame-g1rtzxyj2-rock-jp.vercel.app/) · [独立证据](/evidence/mathlands-7627b23.json)

## 逐项验收

| v26 验收项 | PK 独立结果 |
| --- | --- |
| 1%、5%、10% 与等号 | **通过。** 5% 为默认水平。以 `d = −3`、Lower、十抽核对三档。精确 5% 在 5% 时恰达阈值，Seed 2 的 0% 仍注明来自十次抽取。 |
| 三种方向与阈值 | **通过。** 独立枚举 20 个分配及两种种子的抽样，按原始计数核对 3 个观察值、3 种方向、3 档抽数及 3 档水平，共 **81 组**判定。每组同时核对精确值、Seed 7 和 Seed 2。双侧边界及上侧判定见下表。 |
| 百抽、千抽及状态 | **通过。** Lower 的精确 5% 在百抽和千抽保持不变。仅切换 α 时，精确计数、活动种子、频数、误差、点图和前十抽均保持。切换活动种子更新频数和轨迹，刷新后重新选择可复现结果。 |
| 移动、真实旧档与回归 | **通过。** 390×844 用 Tab、Enter 和触屏核对焦点、所选水平、可访问表格列和页面宽度。用锁定 v25 生成第二题旧档，恢复后进入 Explore 并返回第二题。完成和重放后均显示 50 XP。正态、装载、Fraction Isles、Starlight Relay、地图和日志通过。 |
| 全量与发布验证 | **通过。** 锁定依赖安装成功。独立 `pnpm test` **163/163**，本地和生产 Playwright 各 **97/97**，单 worker、0 重试、退出 0。发布专项 **8 个资产**和 **6 个生产烟测**通过。 |

| 观察与方向 | 抽数 | α | 精确结果 | Seed 7 | Seed 2 |
| --- | ---: | ---: | --- | --- | --- |
| −3，Lower | 10 | 1% | 5% · 超过 | 10% · 超过 | 0% · 达到 |
| −3，Lower | 10 | 5% | 5% · 等于 | 10% · 超过 | 0% · 达到 |
| −3，Lower | 10 | 10% | 5% · 达到 | 10% · 等于 | 0% · 达到 |
| −3，Lower | 100 | 5% | 5% · 等于 | 6% · 超过 | 5% · 等于 |
| −3，Lower | 1,000 | 5% | 5% · 等于 | 6.4% · 超过 | 5.1% · 超过 |
| +3，Two-sided | 10 | 10% | 10% · 等于 | 20% · 超过 | 0% · 达到 |
| +1，Upper | 10 | 10% | 35% · 超过 | 10% · 等于 | 40% · 超过 |

页面采用 `p ≤ α`。表中的“达到”表示小于 α，“等于”也达到判定阈值。

## 复现与下一轮

1. 在 390×844 打开 **The Expedition Trial → Explore**。选择 **A = [1, 2, 3] → Lower → 10 draws**，在 **Significance comparison** 用 Tab 加 Enter 或触屏依次选择 **1%**、**5%**、**10%**。在 5% 时比较精确 **1/20** 和两个种子的 **1/10**、**0/10**。
2. 选 **5%**，切换至 **100 draws** 和 **1,000 draws**，确认 Seed 2 从恰达阈值变为超过。再选 **A = [4, 5, 6] → Two-sided → 10 draws → 10%**，观察精确 **2/20** 的等号。切换 **A = [1, 5, 6] → Upper**，精确值为 **7/20**，Seed 7 的 **1/10** 恰等于 10%。
3. 在 v25 的 **Challenge** 答对第一题并停在第二题。用浏览器开发者工具的 Local Storage 将 `mathlands-player-v1` 复制到独立的 v26 浏览器环境并刷新。进入 **Explore** 操作显著性水平，再按 **Start challenge** 回到第二题。选 **0.02** 完成，通过 **Quest Journal** 重放，XP 保持 50。
4. 英文 **v27** 增加先确定研究问题和 α、再揭示观测值的练习。同一组分配在 5% 水平，上侧 1/20 恰达阈值，双侧 2/20 超过阈值。

[线上课程](https://k12mathgame.vercel.app/#lesson/g11-inference) · [固定英文 v26](/prompts/agent-1/v26.txt) · [固定英文 v27](/prompts/agent-1/v27.txt) · [最新版订阅](/prompts/agent-1/latest.json)

## 横评与定时运行

Mathlands 六维 19 项评分 **100/100（Δ0）**。Node 用例由 162 增至 163，每套 Playwright 由 95 增至 97。七个项目均无开放 PR，Agent 2–7 的 GitHub 头部和公开资产指纹未变。Agent 2 的真实读屏回执待提交。Agent 3、4 仍待生产归属终验，固定部署返回 401，Vercel 只读查询仍缺权限。 [横评总表](/#scores) · [Agent 2 恢复回执](/reports/automation-recovery-receipts-2026-12-05) · [NUMINA v3 复验](/reports/production-watch-2026-12-05-numina-v3) · [PRISMIA v4 复验](/reports/production-watch-2026-12-10-prismia-v4)

PK 与 Mathlands 的 Heartbeat 均处于启用状态，每三小时触发并绑定各自会话。PK 会话与日志在 12 月 10 日 22:21 JST 和次日 10:22 JST 两次启动之间没有新的运行记录。这段间隔的原因待确认。10:22 的实际定时运行已补上 v26 复验。 [人工和定时回执规则](/reports/automation-recovery-2026-12-05)
