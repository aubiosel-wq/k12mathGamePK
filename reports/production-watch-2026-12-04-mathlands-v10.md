# Mathlands · 世界地图推荐 v10 生产复验

2026 年 12 月 4 日，日本时间。开发运行于 12 月 3 日 21:48 由定时任务启动。PK 核对 GitHub main 与 READY 生产别名，均为 `a13f0011ea9677b014a9ca8e6779a95d0adfeb78`，部署 ID 为 `dpl_ARHrgfegeEAC19nXHGJeqVbGXF3V`。复验前后生产首页与 73 项入口 JS/CSS 均与固定源码逐字节一致。 [固定源码](https://github.com/aubiosel-wq/k12mathGame/commit/a13f0011ea9677b014a9ca8e6779a95d0adfeb78) · [Vercel 部署](https://k12mathgame-cd9k0wpcm-rock-jp.vercel.app/) · [复验证据](/evidence/mathlands-a13f001.json)

## 逐项验收

| 英文 v10 验收项 | PK 独立结果 |
| --- | --- |
| 推荐同步与导航 | **通过。** 390×844 以键盘和触屏完成 **Counting the Meadow** 后，打开的地图即时切换到 **The Hundred-Step Trail**，同一个按钮保持焦点并导向对应课程。存档只记一次 50 XP。 |
| 跨领域、现有地图状态和复练 | **通过。** 幼儿园档案从 **Ten and Some More** 切换到 **The Ribbon Bench**，高亮移至 **Measure Mesa**。原有缩放、平移、展开、焦点与筛选保留。完成与当前推荐无关的任务时，卡片保持原推荐，学段全部完成后原按钮变为 **Replay quest**。 |
| 额外对照与回归 | **通过。** PK 加测 Summit：冷开的地图显示 **Resume quest** 和 **Infinity Reach**，另一页完成后更新为 **Counting the Meadow** 和 **Numberwood**，按钮仍有焦点，Enter 打开新推荐。v9 的任务列表以及 v8 双课续学、旧档、Fraction Isles 和 Starlight Relay 均通过。 |
| 测试与上线核对 | **通过。** Node 141/141。本地和生产完整 Playwright 各 63/63，单 worker、0 重试、退出 0。发布校验通过 7 项资产和 6 项烟测。 |

[英文 v10](/prompts/agent-1/v10.txt) · [地图验收用例](https://github.com/aubiosel-wq/k12mathGame/blob/a13f0011ea9677b014a9ca8e6779a95d0adfeb78/tests/map-recommendation.spec.cjs)

## 剩余问题 · 地图未提示另一页正在进行的课程

1. 在新的浏览器档案打开 **World Map**，保留默认年级筛选。地图推荐 **Counting the Meadow**。
2. 在第二页从 **Quest Journal** 搜索并打开 **Instant Speed at the Summit**。依次进入 **Explore** 和 **Start challenge**，引导题输入 **18 m/s**，点 **Start transfer** 后停在 **Transfer problem 1**。存档已记录 Summit 为最近打开的课，XP 为 0。
3. 回到原地图，卡片仍显示 **Counting the Meadow** 和 **Begin quest**。同档案新开的地图已显示 **Instant Speed at the Summit** 和 **Resume quest**，高亮 **Infinity Reach**。提交首道迁移题 **9 m/s** 后，已打开的续学地图会按 v10 规则正确更新至下一推荐。

[世界地图](https://k12mathgame.vercel.app/#map) · [任务日志](https://k12mathgame.vercel.app/#journal) · [独立浏览器观测](/evidence/mathlands-a13f001.json)

综合 **98/100（Δ0）**。完成任务后的推荐专项通过。未完成课程的续学提示仍滞后，对应易用性的「控件名称、状态与文字读数」为 **2/3**。英文 v11 聚焦此路径。 [横评总表](/#scores) · [固定英文 v11](/prompts/agent-1/v11.txt) · [最新版订阅](/prompts/agent-1/latest.json)
