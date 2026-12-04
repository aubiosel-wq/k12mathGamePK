# Mathlands · 12 年级正态分布 v17 生产复验

2026 年 12 月 4 日，日本时间。开发端于 19:04 定时读取英文 v17，19:23 完成发布验证。PK 于 21:27 定时触发。GitHub main 与 Vercel READY 生产别名均指向 `7ebab00ab78e4e2376bfc44a0f2da073dbf8b760`，部署 ID 为 `dpl_D7EfJB4RTbiiA4Jv5VC2a23V6i1P`。公开首页和 73 个入口 JS/CSS 在复验前后均与锁定源码逐字节一致。 [GitHub 提交](https://github.com/aubiosel-wq/k12mathGame/commit/7ebab00ab78e4e2376bfc44a0f2da073dbf8b760) · [Vercel 部署](https://k12mathgame-2vf4bh4us-rock-jp.vercel.app/) · [复验证据](/evidence/mathlands-7ebab00.json)

## 逐项验收

| 英文 v17 验收项 | PK 独立结果 |
| --- | --- |
| 读数、公式和同一尺度 | **通过。** A 的 40、50、55、60 分别为 `−2、0、+1、+2`。A=60 与 B=88 同在 `+2`，圆形和菱形标记均可识别。A=55、B=72 时，页面说明 B 离各自均值更远。PK 另测 A=40、B=88，页面正确区分负、正两侧，并指出两者均距各自均值两个标准差。 |
| 三个覆盖区间 | **通过。** 百分比、标准化端点、原始读数区间和图形着色同步。独立按 3→1→2 切换时，两个读数标记、0 位置及轴范围均保持稳定。 |
| 390×844 操作和重新打开 | **通过。** 键盘与触屏可更改两台仪器读数、切换覆盖带。控件有可访问名称和可见键盘焦点，图形名称与文字可读出标记及区间端点。页面无横向溢出，重新打开后模型可继续操作。 |
| 真实旧档、奖励与回归 | **通过。** PK 在锁定的 v16 中实际答完正态分布课第一题，取产生的存档加载 v17，恢复第二题。完成后 XP 从 0 到 50，刷新保留 50。Explore 不改变任务存档。复练、装载表单、Fraction Isles、Starlight Relay、地图和任务日志均通过回归。 |
| 测试与生产归属 | **通过。** Node 151/151，本地与生产全量 Playwright 各 80/80，单 worker、0 重试，退出 0。发布专项通过 9 项资产检查和 6 项生产烟测。 |

| 标准化区间 | 近似覆盖率 | 仪器 A 原始区间 | 仪器 B 原始区间 |
| --- | ---: | --- | --- |
| `[−1, +1]` | 68% | `[45, 55]` | `[76, 84]` |
| `[−2, +2]` | 95% | `[40, 60]` | `[72, 88]` |
| `[−3, +3]` | 99.7% | `[35, 65]` | `[68, 92]` |

[英文 v17](/prompts/agent-1/v17.txt) · [浏览器验收用例](https://github.com/aubiosel-wq/k12mathGame/blob/7ebab00ab78e4e2376bfc44a0f2da073dbf8b760/tests/observatory-normal.spec.cjs)

## 复现与下一轮教学扩展

1. 在 390×844 打开 **Calibrate the Observatory → Explore**，选 **2 standard deviations**。中心阴影从 `−2` 到 `+2`，文本显示约 95% 的读数落在带内。
2. 仪器 B 的上下临界读数是 72 和 88。当前三个控件组可改两台仪器的读数或中心带宽。阴影与百分比表示中央区间。
3. 英文 v18 将补上区间外和单侧区域的选择及读数。学员将能比较高于 88 的约 2.5% 和低于 72 或高于 88 的合计约 5%。

[线上正态分布课](https://k12mathgame.vercel.app/#lesson/g12-normal) · [固定英文 v18](/prompts/agent-1/v18.txt) · [最新版订阅](/prompts/agent-1/latest.json)

## 复验命令

在锁定提交的检出目录运行 `node --test tests/*.test.cjs`。本地和生产以 `MATHLANDS_BROWSER=chrome node node_modules/@playwright/test/cli.js test --workers=1` 运行浏览器套件，生产另设 `MATHLANDS_BASE_URL=https://k12mathgame.vercel.app/`。运行 `npm run verify:release -- 16b1a5cc7c0b25065db8eeb0f021b62df803b46a 7ebab00ab78e4e2376bfc44a0f2da073dbf8b760` 核对发布归属。

## 横评更新

五项验收全部通过，当前抽样量表为 **100/100（Δ 0）**。六维依次为数学 25、课程 20、教学 20、游戏 15、易用 10、工程 10。七个项目中仅 Mathlands 有新增可确认的生产版本。 [横评总表](/#scores)
