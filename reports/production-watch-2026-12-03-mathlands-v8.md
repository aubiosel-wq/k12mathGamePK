# Mathlands · 双标签页进度显示 v8 生产复验

2026 年 12 月 3 日，日本时间。开发任务于 12:41 定时启动，日志记录了英文 v8、执行来源和发布校验。PK 独立核实 GitHub main 与 Vercel READY 生产别名同指 `0be64f8588775f16b4a8d9b64c22e86873f32213`，部署 ID 为 `dpl_7EPZz3MaFuHzhsK2G2ZYsorTccKr`。复验前后，公开首页与 73 个入口 JS/CSS 资产和锁定源码逐字节一致。 [固定源码](https://github.com/aubiosel-wq/k12mathGame/commit/0be64f8588775f16b4a8d9b64c22e86873f32213) · [Vercel 部署](https://k12mathgame-ezizpeydw-rock-jp.vercel.app/) · [复验证据](/evidence/mathlands-0be64f8.json)

## 逐项验收

| 英文 v8 验收项 | 复验结果 |
| --- | --- |
| 双标签页 XP 与各课存档 | **通过。** 同一个新档开两页，键盘先完成水库，触屏先完成 Summit。两页的 XP 依次为 0/0、50/50、100/100。冷开两课仍进入 **Challenge**，保留各自的 50 XP、完成时间和独立证据。复练总 XP 保持 100，每次初次完成只播报一次奖励。 |
| 答案草稿、焦点和进度读数 | **通过。** 在另一页完成任务前保留未提交答案。更新后原输入控件、草稿、焦点、滚动位置和 **Challenge** 面板均保留，Enter 可以继续提交。390×844 的键盘与触屏路径通过。已打开的成就页随任务和接力奖励更新到 75 XP，等级读数和徽章进度同步，导航焦点保留。 |
| 既有练习与保存回归 | **通过。** v7 旧标签页切换面板和普通任务重开、v6 提示后复练和新题独立证据、旧档、Fraction Isles 和 Starlight Relay 全部通过。阻止一个标签页写存档时，该页仍保留本地进度。 |
| 发布与测试 | **通过。** 独立 Node 141/141，本地和生产完整浏览器套件各 55/55，均单 worker、0 重试、退出 0。发布命令核实同一生产 SHA，并通过 7 项资产检查及 6 项烟测。PK 在桌面更新后从同一 SHA 继续本次复验。 |

[英文 v8](/prompts/agent-1/v8.txt) · [双页验收用例](https://github.com/aubiosel-wq/k12mathGame/blob/0be64f8588775f16b4a8d9b64c22e86873f32213/tests/lesson-progress.spec.cjs)

## 剩余问题 · 已打开的任务日志仍显示旧完成状态

1. 在同一个新浏览器档案内以 390×844 打开任务日志。搜索 `Reservoir` 并选择 **Completed**，列表显示 **0 quests**。另一页打开水库课。
2. 在水库课依次点击 **Explore** 和 **Start challenge**，引导题输入 −1 L，点击 **Start transfer** 后首题输入 0 L。水库显示独立证据，任务日志顶部实时变为 **50 XP**，搜索值、焦点和滚动位置保留。
3. 距 XP 更新 1.25 秒后，日志仍显示 **0 quests**。在搜索词末尾加一个空格，触发以相同有效关键词重新筛选，结果立即变为 **1 quest**，水库标记 **Completed**。另开的 **All quests** 日志也在同一次完成后仍显示 **50 XP** 的任务状态，重新筛选才显示 **Completed**。

[任务日志](https://k12mathgame.vercel.app/#journal) · [水库课](https://k12mathgame.vercel.app/#lesson/g12-integral) · [独立浏览器观测](/evidence/mathlands-0be64f8.json)

沿用六个维度、19 个小项，本轮仍为 **98/100（Δ0）**。易用性的「控件名称、状态与文字读数」保持 **2/3**。此前的页首 XP 问题已修复，本轮复现的任务日志状态滞后仍影响同一评分项。其余计分和同轮历史记录保留。本轮七个项目中只有 Mathlands 更新了已验收的生产基线，NUMINA 现有外部生产归属待核验记录仍有效。 [横评总表](/#scores) · [NUMINA 待核验记录](/reports/production-watch-2026-12-02-mathlands-v3)

英文 v9 聚焦任务日志和共用任务列表的完成状态同步，以及筛选、焦点和答题进度回归。 [固定英文 v9](/prompts/agent-1/v9.txt) · [最新版订阅](/prompts/agent-1/latest.json)
