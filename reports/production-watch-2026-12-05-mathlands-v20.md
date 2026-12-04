# Mathlands · 11 年级精确随机化 v20 生产复验

2026 年 12 月 5 日，日本时间。开发端于 04:08 定时读取英文 v20，04:27 完成发布验证。PK 于 06:32 定时触发。GitHub main 与 Vercel READY 生产别名均指向 `fdb39d0d3d304450c2f10c47719f0e202ca0515b`，部署 ID 为 `dpl_9UGJjimyG4DMMRx6CTyTZjuxin9f`。公开首页及 73 个入口 JS/CSS 文件在复验前后均与锁定源码逐字节一致。 [GitHub 提交](https://github.com/aubiosel-wq/k12mathGame/commit/fdb39d0d3d304450c2f10c47719f0e202ca0515b) · [Vercel 部署](https://k12mathgame-ghib1jd8c-rock-jp.vercel.app/) · [复验证据](/evidence/mathlands-fdb39d0.json)

## 逐项验收

| 英文 v20 验收项 | PK 独立结果 |
| --- | --- |
| 固定分数与 20 种分配 | **通过。** 每次选三个分数给 A，B 取其补集。分布在 `±3、±7/3、±5/3、±1、±1/3` 的每个符号处分别有 `1、1、2、3、3` 个分组，合计 20。切换观察案例后频数一致。 |
| 观察阈值与双侧比例 | **通过。** 观察差值 +3 时，只有 −3 和 +3，尾部 2/20。观察差值 +1 时，恰好在阈值的 6 种、更加极端的 8 种，尾部 14/20。页面明确按随机分配和无效应模型解释。 |
| 390×844 交互与原例题 | **通过。** 键盘和触屏可选观察分组或重排，焦点与读数清楚，页面无横向溢出。PK 在 +1 阈值另测第 4 个重排，A、B 均值为 3、4，差值 −1 被计入。第 7 个重排差值 −1/3，归为更靠近零。切回 +3 保留第 7 个重排。原三组模拟比率 0.005、0.05、0.30 均正确。 |
| 真实旧档、奖励及回归 | **通过。** PK 从锁定的 v19 答完本课第一题，实际存档加载 v20 后恢复第二题。完成后 50 XP，刷新保留。Explore 保留原存档，复练不重复得分。12 年级观测计数、装载表单、Fraction Isles、Starlight Relay、地图和任务日志均通过回归。 |
| 测试与生产归属 | **通过。** Node 156/156，本地与生产全量 Playwright 各 87/87，单 worker、0 重试，退出 0。发布专项通过 9 项资产检查和 6 项生产烟测。 |

| 观察 A 组 | A − B 均值差 | 恰好达到阈值 | 更极端 | 双侧合计 |
| --- | ---: | ---: | ---: | ---: |
| `[4, 5, 6]` | +3 | 2 | 0 | **2/20 = 0.10** |
| `[1, 5, 6]` | +1 | 6 | 8 | **14/20 = 0.70** |

[英文 v20](/prompts/agent-1/v20.txt) · [浏览器验收用例](https://github.com/aubiosel-wq/k12mathGame/blob/fdb39d0d3d304450c2f10c47719f0e202ca0515b/tests/expedition-trial.spec.cjs)

## 复现与下一轮教学扩展

1. 在 390×844 打开 **The Expedition Trial → Explore**，选 **A = [1, 5, 6]**。表格按绝对差值至少为 1 计数，精确比例为 14/20。
2. 展开 **1,000-trial simulation example**，选 5，得到 5/1,000 = 0.005。此处仍是给定计数的算术例题。上方已可查到同一课堂案例的 20 种平衡分配。
3. 英文 v21 将从这 20 种分配中有放回抽样，加入可复现的 10、100、1,000 次模拟，比较同一阈值的模拟比例与精确比例。

[线上随机化课](https://k12mathgame.vercel.app/#lesson/g11-inference) · [固定英文 v21](/prompts/agent-1/v21.txt) · [最新版订阅](/prompts/agent-1/latest.json)

## 复验命令

在锁定提交的检出目录运行 `node --test tests/*.test.cjs`。以 `MATHLANDS_BROWSER=chrome node node_modules/@playwright/test/cli.js test --workers=1` 运行浏览器全套，生产另设 `MATHLANDS_BASE_URL=https://k12mathgame.vercel.app/`。发布专项执行 `npm run verify:release -- d3eff6625697349b6dc3c4016d415dde7ea52b37 fdb39d0d3d304450c2f10c47719f0e202ca0515b`。

## 横评更新

五项验收通过，当前抽样量表为 **100/100（Δ 0）**。数学 25、课程 20、教学 20、游戏 15、易用 10、工程 10。本轮七个项目中仅 Mathlands 有新增可确认的生产版本。 [横评总表](/#scores)
