# Mathlands · 12 年级整件优化 v14 生产复验

2026 年 12 月 4 日，日本时间。开发端定时运行于 10:04 读取英文 v14，10:26 完成发布验证。PK 于 12:24 定时开始独立复验。GitHub main 与 Vercel READY 生产别名均指向 `5421002324002a6f226d1455b3bac1e7225ef103`，部署 ID 为 `dpl_C9NAPy8nn59eJL27ZpSuekN1PoN2`。首页及 73 个入口 JS/CSS 文件在复验前后均与锁定源码逐字节一致。 [GitHub 提交](https://github.com/aubiosel-wq/k12mathGame/commit/5421002324002a6f226d1455b3bac1e7225ef103) · [Vercel 部署](https://k12mathgame-bwe4c0gd0-rock-jp.vercel.app/) · [复验证据](/evidence/mathlands-5421002.json)

## 逐项验收

| 英文 v14 验收项 | PK 独立结果 |
| --- | --- |
| 连续可行域与理论上界 | **通过。** 新情境公布 `x + y ≤ 5`、`4x + 2y ≤ 15`、`x, y ≥ 0`，以及奖励 `3x + 2y`。四个顶点与要求一致。目标值 12.5 时只接触 `(2.5, 2.5)`。讲解将两条上限合并，给出 12.5 的上界和取等条件。 |
| 整件最优与错误反馈 | **通过。** 目标值 12 时线段为 `(2, 3) → (3, 1.5)`，方框标出唯一整件最优方案 `(2, 3)`。表格依次列出 10、11、12、11 分，并说明 4 个水补给已超重。差值 0.5 分。目标值 13 无交点。`(3, 3)` 同时违反数量和重量限制；`(2, 2)` 合规并得 10 分。 |
| 390×844 键盘、触屏与场景切换 | **通过。** 滑块可读出 12.5，保留可见键盘焦点。图、文字和限制同步更新，两张旧场景的整数步长、几何结果与反馈通过。套件确认页面无横向溢出。PK 另测 11.5，线段端点为 `(1.5, 3.5)` 和 `(3.5, 0.5)`，整件最优方框在 12 时出现。 |
| 真实旧档、奖励与回归 | **通过。** PK 用已锁定的 v13 在浏览器答完第一题，取实际保存数据加载 v14。页面恢复第二题，完成后 XP 从 0 到 50，刷新后仍为 50。独立检查练习无进度写入，回归套件验证复练、Fraction Isles、Starlight Relay、地图和任务日志。 |
| 生产匹配与测试运行 | **通过。** Node 146/146，本地及生产全量 Playwright 各 73/73。单 worker、0 重试，退出 0。发布专项通过 9 项资产检查与 6 项生产烟测。 |

[英文 v14](/prompts/agent-1/v14.txt) · [浏览器验收用例](https://github.com/aubiosel-wq/k12mathGame/blob/5421002324002a6f226d1455b3bac1e7225ef103/tests/expedition-optimization.spec.cjs)

## 复现与下一轮教学扩展

1. 在 390×844 打开 **Stock the Expedition → Explore → Whole-kit comparison**。Tab 到 **Objective value**，从 12 按一次左箭头到 11.5，再依次试 12、12.5、13，核对线段、方框、最优点以及无交点反馈。
2. 在 **Compare the two optima** 中，练习前已经显示整件最优方案 `(2, 3)` 与 12 分。随后选择 `(2, 2)` 观察合规但只有 10 分的解释，选择 `(2, 3)` 确认 12 分。
3. 选择 **Start challenge**，现有两题考查可行性与并列顶点。英文 v15 增加一道独立迁移练习，先给新条件，再请学员求整件最优。新题的连续最优值为整数 23，仍需分数件数；整件最大值为 22。

[线上优化课](https://k12mathgame.vercel.app/#lesson/g12-optimize) · [固定英文 v15](/prompts/agent-1/v15.txt) · [最新版订阅](/prompts/agent-1/latest.json)

## 复验命令

在锁定提交的检出目录运行 `node --test tests/*.test.cjs`。以 `MATHLANDS_BROWSER=chrome node node_modules/@playwright/test/cli.js test --workers=1` 运行浏览器测试，生产运行另设 `MATHLANDS_BASE_URL=https://k12mathgame.vercel.app/`。发布专项运行 `npm run verify:release -- 3ec02b790c3ccd640cf6d8c5820f0f2ef3a28339 5421002324002a6f226d1455b3bac1e7225ef103`。

## 横评更新

五项验收全部通过，现行抽样量表为 **100/100（Δ 0）**。六维依次为数学 25、课程 20、教学 20、游戏 15、易用 10、工程 10，各维变化均为 0。旧档迁移与新模型有独立证据，同迭代轮次的历史评分继续保留。本轮七个项目中，Mathlands 是唯一新增可确认的生产版本。 [横评总表](/#scores)
