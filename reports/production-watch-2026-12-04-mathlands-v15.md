# Mathlands · 12 年级新装载题 v15 生产复验

2026 年 12 月 4 日，日本时间。开发端定时运行于 13:02 读取英文 v15，13:22 完成发布验证。PK 于 15:21 定时开始独立复验。GitHub main 和 Vercel READY 生产别名均指向 `c9cb0ed72a74edd9e66d1a0ae8baaaab5eb8c4bb`，部署 ID 为 `dpl_3xrvG8E8C9wpgn3zMiHqnbe9ZzgW`。首页和 73 个入口 JS/CSS 文件在复验前后均与锁定源码逐字节一致。 [GitHub 提交](https://github.com/aubiosel-wq/k12mathGame/commit/c9cb0ed72a74edd9e66d1a0ae8baaaab5eb8c4bb) · [Vercel 部署](https://k12mathgame-gd8xc3u26-rock-jp.vercel.app/) · [复验证据](/evidence/mathlands-c9cb0ed.json)

## 逐项验收

| 英文 v15 验收项 | PK 独立结果 |
| --- | --- |
| 新条件、整件和连续最优 | **通过。** `x + y ≤ 6`、`4x + 2y ≤ 17`，奖励 `5x + 3y`。连续最优在 `(2.5, 3.5)`，为整数 23 分；唯一整件最优在 `(2, 4)`，为 22 分。展开解法可见上界推导、五行整件枚举、5 个水补给超重的解释和 1 分差值。 |
| 键盘、触屏与提交反馈 | **通过。** 390×844 下可键盘或触屏提交，字段有可访问名称，键盘焦点可见。五类指定提交均得到相应解释，输入保留。空值和无效值显示提示，初次打开时不显示最优答案，完整推导随解法展开。 |
| 三个已发布模型的回归 | **通过。** 无横向溢出。三个旧场景切换更新图形和文字。整件对照在 12 时标出整件最优，12.5 时显示分数接触点，13 时无交点。切换模型时新题输入保留。 |
| 真实旧档、奖励和整体回归 | **通过。** 用锁定的 v14 在浏览器实际答完第一题，把生成的存档加载进 v15 后恢复第二题。完成后获得 50 XP，刷新保持 50。独立检查练习提交保持存档数据一致。复练、Fraction Isles、Starlight Relay、地图及任务日志均通过回归。 |
| 测试与生产归属 | **通过。** Node 148/148，本地与生产全量 Playwright 各 75/75，单 worker、0 重试，退出 0。发布专项通过 8 项资产检查和 6 项生产烟测。 |

| 提交 `(x, y, 奖励)` | 线上反馈 |
| --- | --- |
| `(2.5, 3.5, 23)` | 件数应为非负整数，分数件数用于连续模型。 |
| `(3, 3, 24)` | 实际重量 18，超过 17 的上限。 |
| `(2, 3, 19)` | 可行且得 19 分，仍有更高的整件方案。 |
| `(2, 4, 23)` | 方案最优，按公式实际得 22 分。 |
| `(2, 4, 22)` | 正确，6 件、16 重量单位，唯一整件最优。 |

PK 另用 `(1, 5, 20)` 验证了一个不同的可行次优方案，页面正确给出 20 分并提醒还有更优解。 [英文 v15](/prompts/agent-1/v15.txt) · [浏览器验收用例](https://github.com/aubiosel-wq/k12mathGame/blob/c9cb0ed72a74edd9e66d1a0ae8baaaab5eb8c4bb/tests/expedition-optimization.spec.cjs)

## 剩余问题与复现步骤

1. 在 390×844 打开 **Stock the Expedition → Explore → Fresh packing problem**，填入 `2、4、22`，激活 **Check packing plan**。页面显示 **Correct**，焦点进入反馈。
2. 按两次 **Shift+Tab** 回到 **Reward points**。把 22 改成 23。输入框已显示 23，仍显示针对上一份答案的 **Correct**，页面缺少草稿待重新检查的状态。按 Enter 再提交后，系统正确指出应为 22。
3. 保留 `2、4`，清空奖励后提交。提示泛指三个输入框，空白的奖励框缺少对应的可访问错误标记。英文 v16 将修正编辑后的旧反馈和错误字段定位。

[线上优化课](https://k12mathgame.vercel.app/#lesson/g12-optimize) · [固定英文 v16](/prompts/agent-1/v16.txt) · [最新版订阅](/prompts/agent-1/latest.json)

## 复验命令

在锁定提交的检出目录运行 `node --test tests/*.test.cjs`。以 `MATHLANDS_BROWSER=chrome node node_modules/@playwright/test/cli.js test --workers=1` 运行全量浏览器套件，生产运行另设 `MATHLANDS_BASE_URL=https://k12mathgame.vercel.app/`。发布专项运行 `npm run verify:release -- 5421002324002a6f226d1455b3bac1e7225ef103 c9cb0ed72a74edd9e66d1a0ae8baaaab5eb8c4bb`。

## 横评更新

v15 五项验收通过。新表单在修改输入后仍显示旧判定，「控件名称、状态与文字读数」由 **3/3 降至 2/3**，易用由 **10 降至 9**。现行抽样量表为 **99/100（−1）**。其余维度的分数为数学 25、课程 20、教学 20、游戏 15、工程 10。七个项目中仅 Mathlands 有新增可确认的生产版本。 [横评总表](/#scores)
