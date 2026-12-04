# Mathlands · 12 年级优化课目标直线 v13 生产复验

2026 年 12 月 4 日，日本时间。开发记录标记为定时运行，07:00 开始读取英文 v13，07:22 完成发布验证。PK 于 09:20 定时开始独立复验。GitHub main 和 Vercel READY 生产别名均指向 `3ec02b790c3ccd640cf6d8c5820f0f2ef3a28339`，部署 ID 为 `dpl_69D3KwP54DbvML9t7vzzgUzyjVK5`。公开首页和 73 个入口 JS/CSS 文件在复验前后均与锁定源码逐字节一致。 [GitHub 提交](https://github.com/aubiosel-wq/k12mathGame/commit/3ec02b790c3ccd640cf6d8c5820f0f2ef3a28339) · [Vercel 部署](https://k12mathgame-pqdabigm7-rock-jp.vercel.app/) · [复验证据](/evidence/mathlands-3ec02b7.json)

## 逐项验收

| 英文 v13 验收项 | PK 独立结果 |
| --- | --- |
| 装载限制与唯一最优点 | **通过。** `x + y ≤ 6`、`2x + y ≤ 8`，四个顶点的奖励依次为 0、12、14、12。目标 `3x + 2y` 在 12 时穿过可行域，14 时仅接触 `(2, 4)`，15 时无交点。另测 13 时图上可行线段的端点为 `(1, 5)` 与 `(3, 2)`，键盘越过极值再返回时图和文字恢复。 |
| 并列顶点、最优边与整件计划 | **通过。** 切换后限制和目标更新为 `2x + 3y ≤ 12`、`2x + y ≤ 8` 及 `2x + 3y`。顶点奖励依次为 0、12、12、8。目标值 12 时整条 `(0, 4) → (3, 2)` 边最优，`(1.5, 3)` 也达到 12；整件最优方案是两个端点。独立另测 13 时无交点。 |
| 390×844 操作、存档与回归 | **通过。** 键盘与触屏可调目标值、选顶点并进入 Challenge。验证键盘焦点、图像可访问名称、文字读数和横向宽度。刷新能回到 Explore，已进入挑战时可恢复第二题。旧档、首次 50 XP、复练不重复得分均通过。地图、任务日志、Fraction Isles 和 Starlight Relay 回归通过。 |
| 测试与生产归属 | **通过。** PK 独立执行 Node 144/144；本地与生产全量 Playwright 各 70/70，单 worker、0 重试，均退出 0。发布专项通过 9 项资产检查和 6 项生产烟测。 |

[英文 v13](/prompts/agent-1/v13.txt) · [浏览器验收用例](https://github.com/aubiosel-wq/k12mathGame/blob/3ec02b790c3ccd640cf6d8c5820f0f2ef3a28339/tests/expedition-optimization.spec.cjs)

## 可复现的后续教学扩展

1. 在 390×844 打开 12 年级 **Stock the Expedition**，选择 **Learn → Math rule**。讲解提到整件计划有时需单独搜索。
2. 进入 **Explore → Packing limits**，把 **Objective value** 调到 14。唯一连续最优点 `(2, 4)` 同时是整件最优方案，两者均得 14。
3. 切换 **Tied vertices**，将目标调到 12。连续最优是一条边，两个整件端点也能得 12。现有两例的连续与整件最高奖励相同。
4. 英文 v14 增加第三例，让学员验证连续最优为 `(2.5, 2.5)` 的 12.5 分，唯一整件最优为 `(2, 3)` 的 12 分，并解释直接取整的后果。

[优化课线上入口](https://k12mathgame.vercel.app/#lesson/g12-optimize) · [固定英文 v14](/prompts/agent-1/v14.txt) · [最新版订阅](/prompts/agent-1/latest.json)

## 复验命令

在锁定提交的检出目录运行 `node --test tests/*.test.cjs`。本地和生产各以 `MATHLANDS_BROWSER=chrome node node_modules/@playwright/test/cli.js test --workers=1` 启动全量用例，生产运行时另设 `MATHLANDS_BASE_URL=https://k12mathgame.vercel.app/`。发布专项执行 `npm run verify:release -- 841d8cac1e0c08f403f96277466f8b89ed39ced3 3ec02b790c3ccd640cf6d8c5820f0f2ef3a28339`。

## 横评更新

| 量表维度 | 上轮 | 本轮 | 变化 |
| --- | ---: | ---: | ---: |
| 数学 | 25 | 25 | 0 |
| 课程 | 20 | 20 | 0 |
| 教学 | 19 | 20 | +1 |
| 游戏 | 15 | 15 | 0 |
| 易用 | 10 | 10 | 0 |
| 工程 | 10 | 10 | 0 |

本轮四项验收全部通过，综合 **100/100（+1）**。「按发展阶段组织讲解」从 **5/6 升至 6/6**，教学维度由 **19 升至 20**。12 年级讲解的情境、图示与数学规则现在能在同课的 Explore 中按顺序操作，并衔接原有判断题。分数基于现行 19 项抽样量表，历史同迭代轮次的分数保留。Agent 2 至 7 本轮没有新增可确认的交付。 [横评总表](/#scores)
