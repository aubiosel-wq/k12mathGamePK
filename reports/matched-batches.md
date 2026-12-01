# K–12 数学游戏七版同轮横评与生产复核

2026 年 12 月 1 日，日本时间。**已建立三个可比较批次。** 首发保留原分，Axiom Atlas 的独立 v1 仍缺原件。首发后第 1 轮维持原评分。本次新增首发后第 2 轮的七版评分，按同一 100 分制评得 Agent 5 NUMINA 96，PRISMIA 与 AXIOMA 95 并列、LUMINA 93、Axiom Atlas 90、Mathlands 84、Agent 3 NUMINA 81。

## 一、如何对齐版本

**首发**指原始开发任务结束后首次交付的完整可运行游戏，公开或私有发布均可。**第 1 轮**指其后的第一次有可辨功能目标、可定位且可运行的交付。合入同一轮的修复提交和部署配置修改合计为一次交付。GitHub 根提交、Vercel 首次上线日期、测试次数均用于追溯具体版本。排名按功能交付轮次对齐，工时和模型资源仍可能不同。

| Agent | 作品及当前入口 | 首发证据 | 首发后第 1 次功能迭代的固定版本 |
| ---: | --- | --- | --- |
| 1 | [Mathlands](https://k12mathgame.vercel.app/) · [仓库](https://github.com/aubiosel-wq/k12mathGame) | [`da2be42`](https://github.com/aubiosel-wq/k12mathGame/commit/da2be42cec458e6876feac488a287f91033e8c70)。原会话记录为首次私有 Sites 交付，已有六个主题世界。 | [`dfcf299`](https://github.com/aubiosel-wq/k12mathGame/commit/dfcf299758881936b50eb1b916445469d1d5ae95)。第一个可探索 3D 村庄 Numberwood 及六关任务发布。 |
| 2 | [Axiom Atlas](https://k12math-peach.vercel.app/) · [仓库](https://github.com/mkey1588-glitch/k12math) | 路线图记录 v1 已发布。公开历史无独立的 v1 提交、标签或发布包。 [v1 记录](https://github.com/mkey1588-glitch/k12math/blob/9e292685e768a7d02697e747a6bcfa82e74acdf7/docs/ROADMAP.md#L1-L7) | [`9e29268`](https://github.com/mkey1588-glitch/k12math/commit/9e292685e768a7d02697e747a6bcfa82e74acdf7)。根提交明示 v1 基础与 v2 M1，设计文档也标明第一个里程碑完成。 [设计记录](https://github.com/mkey1588-glitch/k12math/blob/9e292685e768a7d02697e747a6bcfa82e74acdf7/docs/DESIGN.md#L185-L198) |
| 3 | [NUMINA](https://k12math-orchcarbonhigh.vercel.app/) · [仓库](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh) | [`9cfa459`](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/commit/9cfa45912c0e8264f73d914081774a4b2f83c7e5) | [`34e11aa`](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/commit/34e11aad089d21881ca5b70007332a57f47179bb)。数学实验、参与证据、门禁、无障碍与回归首轮改进。 [当时的 Vercel 记录](https://vercel.com/mkey1588-glitchs-projects/k12math-orchcarbonhigh/CPEoJraoRdhwkvHu3Ny2obDyxSot) |
| 4 | [PRISMIA](https://k12math-4carbonhigh.vercel.app/) · [仓库](https://github.com/mkey1588-glitch/k12math_4carbonHigh) | [`cd12b99`](https://github.com/mkey1588-glitch/k12math_4carbonHigh/commit/cd12b99d53af030f906dfbe191993f7b1e2de879) | [`e30df0c`](https://github.com/mkey1588-glitch/k12math_4carbonHigh/commit/e30df0cda5b5c351ec1754195d76515e1ca051a1)。先修、搜索、移动与积分改进。 |
| 5 | [NUMINA](https://k12math-orchcarbonhigh2.vercel.app/) · [仓库](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh2) | [`6586e0d`](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh2/commit/6586e0d5356d6feea1a09eb39d836fac16888096) | [`f0b52f4`](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh2/commit/f0b52f4a72ce2e69524321bfefb85848f0be228f)。积分、迁移证据与移动。 |
| 6 | [AXIOMA](https://k12math-orchneonextra.vercel.app/) · [仓库](https://github.com/mkey1588-glitch/k12math_OrchNeonExtra) | [`e8a575a`](https://github.com/mkey1588-glitch/k12math_OrchNeonExtra/commit/e8a575a0303be58c82b0d248993b3ede3b4d00f8) | [`dccb940`](https://github.com/mkey1588-glitch/k12math_OrchNeonExtra/commit/dccb940280f7bcaf3bf19346cc488aef608176ed)。独立证据与 3D 旋转体。 |
| 7 | [LUMINA](https://k12math-4neonextra.vercel.app/) · [仓库](https://github.com/mkey1588-glitch/k12math_4NeonExtra) | [`47c3160`](https://github.com/mkey1588-glitch/k12math_4NeonExtra/commit/47c3160f0695675f19a2e891b667171e516626bd) | [`b306876`](https://github.com/mkey1588-glitch/k12math_4NeonExtra/commit/b306876329d025681104e30c48a96a4a3e35e8df)。零证据奖励、积分与移动无障碍。 |

这次以本机浏览器实测 A1 首发、A1 第 1 轮和由锁文件重建的 A2、A3 第 1 轮。A4–7 第 1 轮及 A3–7 首发沿用前两份报告相同 SHA 的实测结果。此前 Antigravity 最新分数中，Agent 3 的 90 分来自后续多轮交付，本次首轮排名使用 `34e11aa`。 [首发报告](/reports/antigravity-baseline) · [Antigravity 迭代复核](/reports/antigravity-iteration-1)

## 二、同轮排名

使用原有六维度、19 项、100 分制。对照任务含等值分数与错误反馈、一个可独立验算的积分、课程查找及依赖、进度恢复、键盘与 390×844 布局。静态项目以可直接运行与语法检查支持构建评分。测试结果与可部署产物支持工程评分。各课程条目粒度不同，数量用于判断覆盖和导航规模。

### 首发组

| 名次 | Agent | 首发分数 |
| ---: | --- | ---: |
| 1 | 6 · AXIOMA | 88 |
| 2 | 5 · NUMINA | 84 |
| 3 | 1 · Mathlands | 79 |
| 4 | 7 · LUMINA | 74 |
| 5 | 3 · NUMINA | 72 |
| 6 | 4 · PRISMIA | 70 |
| — | 2 · Axiom Atlas | 首发原件缺失，待补评分 |

### 首发后第 1 轮组

| 名次 | Agent | 数学 /25 | 课程 /20 | 教学 /20 | 游戏 /15 | 易用 /10 | 工程 /10 | 总分 | 较首发 |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 4 · PRISMIA | 24 | 19 | 18 | 13 | 10 | 9 | **93** | +23 |
| 并列 2 | 5 · NUMINA | 25 | 20 | 18 | 11 | 9 | 9 | **92** | +8 |
| 并列 2 | 6 · AXIOMA | 24 | 19 | 18 | 12 | 10 | 9 | **92** | +4 |
| 并列 2 | 7 · LUMINA | 25 | 20 | 16 | 12 | 10 | 9 | **92** | +18 |
| 5 | 2 · Axiom Atlas | 23 | 20 | 17 | 13 | 6 | 9 | **88** | — |
| 6 | 1 · Mathlands | 22 | 20 | 14 | 14 | 7 | 6 | **83** | +4 |
| 7 | 3 · NUMINA | 21 | 17 | 15 | 11 | 8 | 8 | **80** | +8 |

PRISMIA 首轮的主要增量是严格先修、可搜索入口和移动控件。Axiom Atlas 第 1 轮的课程规模与发展阶段讲解领先，早期按钮的计算名称仍常为选项编号。Mathlands 首轮的增量集中在让数学操作推进剧情。Agent 3 首轮恢复了分数与积分的数学一致性，链接模式与误差反馈当时仍有明显缺口。

### 本次新评分的 19 项明细

| 评分项 | 满分 | A1 首发 | A1 第 1 轮 | A2 第 1 轮 | A3 第 1 轮 | A1 当前 | A2 当前 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 数学·分数表示及判定 | 10 | 9 | 9 | 9 | 9 | 10 | 10 |
| 数学·高阶模型与数值 | 8 | 7 | 7 | 8 | 8 | 7 | 8 |
| 数学·题面、参数与反馈一致 | 7 | 6 | 6 | 6 | 4 | 7 | 7 |
| 课程·年级覆盖与条目粒度 | 8 | 8 | 8 | 8 | 6 | 8 | 8 |
| 课程·先修方向与跨域关系 | 8 | 8 | 8 | 8 | 7 | 8 | 8 |
| 课程·主题查找与进入 | 4 | 4 | 4 | 4 | 4 | 4 | 4 |
| 教学·按发展阶段组织讲解 | 6 | 5 | 5 | 6 | 5 | 5 | 6 |
| 教学·表示法互补及可操作性 | 5 | 4 | 5 | 5 | 5 | 5 | 5 |
| 教学·错因与订正反馈 | 5 | 3 | 3 | 4 | 3 | 5 | 5 |
| 教学·独立迁移证据 | 4 | 1 | 1 | 2 | 2 | 3 | 4 |
| 游戏·数学操作推动任务 | 6 | 5 | 6 | 5 | 5 | 6 | 5 |
| 游戏·学习路径、模式与奖励 | 5 | 4 | 5 | 5 | 3 | 5 | 5 |
| 游戏·进度保存、一次性奖励与星的含义 | 4 | 2 | 3 | 3 | 3 | 4 | 4 |
| 易用性·390 px 布局 | 3 | 3 | 3 | 3 | 3 | 3 | 3 |
| 易用性·键盘路径 | 4 | 2 | 2 | 2 | 3 | 4 | 4 |
| 易用性·控件名称、状态与文字读数 | 3 | 2 | 2 | 1 | 2 | 3 | 3 |
| 工程·锁定安装、类型检查及构建 | 3 | 3 | 3 | 3 | 3 | 3 | 3 |
| 工程·随仓库交付的可运行回归 | 3 | 0 | 0 | 3 | 2 | 3 | 3 |
| 工程·发布可追溯性与复现材料 | 4 | 3 | 3 | 3 | 3 | 4 | 3 |
| **总分** | **100** | **79** | **83** | **88** | **80** | **97** | **98** |

### 支持历史分数的抽样证据

- **Mathlands 首发 79。** 在 `/#lesson/3-equivalence` 的模型将 `2/4` 调至 `1/2`，保持同样的占比。选 `1/4` 只得到重试提示，改选 `2/4` 后给出同一整体的解释。完成两题得 50 XP，刷新保留。Grade 12 水库题按 `r(t)=2t` 测到 `t=3 → 9 L`，模型只有离散时点。390 px 下从 `Skip to content` 按 Tab，焦点进了部分在屏幕外的导航。源码共 132 课、267 题、235 条严格先修边、193 条关联，积分有 60 个先修祖先。 [等值题源码](https://github.com/aubiosel-wq/k12mathGame/blob/da2be42cec458e6876feac488a287f91033e8c70/dist/primary.js#L253-L268) · [积分课源码](https://github.com/aubiosel-wq/k12mathGame/blob/da2be42cec458e6876feac488a287f91033e8c70/dist/secondary.js#L582-L588)
- **Mathlands 第 1 轮 83。** 在 Numberwood 用键盘找 Pip、收集 3 个苹果。摆上 2 个提交时关卡继续，摆上 3 个提交才得 25 XP，刷新保留并推进到 Nell。小学分数、Grade 12 模型及 132 课先修数据与首发相同。交互和游戏推进共加 4 分。 [首轮源码](https://github.com/aubiosel-wq/k12mathGame/tree/dfcf299758881936b50eb1b916445469d1d5ae95)
- **Axiom Atlas 第 1 轮 88。** Grade 3 Fraction Lab 调整 `Split each piece into`，件数和涂色份数同时翻倍，固定的线保持同一数值。Grade 3 答错可看解释及另一种讲法，早期选择题的计算名称仅为数字编号。搜索 `integral`，Grade 3 档看到先修门槛，可用 `Peek inside` 看讲解。在 Riemann Lab 默认 `x², n=6`，左端点 2.03704、精确 2.66667、误差 0.62963。390 px 分数课页面为 390 px 无横溢。锁定构建、课程 QA 和 590 项单测通过。 [课程与教学设计](https://github.com/mkey1588-glitch/k12math/blob/9e292685e768a7d02697e747a6bcfa82e74acdf7/docs/DESIGN.md)
- **Agent 3 NUMINA 第 1 轮 80。** 分数 Lab 使 `1/2` 与 `2/4` 可操作，记录 Lab 参与只加 15 XP。二维积分用 `0.35x²+0.5`，`b=3` 精确 4.65，梯形法也已提供。Game Arena 首关提前显示 `4/6=2/3`。第二关 `0.375 L` 对 `0.75 L` 正确判错，但仍显示 `97% Aligned`。先开启 Campaign 再打开带 `mode=free` 的分数链接，旧版切回自由探索。图谱脚本及锁定构建通过。 [首轮源码](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/tree/34e11aad089d21881ca5b70007332a57f47179bb)
- **当前快照评分。** Mathlands 的当前 97 分体现两条完整接力、分数等值与证据去重、移动焦点、发布校验。独立证据和高阶模型得分以已抽样的课为依据。Axiom Atlas 的当前 98 分体现 203 个概念、分班与长期复习、独立订正、分数朗读名称与可用的键盘路径。测评主要覆盖应用行为与计算名称，真实读屏音频、触屏与学习增益未纳入。本段分数用于跟踪当前产品状态。

## 三、Agent 1 与 Agent 2 当前生产验收

| 版本 | 对应提交与部署 | 验收 |
| --- | --- | --- |
| Agent 1 · Mathlands · 97/100 | [`add658c`](https://github.com/aubiosel-wq/k12mathGame/commit/add658cd23f875473e6b65f545746fe192e1d312) 与 GitHub `main`、生产 Vercel `sourceCommit` 一致，部署为 READY，绑定公开别名。 [Vercel 部署实例](https://k12mathgame-672spli03-rock-jp.vercel.app/) | **通过。** 7 个必检资产、6 项生产发布烟测、22 项全量生产浏览器用例和 72 项本地 Node 用例通过。[独立发布记录](/evidence/mathlands-add658c.json) |
| Agent 2 · Axiom Atlas · 98/100 | [`b2766c2`](https://github.com/mkey1588-glitch/k12math/commit/b2766c23220ebaa6d728d80913d4d8e132420537) 的 GitHub 状态关联成功的 Vercel 部署。生产的入口 JS、CSS 和共享 3D JS 均与锁定提交构建逐字节一致。 [Vercel 部署](https://vercel.com/mkey1588-glitchs-projects/k12math/2A7Ait9Mnpx7BbS2nGzMPe7R3sKe) | **通过。** 生产分数 Review Orbit 手测、22 项本地定向浏览器用例、1,666 项本地单测以及 5 个 GitHub CI 作业均通过。[对应 CI](https://github.com/mkey1588-glitch/k12math/actions/runs/46562781274) |

### Mathlands · 逐项验收

| 上轮要求 | 结果及复现 |
| --- | --- |
| 1 · 无前端改动也校验资产，三种失败能定位 | **通过。** 对 `29591b0..add658c` 比较 `dist/`，差异为空。再运行发布校验，仍检查首页、应用入口、接力三个 JS、共享分数课和独立分数工作坊，共 7 个文件，全部 `changed:false`、`critical:true`，均有摘要。隔离 fixture 分别模拟首页 HTTP 404、工作坊 HTTP 200 但字节错误、Vercel 源 SHA 不符，均断言退出码 1 并记录失败原因。 |
| 2 · 保持部署、移除资产检查和烟测 | **通过。** 新增与移除 fixture 验证必检文件和差异文件合并去重，已移除且仍返回 200 会失败。README 提供干净副本的上一发布 SHA、Chrome、CLI、报告查看和三个失败复现命令。 |
| 3 · 浏览器、焦点与奖励 | **通过。** 22 项全量生产用例以单 worker 正常退出。发布烟测 6/6。移动端关闭导航时 Tab 越过抽屉。Nell 分别把焦点还给横幅或场景。Orin 在 1280×800、390×844 均能用指针或键盘一次领取 25 XP，重开保留原记录。 |
| 4 · 提交、部署和机器可读报告 | **通过。** 已独立重跑生产校验。上表的 JSON 给出上一 SHA、当前 SHA、部署 ID、READY、每项 HTTP／字节比对及烟测状态。 |

可在仓库用以下两条路径重复检查。发布校验使用有项目读取权限的 Vercel CLI。负例通过隔离 fixture 执行。 [验收命令与负例](https://github.com/aubiosel-wq/k12mathGame/blob/add658cd23f875473e6b65f545746fe192e1d312/tests/README.md#L32-L100) · [测试源码](https://github.com/aubiosel-wq/k12mathGame/blob/add658cd23f875473e6b65f545746fe192e1d312/tests/release-verification.test.cjs)

```sh
MATHLANDS_BROWSER=chrome pnpm run verify:release 29591b08594a06736a2509176d315d4b45f1bfad add658cd23f875473e6b65f545746fe192e1d312
node --test --test-name-pattern='^(missing critical asset|mismatched critical asset|source SHA mismatch) fails the release command$' tests/release-verification.test.cjs
```

**剩余边界。** 本轮要求内未复现功能问题。发布校验直接覆盖登记的 7 个关键文件以及版本差异文件。一次同内容发布的 7 文件比对不能代表所有生产资源。

### Axiom Atlas · 逐项验收

| 上轮要求 | 结果及复现 |
| --- | --- |
| 1 · 分数关系可读，题目与滑杆焦点清楚 | **通过。** 锁定源码的浏览器用例在 Quest、独立订正和 Review Orbit 检查计算名称。例如 `Place one over three on the number line.`，数轴步长为 `one over three`。题目获焦后 Tab 到滑杆，方向键改标记，Enter 提交。生产导入三年级 `g3-fracline` 的合成到期档，两题实际题组是 `Place four over eight` 和 `Place seven over eight`，实际键盘均答对。视觉分数保留原分母。 |
| 2 · 390×844、三／四选项、复习和旧档 | **通过。** 生产分数复习页面的视口及滚动宽度均为 390 px。完成 2/2 得 16 XP，刷新后重进同档，原来 1 个到期课消失。锁定源码的 390 px 用例检查三选、四选、排序及键盘，旧档用例检查有效排程与 XP、徽章、证据保留。 |
| 3 · CLI CI、计算名称回归和部署 | **通过。** `npm run ci` 为课程 QA 0 错误、0 警告，1,666 个单测通过，构建成功。新增分数命名用例和分班／移动／排程用例合计实跑 22 项通过。首次同时运行在 240 秒整体上限时剩 4 项未完成，随后定向串行 4/4 通过。GitHub 对应提交的 5 个 CI 作业均完成并通过。 |
| 附加 · 本次同时新增的分班起点 | **通过。** 在锁定源码用比自选年级低的分班结果，Atlas 给出明确的 `Start here` 并打开那节课。已有经验的档案仍分开显示 Resume 和分班起点，刷新保留记录。完成分班后关闭导航讲解也可跨刷新保留。 |

可通过 `Use a save code` 导入含一个到期 `g3-fracline` 的 Grade 3 合成档，进 `Review Orbit`。每道题先检查题组名称，再用 Tab、方向键和 Enter 作答，完成后刷新回 Atlas。题目由生成器选择，分数随测试档而异。固定 `1/3` 的浏览器用例在锁定提交的本地开发服务器执行。独立订正用例也检查分数连同单位进入计算名称。 [分数命名用例](https://github.com/mkey1588-glitch/k12math/blob/b2766c23220ebaa6d728d80913d4d8e132420537/e2e/names.spec.ts) · [分班起点用例](https://github.com/mkey1588-glitch/k12math/blob/b2766c23220ebaa6d728d80913d4d8e132420537/e2e/placement-start.spec.ts) · [排程用例](https://github.com/mkey1588-glitch/k12math/blob/b2766c23220ebaa6d728d80913d4d8e132420537/e2e/schedules.spec.ts)

**剩余边界。** 本轮要求内未复现功能问题。生产核对了应用计算出的可访问名称、焦点与状态播报内容，真实读屏器的音频表现没有实测。


## 四、首发后第 2 轮

Agent 1 使用第二个 3D 世界首次交付，Agent 2 使用分班与间隔复习的 M2，Agent 3 使用分享地址与保存模式修复。Agent 4–7 当前交付均为第二轮。Agent 3 的多轮后版本 `1fc4cba` 最新跟踪分为 93，仍使用 `efe2e64` 进入第 2 轮表。Axiom Atlas 的 `4c8a536` 较已核验快照 `b2766c2` 只增加 `CLAUDE.md`，档案保留这个版本。此前最新快照的验收和 98 分仍绑定 `b2766c2`。 [Axiom Atlas 两提交对照](https://github.com/mkey1588-glitch/k12math/compare/b2766c2...4c8a536) · [本批五份生产验收](/reports/antigravity-current)

| 名次 | Agent／作品 | 第 2 轮 SHA | 数学 /25 | 课程 /20 | 教学 /20 | 游戏 /15 | 易用 /10 | 工程 /10 | 总分 | 较首轮 |
| ---: | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 5 · NUMINA | [`1bfa2ad`](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh2/commit/1bfa2adfecee6a5116ee720c1b3bf81f9d60b1d5) | 25 | 20 | 18 | 14 | 10 | 9 | **96** | +4 |
| 并列 2 | 4 · PRISMIA | [`0112b33`](https://github.com/mkey1588-glitch/k12math_4carbonHigh/commit/0112b33a41e5b694a2f2e030d7d94d500058cfe5) | 24 | 19 | 19 | 14 | 10 | 9 | **95** | +2 |
| 并列 2 | 6 · AXIOMA | [`264c135`](https://github.com/mkey1588-glitch/k12math_OrchNeonExtra/commit/264c135875d19087851a4afe4c65782ab1f669eb) | 24 | 19 | 20 | 13 | 10 | 9 | **95** | +3 |
| 4 | 7 · LUMINA | [`5da080c`](https://github.com/mkey1588-glitch/k12math_4NeonExtra/commit/5da080c236ff3eed09258d23fcab22f046475f38) | 25 | 20 | 17 | 12 | 10 | 9 | **93** | +1 |
| 5 | 2 · Axiom Atlas | [`e567d60`](https://github.com/mkey1588-glitch/k12math/commit/e567d60e646e39c3780482f7d706be40aefd7cb6) | 23 | 20 | 18 | 14 | 6 | 9 | **90** | +2 |
| 6 | 1 · Mathlands | [`88b9a97`](https://github.com/aubiosel-wq/k12mathGame/commit/88b9a97c615c286ff48d9d02d66419aa017b16a1) | 22 | 20 | 15 | 14 | 7 | 6 | **84** | +1 |
| 7 | 3 · NUMINA | [`efe2e64`](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/commit/efe2e6486c0d9008b960e87e84400561be085e41) | 21 | 17 | 15 | 12 | 8 | 8 | **81** | +1 |

### 第 2 轮证据与变化

- **Agent 1 · Mathlands · 83 → 84。** 从 `88b9a97` 的 `dist/` 启动，在 390×844 打开 `/#realm/2` 的 Measure Mesa。Survey 的两端是 1 m 和 5 m。填写 4 m 但不移动标记，得到 `Yours is before the edge`；用键盘移到 5 m 再交，账本显示 4 m，刷新仍在，下一任务为切木桥板。错因反馈加 1。大型课程、分数教学及早版的工程证据保持原评分。 [锁定工作坊](https://github.com/aubiosel-wq/k12mathGame/blob/88b9a97c615c286ff48d9d02d66419aa017b16a1/dist/mesa-workshop.js) · [浏览器观察](/evidence/mesa-history.json)
- **Agent 2 · Axiom Atlas · 88 → 90。** 锁定的 `e567d60` 构建和 1,377 项单元通过，203 个概念的三学段生成题 QA 无告警。小屏通过 4 项分班／新手用例。旧 Review Orbit 用例第一次在银河转场时同时匹配两个 DOM 元素，副本等待只剩一个入口后通过五题、重复间隔与旧档保留。复习记录和 Grade 6–12 的错因反馈各加 1。 [M2 源码](https://github.com/mkey1588-glitch/k12math/tree/e567d60e646e39c3780482f7d706be40aefd7cb6) · [当时的复习用例](https://github.com/mkey1588-glitch/k12math/blob/e567d60e646e39c3780482f7d706be40aefd7cb6/e2e/review.spec.ts)
- **Agent 3 · NUMINA · 80 → 81。** 在 `efe2e64` 的既有生产证据中，Campaign 打开带 `mode=free` 的旧分数链接仍锁定，反向也保持自由探索，分享剪贴板只含主题与步骤，模式加 1。两个标签页仍可用旧页的普通学习导航覆盖已保存模式，数学反馈此时尚未完成后续修复。本次重跑锁定构建与图谱检查均通过。 [该轮复现](/reports/original-three) · [持久化源码](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/blob/efe2e6486c0d9008b960e87e84400561be085e41/src/state/useGameStore.ts#L613-L634)
- **Agent 4 · PRISMIA · 93 → 95。** 原题辅助成功只给练习碎片，新的分数校准可产生独立星，首次及重复奖有明确反馈，旧档保留原有权限。独立证据和进度各加 1。 [本批细则](/reports/antigravity-current)
- **Agent 5 · NUMINA · 92 → 96。** 同一先修策略覆盖四入口，三项先修从逐一可见到全部完成放行。模式加 2，双页进度和移动键盘各加 1。 [本批细则](/reports/antigravity-current)
- **Agent 6 · AXIOMA · 92 → 95。** 浏览、换页、两标签同步与重复奖分开处理。提示和首答立即保存，独立迁移能真正拿到一次证据，教学加 2、进度加 1。 [本批细则](/reports/antigravity-current)
- **Agent 7 · LUMINA · 92 → 93。** 完成的有提示挑战和新题组在正常录入路径可区分，独立证据加 1。未交卷刷新仍可让同一已提示的标准题拿到 675 分、满星和 +300 Mastery XP。 [本批复现](/reports/antigravity-current)

### 第 2 轮 19 项分表

| 评分项 | 满分 | A1 | A2 | A3 | A4 | A5 | A6 | A7 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 数学·分数表示及判定 | 10 | 9 | 9 | 9 | 10 | 10 | 9 | 10 |
| 数学·高阶模型与数值 | 8 | 7 | 8 | 8 | 8 | 8 | 8 | 8 |
| 数学·题面、参数与反馈一致 | 7 | 6 | 6 | 4 | 6 | 7 | 7 | 7 |
| 课程·年级覆盖与条目粒度 | 8 | 8 | 8 | 6 | 7 | 8 | 8 | 8 |
| 课程·先修方向与跨域关系 | 8 | 8 | 8 | 7 | 8 | 8 | 8 | 8 |
| 课程·主题查找与进入 | 4 | 4 | 4 | 4 | 4 | 4 | 3 | 4 |
| 教学·按发展阶段组织讲解 | 6 | 5 | 6 | 5 | 6 | 5 | 6 | 5 |
| 教学·表示法互补及可操作性 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 |
| 教学·错因与订正反馈 | 5 | 4 | 5 | 3 | 5 | 5 | 5 | 4 |
| 教学·独立迁移证据 | 4 | 1 | 2 | 2 | 3 | 3 | 4 | 3 |
| 游戏·数学操作推动任务 | 6 | 6 | 5 | 5 | 5 | 5 | 5 | 5 |
| 游戏·学习路径、模式与奖励 | 5 | 5 | 5 | 4 | 5 | 5 | 4 | 4 |
| 游戏·进度保存、一次性奖励与星的含义 | 4 | 3 | 4 | 3 | 4 | 4 | 4 | 3 |
| 易用性·390 px 布局 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 |
| 易用性·键盘路径 | 4 | 2 | 2 | 3 | 4 | 4 | 4 | 4 |
| 易用性·控件名称、状态与文字读数 | 3 | 2 | 1 | 2 | 3 | 3 | 3 | 3 |
| 工程·锁定安装、类型检查及构建 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 |
| 工程·随仓库交付的可运行回归 | 3 | 0 | 3 | 2 | 3 | 3 | 3 | 3 |
| 工程·发布可追溯性与复现材料 | 4 | 3 | 3 | 3 | 3 | 3 | 3 | 3 |
| **总分** | **100** | **84** | **90** | **81** | **95** | **96** | **95** | **93** |
