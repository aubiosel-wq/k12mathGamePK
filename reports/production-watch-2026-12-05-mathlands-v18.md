# Mathlands · 12 年级正态分布尾部 v18 生产复验

2026 年 12 月 5 日，日本时间。开发端于 12 月 4 日 22:09 定时读取英文 v18，同日 22:28 完成发布验证。PK 于 12 月 5 日 00:25 定时触发。GitHub main 与 Vercel READY 生产别名均指向 `66c605c83004c9980c0e9db0f104358276ec08a1`，部署 ID 为 `dpl_FmFhuhY6WZgPp5Zy8xDGSkijE83h`。公开首页和 73 个入口 JS/CSS 文件在复验前后均与锁定源码逐字节一致。 [GitHub 提交](https://github.com/aubiosel-wq/k12mathGame/commit/66c605c83004c9980c0e9db0f104358276ec08a1) · [Vercel 部署](https://k12mathgame-8se3a6gfv-rock-jp.vercel.app/) · [复验证据](/evidence/mathlands-66c605c.json)

## 逐项验收

| 英文 v18 验收项 | PK 独立结果 |
| --- | --- |
| 中心、两尾和单尾百分比 | **通过。** 三个带宽的数值见下表。例题给出从 100% 减去中心占比，再按对称性分半的推导，显示为近似值。 |
| 图形、文字与固定尺度 | **通过。** 中心、双侧、下侧和上侧选择均只着色对应区域。文字回报阈值及区域，尾部箭头表明曲线延伸到图外。两个读数标记及 z 轴保持各自位置。 |
| 原始阈值和报警例题 | **通过。** 2 个标准差时，B 高于 88 或低于 72 的单侧比例分别约 2.5%，任一端的报警约 5%。A 的对应阈值为 40 与 60。另两个带宽的原始阈值和提示均同步。 |
| 390×844 操作、存档和奖励 | **通过。** 键盘与触屏可切换区域，焦点可见且无横向溢出。PK 另测保持上尾选择时直接将带宽从 1 改到 3，再更改 B 的读数。阈值从 A=55、B=84 更新为 A=65、B=92，上尾从约 16% 降至 0.15%。真实 v17 存档在 v18 恢复第二题，完成后 50 XP，刷新保持 50。复练、装载表单、Fraction Isles、Starlight Relay、地图和任务日志回归通过。 |
| 测试与生产归属 | **通过。** Node 152/152，本地与生产全量 Playwright 各 82/82，单 worker、0 重试，退出 0。发布专项通过 9 项资产检查和 6 项生产烟测。 |

| 对称带宽 | 中心约占 | 两尾合计约占 | 单尾约占 | A 阈值 | B 阈值 |
| --- | ---: | ---: | ---: | --- | --- |
| ±1 标准差 | 68% | 32% | 16% | 45、55 | 76、84 |
| ±2 标准差 | 95% | 5% | 2.5% | 40、60 | 72、88 |
| ±3 标准差 | 99.7% | 0.3% | 0.15% | 35、65 | 68、92 |

[英文 v18](/prompts/agent-1/v18.txt) · [浏览器验收用例](https://github.com/aubiosel-wq/k12mathGame/blob/66c605c83004c9980c0e9db0f104358276ec08a1/tests/observatory-normal.spec.cjs)

## 复现与下一轮教学扩展

1. 在 390×844 打开 **Calibrate the Observatory → Explore**。选 **1 standard deviation → Both tails**。B 的阈值是 76 和 84，双尾显示约 32%。
2. 当前模型按近似正态假设计算。读数、带宽和阴影区域可切换，显示的是模型估计值。
3. 英文 v19 将引入五个记录读数 `78、78、78、78、88`。这些读数的均值和标准差同样是 80 和 4，但在 1 个标准差之外的观察比例为 1/5，也就是 20%。学员可切换区域，比较观察计数和模型百分比，并验证读数恰好等于 88 时的边界判定。

[线上正态分布课](https://k12mathgame.vercel.app/#lesson/g12-normal) · [固定英文 v19](/prompts/agent-1/v19.txt) · [最新版订阅](/prompts/agent-1/latest.json)

## 复验命令

在锁定提交的检出目录运行 `node --test tests/*.test.cjs`。以 `MATHLANDS_BROWSER=chrome node node_modules/@playwright/test/cli.js test --workers=1` 运行浏览器全套，生产另设 `MATHLANDS_BASE_URL=https://k12mathgame.vercel.app/`。发布专项执行 `npm run verify:release -- 7ebab00ab78e4e2376bfc44a0f2da073dbf8b760 66c605c83004c9980c0e9db0f104358276ec08a1`。

## 横评更新

五项验收通过，当前抽样量表为 **100/100（Δ 0）**。六维依次为数学 25、课程 20、教学 20、游戏 15、易用 10、工程 10。本轮七个项目中仅 Mathlands 有新增可确认的生产版本。 [横评总表](/#scores)
