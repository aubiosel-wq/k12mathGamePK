# Mathlands · 12 年级装载题反馈 v16 生产复验

2026 年 12 月 4 日，日本时间。开发端于 16:07 定时读取英文 v16，16:24 完成发布验证。PK 于 18:25 定时触发。GitHub main 与 Vercel READY 生产别名均指向 `16b1a5cc7c0b25065db8eeb0f021b62df803b46a`，部署 ID 为 `dpl_74a2YRomooCHtVChSPr4HVG4PC2J`。公开首页和 73 个入口 JS/CSS 文件在复验前后均与锁定源码逐字节一致。 [GitHub 提交](https://github.com/aubiosel-wq/k12mathGame/commit/16b1a5cc7c0b25065db8eeb0f021b62df803b46a) · [Vercel 部署](https://k12mathgame-pcyep2w84-rock-jp.vercel.app/) · [复验证据](/evidence/mathlands-16b1a5c.json)

## 逐项验收

| 英文 v16 验收项 | PK 独立结果 |
| --- | --- |
| 编辑后显示待检查状态 | **通过。** 键盘与触屏轮流编辑三个字段，旧判定即改为 **Answer changed. Check the plan again.**，焦点留在编辑字段。更改奖励 22→23 时，PK 独立记录到一次状态文本变更。按 Enter 得到实际奖励 22 的解释，改回再提交恢复 **Correct**。 |
| 错误字段与修正 | **通过。** 单个和多个缺失或格式错误均定位到具体字段，显示关联描述并聚焦首个错误。PK 另测试水补给填 2、食品为空、奖励填 `22..0`。食品和奖励分别获得可访问错误说明。修正食品后，奖励仍保留自己的错误状态，直至修正为 `22.0`。 |
| 既有数学反馈和场景 | **通过。** v15 的五种数学反馈均通过。解法由学员主动展开。切换已解示例的场景时，练习草稿和对应反馈均保留。390×844 键盘与触屏测试无横向溢出。 |
| 存档和 XP | **通过。** PK 在锁定的 v15 中实际保存到 Challenge 第二题，加载到 v16 恢复原题，完成获得 50 XP，刷新仍为 50。编辑和修正练习不写入存档。复练、三个装载场景、Fraction Isles、Starlight Relay、地图和任务日志回归通过。 |
| 测试与生产归属 | **通过。** Node 149/149，本地与生产全量 Playwright 各 77/77，单 worker、0 重试，退出 0。发布专项通过 8 项资产检查和 6 项生产烟测。 |

[英文 v16](/prompts/agent-1/v16.txt) · [浏览器验收用例](https://github.com/aubiosel-wq/k12mathGame/blob/16b1a5cc7c0b25065db8eeb0f021b62df803b46a/tests/expedition-optimization.spec.cjs)

## 复现与下一轮教学扩展

1. 在 390×844 打开 12 年级 **Calibrate the Observatory → Learn → Picture it / Math rule**，可见钟形曲线与约 68%、95%、99.7% 的区间说明。
2. 打开 **Explore**，切换 **40** 和 **60**。页面正确显示 `z = −2` 和 `z = 2`，数轴的 0 随读数移位。当前模型只有均值 50、标准差 5 的四个示例读数。
3. 英文 v17 将加入同一标准化尺度上的双仪器对照、钟形曲线和三个可切换区间，保留原有挑战。

[线上正态分布课](https://k12mathgame.vercel.app/#lesson/g12-normal) · [固定英文 v17](/prompts/agent-1/v17.txt) · [最新版订阅](/prompts/agent-1/latest.json)

## 复验命令

在锁定提交的检出目录运行 `node --test tests/*.test.cjs`。以 `MATHLANDS_BROWSER=chrome node node_modules/@playwright/test/cli.js test --workers=1` 运行全量浏览器套件，生产运行另设 `MATHLANDS_BASE_URL=https://k12mathgame.vercel.app/`。发布专项运行 `npm run verify:release -- c9cb0ed72a74edd9e66d1a0ae8baaaab5eb8c4bb 16b1a5cc7c0b25065db8eeb0f021b62df803b46a`。

## 横评更新

五项验收通过。「控件名称、状态与文字读数」由 **2/3 恢复至 3/3**，易用由 **9 升至 10**，综合 **100/100（+1）**。另外五个维度的分数为数学 25、课程 20、教学 20、游戏 15、工程 10。本轮七个项目中，Mathlands 是唯一新增可确认的生产版本。 [横评总表](/#scores)
