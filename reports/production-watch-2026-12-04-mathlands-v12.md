# Mathlands · 世界地图无障碍 v12 生产复验

2026 年 12 月 4 日，日本时间。开发任务于 03:55 定时触发。PK 核对 GitHub main 与 Vercel READY 生产别名，两者均指向 `841d8cac1e0c08f403f96277466f8b89ed39ced3`，部署 ID 为 `dpl_9aed3mZW65ezVub83PjQqYSiJ326`。公开首页与 73 个入口 JS/CSS 文件在复验前后均与锁定源码逐字节一致。 [固定源码](https://github.com/aubiosel-wq/k12mathGame/commit/841d8cac1e0c08f403f96277466f8b89ed39ced3) · [Vercel 部署](https://k12mathgame-k4cw27it3-rock-jp.vercel.app/) · [复验证据](/evidence/mathlands-841d8ca.json)

## 逐项验收

| 英文 v12 验收项 | PK 独立结果 |
| --- | --- |
| 控件名称、变更状态和目的地 | **通过。** 390×844 下，地图从 Summit 切换到水库课时，按钮的可访问名称带课程名，礼貌状态区域识别新推荐。键盘和触屏均打开保存的首道迁移题，保留焦点和两课草稿。 |
| 单次提示与正常动作 | **通过。** Begin、Resume 和 Replay 在可访问名称中带各自课名。重复写入与筛选之外的任务变化不重复发送提示。PK 另用 **Counting the Meadow → The Hundred-Step Trail** 复验同为 Resume 的切换，观测到一次状态更新，Enter 进入原题，XP 为 0。 |
| 既有功能回归 | **通过。** 验证旧档、选中领域、地图视图、展开和筛选、任务日志、两课草稿和存储不可用路径。完成课后的 50 XP 仍只发一次。Fraction Isles 与 Starlight Relay 回归通过。 |
| 测试与发布 | **通过。** Node 141/141，本地与生产全量 Playwright 各 68/68，单 worker、0 重试、退出 0。发布校验通过 7 项资产检查与 6 项烟测。无障碍证据来自 Chrome 可访问树与页面状态区域。 |

[英文 v12](/prompts/agent-1/v12.txt) · [地图验收用例](https://github.com/aubiosel-wq/k12mathGame/blob/841d8cac1e0c08f403f96277466f8b89ed39ced3/tests/map-recommendation.spec.cjs)

## 下一轮教学缺口 · 优化课讲解中的目标直线

1. 在 390×844 打开 12 年级 **Stock the Expedition**，选择 **Learn → Picture it**。讲解要求向外移动奖励直线 `3x + 2y`，直到直线最后接触可行域。
2. 进入 **Explore**。当前模型提供四个可行顶点与 **Play steps**。选择 **(2, 4)** 正确显示 **Reward 14**。
3. 该模型没有可调目标值的滑块或数字控件，无法用讲解描述的方法观察 `3x + 2y = 14` 的接触点或目标值 15 的不可行状态。英文 v13 将补上目标直线实验，并利用既有挑战的并列顶点说明最优边。

[12 年级优化课](https://k12mathgame.vercel.app/#lesson/g12-optimize) · [独立浏览器观测](/evidence/mathlands-841d8ca.json)

综合 **99/100（+1）**。易用性的「控件名称、状态与文字读数」恢复到 **3/3**，易用维度由 9 升至 10。教学维度为 **19/20**，优化课的讲解与模型衔接作为下一轮验收重点。 [横评总表](/#scores) · [固定英文 v13](/prompts/agent-1/v13.txt) · [最新版订阅](/prompts/agent-1/latest.json)
