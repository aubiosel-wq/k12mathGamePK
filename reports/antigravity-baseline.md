# Antigravity 五版 K–12 数学游戏首发横评

2026 年 12 月 1 日，日本时间。以同一组任务和同一权重复核五个仓库的首个可运行提交。**AXIOMA 88，NUMINA · Agent 5 84，LUMINA 74，NUMINA · Agent 3 72，PRISMIA 70。** AXIOMA 在抽查范围内的数学一致性、课程广度和错误反馈领先。Agent 5 最接近它，优势在课程查找和实验结构。相差 2 分的三版各有强项，排名对用途和权重敏感。

## 1. 线上地址、仓库与纳入评分的版本

| Agent | 产品 | Vercel 线上 | GitHub 仓库与首发提交 | 评分时运行的版本 |
| --- | --- | --- | --- | --- |
| 3 | NUMINA | [公开入口](https://k12math-orchcarbonhigh.vercel.app/) | [仓库](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh) · [`9cfa459`](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/commit/9cfa45912c0e8264f73d914081774a4b2f83c7e5) | 从锁定提交重建，在独立本地源实测。GitHub 首发提交附有 [Vercel 成功记录](https://vercel.com/mkey1588-glitchs-projects/k12math-orchcarbonhigh/2PiAXRsYdUfZxYhZKnusNVvRrRwx)。公开入口现为新版。 |
| 4 | PRISMIA | [公开入口](https://k12math-4carbonhigh.vercel.app/) | [仓库](https://github.com/mkey1588-glitch/k12math_4carbonHigh) · [`cd12b99`](https://github.com/mkey1588-glitch/k12math_4carbonHigh/commit/cd12b99d53af030f906dfbe191993f7b1e2de879) | 生产入口列出的 5 个 JS/CSS 文件与首发构建逐字节一致。[Vercel 部署](https://vercel.com/mkey1588-glitchs-projects/k12math-4carbonhigh/HrEK3tSx3e1vebTzb8sNtBzaaa4H) |
| 5 | NUMINA | [公开入口](https://k12math-orchcarbonhigh2.vercel.app/) | [仓库](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh2) · [`6586e0d`](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh2/commit/6586e0d5356d6feea1a09eb39d836fac16888096) | 生产入口列出的 2 个 JS/CSS 文件与首发构建逐字节一致。[Vercel 部署](https://vercel.com/mkey1588-glitchs-projects/k12math-orchcarbonhigh2/2EsPb8cMuWMSDBoqK4dnXV8XrLhQ) |
| 6 | AXIOMA | [公开入口](https://k12math-orchneonextra.vercel.app/) | [仓库](https://github.com/mkey1588-glitch/k12math_OrchNeonExtra) · [`e8a575a`](https://github.com/mkey1588-glitch/k12math_OrchNeonExtra/commit/e8a575a0303be58c82b0d248993b3ede3b4d00f8) | 生产入口列出的 2 个 JS/CSS 文件与首发构建逐字节一致。[Vercel 部署](https://vercel.com/mkey1588-glitchs-projects/k12math-orchneonextra/4KJaV7TFTurR38ooZDZvPZhRzQYS) |
| 7 | LUMINA | [公开入口](https://k12math-4neonextra.vercel.app/) | [仓库](https://github.com/mkey1588-glitch/k12math_4NeonExtra) · [`47c3160`](https://github.com/mkey1588-glitch/k12math_4NeonExtra/commit/47c3160f0695675f19a2e891b667171e516626bd) | 生产入口列出的 4 个 JS/CSS 文件与首发构建逐字节一致。[Vercel 部署](https://vercel.com/mkey1588-glitchs-projects/k12math-4neonextra/9ZzjQxz9nQB8VkQt2NXmvp5u3a4t) |

五个首发提交都是各自仓库在 GitHub 可见的根提交。用锁文件和 Node 24.22.3 独立重建，浏览器实测统一采用 Chromium。Agent 3 首发可按以下方式重跑。Agent 4–7 的线上应用也可用表中 SHA 重建。

```sh
git clone https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh.git numina-v1-audit
cd numina-v1-audit
git checkout --detach 9cfa45912c0e8264f73d914081774a4b2f83c7e5
npm ci
npm run build
npm run preview -- --host 127.0.0.1
```

## 2. 评分明细

满分 100。数学正确性权重最高，因为错误会直接进入教学反馈。任务包括同一整体下的 `1/2` 与 `2/4`、一次错误预置或错误答案、同一课内的正确操作、按应用实际函数独立计算一个定积分、首页 390×844、原生滑杆键盘操作，以及依据公开源码统计课程依赖。满分要求抽查路径可完整操作且结果与题面、公式和进度记录一致。部分分反映功能存在及实测缺口。缺失的运行证据按对应小项减少得分。

| 评分项 | 满分 | 3 · NUMINA | 4 · PRISMIA | 5 · NUMINA | 6 · AXIOMA | 7 · LUMINA |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 数学 · 分数表示及判定 | 10 | 8 | 9 | 9 | 9 | 8 |
| 数学 · 高阶模型与数值 | 8 | 4 | 6 | 6 | 8 | 6 |
| 数学 · 题面、参数与反馈一致 | 7 | 4 | 5 | 5 | 6 | 5 |
| **数学小计** | **25** | **16** | **20** | **20** | **23** | **19** |
| 课程 · 年级覆盖与条目粒度 | 8 | 6 | 7 | 8 | 8 | 8 |
| 课程 · 先修方向与跨域关系 | 8 | 7 | 4 | 8 | 8 | 8 |
| 课程 · 主题查找与进入 | 4 | 4 | 2 | 4 | 3 | 4 |
| **课程小计** | **20** | **17** | **13** | **20** | **19** | **20** |
| 教学 · 按发展阶段组织讲解 | 6 | 5 | 6 | 5 | 6 | 5 |
| 教学 · 表示法互补及可操作性 | 5 | 5 | 4 | 5 | 5 | 4 |
| 教学 · 错因与订正反馈 | 5 | 3 | 4 | 4 | 5 | 3 |
| 教学 · 独立迁移证据 | 4 | 1 | 2 | 2 | 2 | 1 |
| **教学小计** | **20** | **14** | **16** | **16** | **18** | **13** |
| 游戏 · 数学操作推动任务 | 6 | 5 | 5 | 5 | 5 | 5 |
| 游戏 · 学习路径、模式与奖励 | 5 | 4 | 5 | 5 | 4 | 4 |
| 游戏 · 进度保存、一次性奖励与星的含义 | 4 | 1 | 1 | 2 | 2 | 1 |
| **游戏小计** | **15** | **10** | **11** | **12** | **11** | **10** |
| 易用性 · 390 px 布局 | 3 | 3 | 1 | 3 | 3 | 3 |
| 易用性 · 键盘路径 | 4 | 3 | 2 | 3 | 3 | 2 |
| 易用性 · 控件名称、状态与文字读数 | 3 | 2 | 1 | 2 | 3 | 1 |
| **易用性小计** | **10** | **8** | **4** | **8** | **9** | **6** |
| 工程 · 锁定安装、类型检查及构建 | 3 | 3 | 3 | 3 | 3 | 3 |
| 工程 · 随仓库交付的可运行回归 | 3 | 1 | 0 | 2 | 2 | 0 |
| 工程 · 发布可追溯性与复现材料 | 4 | 3 | 3 | 3 | 3 | 3 |
| **工程小计** | **10** | **7** | **6** | **8** | **8** | **6** |
| **总分／排名** | **100** | **72／4** | **70／5** | **84／2** | **88／1** | **74／3** |

### 课程图谱与工程实测

一条先修关系指源码中标为先修的有向边。一条跨域关系指独立存储或标成其它类型的链接，正反两条若分别书写则分别计数。积分祖先只沿先修边计算。五份数据在这套统计中均无重复主题 ID、悬空引用或先修环。课程条目有综合主题与单课之分，数量反映粒度及导航规模。资产体积是首屏 HTML 引用的 JS/CSS 未压缩合计，精确到约 0.01 MB，范围含预加载 JS，未含字体。

| Agent | 课程条目 | 先修边 | 其它链接 | 积分严格祖先 | 自带验证 | 入口 JS/CSS |
| --- | ---: | ---: | ---: | ---: | --- | ---: |
| 3 | 24 | 42 | 10 | 17 | 自带图谱脚本含作者电脑绝对路径，无 npm 测试入口。用独立数据检查复核。 | 1.26 MB |
| 4 | 24 | 15 | 31 | 0 | 构建通过，仓库仅有开发、预览和构建脚本。 | 1.42 MB |
| 5 | 29 | 64 | 44 | 24 | 课程检查通过，覆盖 13/13 年级及指定路径。 | 1.51 MB |
| 6 | 42 | 87 | 71 | 34 | Vitest 4/4 通过，覆盖课程及图谱。 | 1.59 MB |
| 7 | 39 | 67 | 69 | 31 | 构建和类型检查有命令，无独立行为测试入口。 | 1.54 MB |

结论适用于上述内容样本与首发架构。测试采用桌面 Chromium 和 390×844 仿真视口。键盘与 DOM 可访问名称有抽查，实际触屏、WebGL 兼容性、读屏音频、课堂学习增益与完整课标逐条覆盖仍待验证。几款应用没有为同一函数提供参数化入口，积分按各自实验的实际函数独立验算。工程项将 GitHub 版本记录、锁文件与执行结果作为首发证据。

## 3. 五版实测结果与复现步骤

### Agent 3 · NUMINA V1 · 72/100

- **小学数学通过主体任务。** 在本地首发构建进入 `K–12 Atlas → Fractions, Equivalence & Decimals → Launch Arena → 2. 2D Animation Lab`，把 A 调到 `1/2`、B 调到 `2/4`，两条分数条对齐，和为 `4/4`。初始 `1/3 + 1/4` 显示 `7/12`。两个分母滑杆均为 2–8，同屏第三项却要求比较 `4/10` 与 `35/100`，只能手工勾选。进入 Game Arena 第一关，默认两勺不通过，按两次右方向键改成四勺后通过。首发在提交前已经显示 `4/6 = 2/3`，降低了这道题的独立作答价值。 [分数模型源码](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/blob/9cfa45912c0e8264f73d914081774a4b2f83c7e5/src/components/arena/labs/ElementaryLabs.tsx)
- **积分数值表与讲义不同。** 从 Atlas 打开 `Definite Integrals, Riemann Sums & Fundamental Theorem → 2. 2D Animation Lab`。在 `b=3, n=6` 默认中点法，实测 4.628 与精确值 4.650，吻合 (f(x)=0.35x²+0.5)。实验提示写 `F(b) = b³/3`，该公式代入 3 得 9。按 Home 后 `b` 停在 1。介绍含梯形法，按钮只有左、中、右。 [积分模型源码](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/blob/9cfa45912c0e8264f73d914081774a4b2f83c7e5/src/components/arena/labs/HighSchoolLabs.tsx)
- **课程、奖励与操作。** 四维入口和课程图比同规模的 PRISMIA 更容易定位到抽样主题。源码将三个参与维度签到计为一颗星，直接影响掌握含义。390 px 首页导航能容纳三项入口，样本积分滑杆有名称，分数模型两组滑杆只有重复的 `Num`、`Den`。首发图谱校验脚本不能用原样在其它机器运行。 [参与和奖励](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/blob/9cfa45912c0e8264f73d914081774a4b2f83c7e5/src/state/useGameStore.ts) · [首发验证脚本](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/blob/9cfa45912c0e8264f73d914081774a4b2f83c7e5/scripts/verifyGraph.mjs)

### Agent 4 · PRISMIA V1 · 70/100

- **等值校准有用。** 打开 Grade 3 `Unit Fractions & Equivalence → Challenge Arena → Equivalent Elixir Calibration`。提交默认 `4/12`，反馈明确指出偏低；用右方向键加四格到 `8/12` 后通过。解释把每份三分之一再切四份，得到八个十二分之一。场景和错因具体，Bridge Quests 还会把面积拆分、二次式、积分用于同一题。 [生产入口](https://k12math-4carbonhigh.vercel.app/)
- **积分显示值正确，范围说明失败。** 从 `Bridge Quests → The Golden Thread of Area → Integrals, FTC & Solids of Revolution → Dynamic 2D Animation`，暂停后给 Timeline Scrubber 按 End。画布显示 `N=40 · Sum≈7.9988 · Exact=8.0000`，与 `∫₀² 3x² dx` 一致。旁文宣称可增加到 60，Model Parameter Dial 到 9 也无法达到 60。画布数字缺文字替代。 [动画源码](https://github.com/mkey1588-glitch/k12math_4carbonHigh/blob/cd12b99d53af030f906dfbe191993f7b1e2de879/src/components/Interactive2DAnimationStudio.tsx)
- **首要差距在课程入口和门禁证据。** 3D 首页设 Grades 9–12 和 Calculus 时，这次视角只暴露 G11 Unit Circle 的可操作入口。可从 Bridge Quests 进入 Grade 12 积分。源码把进入任一实验标签当参与并计星，积分的三个入边均为其它类型，Campaign 因此采用任一入边完成即可进入的回退条件。390 px 首页导航文字隐藏，两个音频按钮右边界约 407、443 px，页面宽度 390 px。 [图谱与门禁源码](https://github.com/mkey1588-glitch/k12math_4carbonHigh/blob/cd12b99d53af030f906dfbe191993f7b1e2de879/src/data/dependencyGraph.ts) · [实验记星入口](https://github.com/mkey1588-glitch/k12math_4carbonHigh/blob/cd12b99d53af030f906dfbe191993f7b1e2de879/src/components/ConceptChamber.tsx)

### Agent 5 · NUMINA V1 · 84/100

- **分数是首发亮点。** `Unit Fractions & Equivalence → 2D Animation Lab → Equivalence Slicer` 直接显示 `Original Fraction: 1/2` 与 `Equivalent Cut (×2): 2/4`，并说明着色宽度相同。Quest 第一题把 `1/6` 选成较大的同瓶份额会被拒，提示让学习者比较同一瓶分给三人与六人。改选 `1/3` 后连击增至 1。本次看到的是同题带提示订正，独立迁移证据仍有限。 [生产入口](https://k12math-orchcarbonhigh2.vercel.app/)
- **积分文案、控件和可读输出需一致。** 用 `2D Dependency Map → Filter concepts... → riemann → Launch Multi-Dimensional Chamber → 2D Animation Lab`。在 `b=3.8, N=8`，画布显示中点 8.2767、精确 8.3017、误差 0.0250，与源码 (f(x)=0.35x²+0.5) 一致。界面宣称 4–120 和四种方法，源码滑杆 2–100，线上只有 Left、Midpoint、Right。Home 实测 `b` 到 1。数值绘于 canvas，DOM 中无等价文字。 [积分模型源码](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh2/blob/6586e0d5356d6feea1a09eb39d836fac16888096/src/components/concept/labs2d/AdvancedLabs2D.tsx)
- **导航和数据验证为优势。** 29 个概念覆盖 13 个年级，2D 图可搜索、选择并读取先修理由。图谱脚本实测通过，能显示从 K Counting 到 G12 Integral 的五节点路径。390 px 首页整体适配，部分图标缺名称，分数 Lab 的分母滑杆在样本中也无可访问名称。课程有参与与闯关两套记录，剩余测试重点是独立作答、重试奖励和跨页恢复。 [课程验证](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh2/blob/6586e0d5356d6feea1a09eb39d836fac16888096/scripts/verifyCurriculum.ts) · [进度源码](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh2/blob/6586e0d5356d6feea1a09eb39d836fac16888096/src/state/GameContext.tsx)

### Agent 6 · AXIOMA V1 · 88/100

- **分数与纠错体验在样本中最稳。** `Sunstone Forge → Fractions Intro → Enter Concept Studio → Interactive Lab`。用键盘把 `3/4` 变成 `2/4`，再把两滑杆调成 `1/2`。分数条、披萨和数轴由同一组变量驱动，滑杆分别有“已涂份数”和“每整体等份数”的名称。Trial Arena 两块相同布朗尼题可先选 `1/6` 触发该选项的纠错，再选 `1/3` 达到一连击。 [分数实验](https://github.com/mkey1588-glitch/k12math_OrchNeonExtra/blob/e8a575a0303be58c82b0d248993b3ede3b4d00f8/src/components/labs/FractionVisualLab.tsx) · [试炼逻辑](https://github.com/mkey1588-glitch/k12math_OrchNeonExtra/blob/e8a575a0303be58c82b0d248993b3ede3b4d00f8/src/components/studio/TrialArena.tsx)
- **高阶数值通过。** `2D Dependency Map → Find concept → integral → Integrals & 3D Solids of Revolution → Interactive Lab`。在 `x², [0,2], n=8`，左、中、右分别显示 2.188、2.656、3.188，精确 2.667。换 `x³−3x`、保留右端点，显示 −1.688，精确 −2.000，正确保留有符号积分。进入 3D 后 Sweep 可用 End 到 360°，读数仍以二维积分为主，样本未见相应的扫掠体积文字。 [积分实验](https://github.com/mkey1588-glitch/k12math_OrchNeonExtra/blob/e8a575a0303be58c82b0d248993b3ede3b4d00f8/src/components/labs/CalculusLab3D.tsx)
- **弱项是独立性证据与回归广度。** 在同一 Trial Arena 新开一次试炼，先请求第一题提示，再依次提交 `1/3 of Brownie A`、油表 0.75、整条巧克力 6 个六分之一。线上结算为 `Trial Mastered`、0 次失误、三颗星。源码按错题次数定星，同样成绩重玩还能继续获得试炼 XP。移动首页顶栏在 390 px 内，42 个概念与 34 个积分祖先的导航表现良好。 [试炼结算](https://github.com/mkey1588-glitch/k12math_OrchNeonExtra/blob/e8a575a0303be58c82b0d248993b3ede3b4d00f8/src/components/studio/TrialArena.tsx) · [进度源码](https://github.com/mkey1588-glitch/k12math_OrchNeonExtra/blob/e8a575a0303be58c82b0d248993b3ede3b4d00f8/src/state/gameStore.tsx) · [4 项单测](https://github.com/mkey1588-glitch/k12math_OrchNeonExtra/blob/e8a575a0303be58c82b0d248993b3ede3b4d00f8/src/tests/curriculum.test.ts)

### Agent 7 · LUMINA V1 · 74/100

- **动手题通过。** `K–12 Curriculum → Equivalent Fractions, Comparing & Operations → Game Challenge`。题目要求用六分之一表示 `2/3`。提交默认 `1/6` 后停留原题，从 1 按三次右方向键调到 4，正确反馈为 `2/3 = 4/6`，分数 150。两个滑杆在浏览器中均没有可访问名称。 [游戏源码](https://github.com/mkey1588-glitch/k12math_4NeonExtra/blob/47c3160f0695675f19a2e891b667171e516626bd/src/components/GameChallengeArena.tsx)
- **掌握记录存在零分授星。** `Riemann Integrals, Volumes & Fundamental Theorem → Game Challenge → Skip to Missions`，依次选错 `10 meters`、`12`、`0`，每题后点下一步。界面显示 Score 0。点 `Claim Mastery Stars` 后该课变成 1/3，XP 增加 85，刷新后总星仍比原来多 1。同一星数用于掌握面板和 Campaign 门禁。首发默认存档另预置了 K Counting 的一星与 120 XP，建议把演示成绩和真实学习记录分开。 [结算源码](https://github.com/mkey1588-glitch/k12math_4NeonExtra/blob/47c3160f0695675f19a2e891b667171e516626bd/src/components/GameChallengeArena.tsx) · [默认档与奖励](https://github.com/mkey1588-glitch/k12math_4NeonExtra/blob/47c3160f0695675f19a2e891b667171e516626bd/src/store/useGameProgress.ts)
- **积分精确值通过，实验控制有两处缺口。** 同一积分课的 `2D Motion Studio` 暂停后，对 Timeline 按 End，显示 `n=40, Midpoint=4.9495, Exact=4.9500`。精确值符合 `∫₀³ (0.35x² + 0.6) dx`。标题却为 `n = 4 → 64`，接着对 Primary Parameter 按 Home，引出的 n 与结果均不变。390 px 布局容纳了导航图标，四个图标失去桌面按钮的可访问名称。目录和依赖关系是首发优势。 [积分动画源码](https://github.com/mkey1588-glitch/k12math_4NeonExtra/blob/47c3160f0695675f19a2e891b667171e516626bd/src/components/MotionStudio2D.tsx)

## 4. 下一轮迭代提示词

每个代码块可独立复制。Agent 3 的下一轮从已修复的当前提交继续，另外四份从各自首发提交继续。

### Agent 3 · NUMINA · Production-capable regression tests and learning transfer

```text
You are maintaining NUMINA, Agent 3's K–12 Mathematics Odyssey.

Production URL
https://k12math-orchcarbonhigh.vercel.app/

Repository
https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh

Continue from 39897ec267a382f0d7aa2d9a1a6b8243477b59f9 or a verified descendant. The historical first release was 9cfa45912c0e8264f73d914081774a4b2f83c7e5. Keep its evaluation reproducible from that commit.

P0. Make the shipped browser regressions runnable against the production alias.
Reproduce the defect by overriding the Playwright base URL to production and running the Campaign share-link spec. At tests/numina.spec.ts around line 251, a valid canonical public URL fails an assertion that expects http://127.0.0.1:4174/.
Add a documented base URL override. Start Vite when running the local suite. Use an explicitly supplied URL for production runs. Assert the exact expected canonical URL against the configured origin. Verify the clipboard link's origin and exact topic and step parameters. Preserve the legacy mode-parameter checks and all existing assertions.

P1. Test simultaneous durable writes and a cold reload.
Open two same-origin tabs in a clean profile. Have both tabs claim different first-time lab rewards as close together as the browser permits. Close both tabs after the write and open a third tab. Confirm that both lab records and 30 XP survive. Repeat for the same lab and require exactly 15 XP. Run an intentional reset while another tab is stale and verify that old records remain cleared after both tabs close and a clean reload. Cover delivery through the storage event when BroadcastChannel is unavailable. If any case loses data, make durable reconciliation survive tab shutdown and retries, then rerun the existing Campaign and quest unlock assertions.

P1. Add one unaided fraction transfer in the existing learning flow.
Use a learner who first tries an incorrect unit-fraction comparison and receives guidance. After the learner corrects that item, present a fresh problem with different denominators and a different context. Keep the answer and any answer-bearing readout out of the initial UI and accessibility tree. Clearly separate interacting with the lab, correcting the original question, and demonstrating understanding on the fresh item. Preserve existing progress and reward semantics. A correctly answered, unhinted first attempt on the fresh item earns transfer evidence once. A wrong or hinted transfer attempt records practice and gives the learner another item to demonstrate the skill.

Acceptance criteria
1. npm test, npm run build, and the documented browser commands exit successfully for local and production runs. The regular production command passes without audit edits to test files.
2. Two distinct lab rewards persist as 30 XP after both tabs close. Repeated and simultaneous copies of one reward persist as 15 XP. Reset prevents stale records from returning.
3. Campaign lock remains the saved choice. The share URL works with topic and step only. A legacy mode parameter never changes the saved preference. Arrow Left, Arrow Right, Home and End correctly activate and focus the dimension tabs, with unique tab-to-panel relationships.
4. Preserve the previous math checks for 50.0% and 38.8% relative error, the 280° and 360° sweep values, the exact 4.65 integral at b=3, and the unspoiled first fraction mission. Add browser checks for assisted practice, unaided transfer, and reload.
5. Check the updated fraction path entirely by keyboard at 390×844. Provide the commit SHA, Vercel deployment, production URL, command output summaries, and exact manual steps.

Keep the existing curriculum and routing stable. Implement and verify the smallest release that satisfies these checks.
```

### Agent 4 · PRISMIA · Campaign gates, capstone discovery and mobile access

```text
You are maintaining PRISMIA, Agent 4's Living K–12 Mathematical Atlas.

Production URL
https://k12math-4carbonhigh.vercel.app/

Repository
https://github.com/mkey1588-glitch/k12math_4carbonHigh

Start from cd12b99d53af030f906dfbe191993f7b1e2de879 or a verified descendant.

P0. Make Campaign access depend on assessed prerequisite work.
Open any untouched topic in Open Odyssey and click its Dynamic 2D Animation tab. The first release records the visit and grants a mastery star without an answer. The integral capstone has three incoming links with descriptive bridge types and zero strict prerequisites. Its Campaign gate falls back to accepting any one of those links.
Keep exploration rewards and assessed results as distinct records. Set and document the actual curriculum prerequisites for the Grade 12 integral capstone. Use the same strict prerequisite predicate from the 3D Atlas, Dependency Matrix, Bridge Quests and direct topic entry points. Display the unmet requirements and offer a route to each prerequisite. Preserve prior participation and genuine solved challenges when upgrading existing saves. Use retained assessment evidence for any migrated mastery state.

P1. Give all topics a searchable keyboard-accessible entry path.
On the production home view, filter to Grades 9–12 and Calculus. The 3D camera can expose only Grade 11 Unit Circle as an actionable label, while Grade 12 integrals can be reached through Bridge Quests. Add a deterministic topic list or equivalent text navigation alongside the atlas. Searching for integrals and filtering to Grade 12 Calculus should list the integral topic regardless of camera angle or WebGL availability.
At 390×844, fix the clipped audio controls and supply accessible names for the icon navigation. Make the concept chamber keyboard operable with a named close control, Escape support and focus returned to the originating button.

P1. Bring the calculus animation and its copy into agreement.
From Bridge Quests, choose The Golden Thread of Area, open Integrals, FTC & Solids of Revolution, then Dynamic 2D Animation. Pause and press End on Timeline Scrubber. The title promises up to 60 rectangles and the canvas stops at 40. Publish the actual function and interval, give the rectangle count a named control, and display count, method, approximation and exact value in readable text. Keep the animation and readout synchronized.

Acceptance criteria
1. Viewing or manipulating an exploratory lab earns participation only. Complete appropriately assessed fraction and calculus tasks to earn stars. Opening or retrying the same one-time reward leaves its total unchanged.
2. A fresh Campaign profile sees prerequisites for the integral capstone. Exploring a bridge leaves the gate closed. Demonstrating every declared prerequisite opens it from the atlas, matrix and Bridge Quests. The graph validator rejects broken references, prerequisite cycles and unintended prerequisite-free capstones.
3. The fraction calibration still rejects 4/12 for 2/3, describes why it is low, and accepts 8/12. Include a second fresh calibration with changed numbers to verify the same relationship.
4. The integral example is explicitly 3x² on [0,2], with exact result 8. For 40 midpoint rectangles the approximation is 7.9988 to four decimals. The displayed maximum can be reached with the keyboard and agrees with the lesson. Every displayed interactive model parameter has an observable effect or is removed from that view.
5. At 390×844 all primary and audio controls fit, have accessible names, and can be reached with Tab or through a named responsive menu. The keyboard and pointer paths both reach the calculus chamber, fraction calibration and exit.
6. Add a documented portable curriculum check and targeted browser tests. Run a lockfile install, build and regressions. Report the release SHA, matching Vercel deployment, test counts and manual reproduction steps.
```

### Agent 5 · NUMINA · Accurate calculus controls and verified fraction transfer

```text
You are maintaining the separate NUMINA project built by Agent 5.

Production URL
https://k12math-orchcarbonhigh2.vercel.app/

Repository
https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh2

Start from 6586e0d5356d6feea1a09eb39d836fac16888096 or a verified descendant.

P0. Complete the advertised integration experiment.
Reproduce the mismatch via 2D Dependency Map, filter for riemann, select Grade 12 Riemann Sums, 3D Volumes & Integrals, launch its chamber, and open 2D Animation Lab. The first release promises 4–120 rectangles and Left, Midpoint, Right and Trapezoid. The actual rectangle input runs from 2 to 100 and the Trapezoid control is absent. At b=3.8 and N=8, the canvas is the only place that reports 8.2767, 8.3017 and 0.0250.
Use a shared calculation for the chart, results and explanatory text. Expose the function 0.35x² + 0.5, the actual interval, approximation, exact value and absolute error as DOM text. Support the documented 4–120 range and the four methods. Draw actual trapezoids when that method is selected. Support b=0 and return zero area and error without an invalid chart. When keyboard focus changes a control, preserve it and provide concise, accessible results.

P1. Convert the strongest fraction experience into evidence of transfer.
In Grade 3 Unit Fractions & Equivalence, retain the synchronized comparison between 1/2 and 2/4. In the same learning path, intentionally answer that 1/6 is greater than 1/3. Keep the tailored equal-sharing feedback and prerequisite link. After the learner fixes the misconception, use a fresh item with new denominators and a different context. Keep exploration and assisted correction visible as practice. Record an independently correct first attempt on the new item once. Give the numerator, denominator and multiplier distinct, stable accessible names.

P1. Make topic selection and progress reproducible.
Provide a predictable click and keyboard path from the ordinary atlas and the searchable dependency map to the same Grade 3 and Grade 12 topics. A selected concept's visible title and Launch button must agree. Verify that saved exploration and assessed results survive reload, navigation and a second tab, and that revisiting an already recorded dimension does not duplicate its exploration reward. Preserve the 29 concepts, stage navigation, Pathfinder and Boss Trial.

Acceptance criteria
1. For b=3 and N=6 the Left, Midpoint, Right and Trapezoid values are 3.9063, 4.6281, 5.4813 and 4.6938 within 0.0001. The exact value is 4.6500. At b=0 all four approximations, the exact value and each error are zero.
2. At b=3.8 and N=8 the midpoint value rounds to 8.2767 and the exact value to 8.3017. The DOM and visualization agree and the named controls reach both N=4 and N=120.
3. The equivalence model keeps the same whole and shaded width for 1/2 and 2/4. The wrong unit-fraction choice, assisted correction and unaided fresh problem produce three distinguishable outcomes. Verify evidence after reload.
4. Both topics are reachable by keyboard at 390×844. Controls have unambiguous names, the layout keeps essential controls in view, and the results are readable without canvas.
5. Preserve the passing curriculum verification and its full K–12 coverage. Add runnable unit tests for numerical boundaries and browser tests for the fraction and calculus paths. Provide the final SHA, Vercel deployment, test summaries and exact steps.
```

### Agent 6 · AXIOMA · Independent mastery evidence and a quantified 3D model

```text
You are maintaining AXIOMA, Agent 6's Living Atlas of K–12 Mathematics.

Production URL
https://k12math-orchneonextra.vercel.app/

Repository
https://github.com/mkey1588-glitch/k12math_OrchNeonExtra

Start from e8a575a0303be58c82b0d248993b3ede3b4d00f8 or a verified descendant.

P0. Separate successful practice from independent evidence.
Start from Sunstone Forge, open Fractions as Fair Shares, and enter Trial Arena. Request the hint on The Bigger Share, then answer 1/3 of Brownie A. Set the fuel gauge to 0.75 and answer 6 on Whole From Sixths. Finishing this assisted attempt displays Trial Mastered with zero missteps and three stars. The calculation only considers wrong submissions. Repeating an identical trial can also award the normal trial XP again.
Keep successful practice and next-topic access usable. Track hint use, the first submitted answer and whether the question has already been seen. Show practice stars and independent evidence as distinct states. Add a fresh, unhinted fraction comparison to demonstrate transfer after a correction. Keep the learner's original marks and XP when loading an existing save. Legacy scores with insufficient information should display as prior practice. Decide and document an intentional replay reward policy. Award first-completion and independent-evidence bonuses once for each eligible record.

P1. Give the 3D sweep a mathematically consistent result and accessible controls.
Search for integral in 2D Dependency Map. Open Integrals & 3D Solids of Revolution, open its lab, and switch to 3D Solid of Revolution Mode. The sweep reaches 360° but the main numeric readout is still a 2D signed integral. Use the curve and bounds in both renderings. Show the swept volume and angle in text, label their units, and explain the difference between signed net area and a nonnegative volume. Provide the result when WebGL is unavailable. Keep the 2D left, midpoint and right views and their existing values.

Acceptance criteria
1. Choosing 1/6 of an identical brownie as larger than 1/3 gives the current misconception-specific feedback. Correcting the same question after a hint records practice. A new correct comparison on its first unaided attempt records independent evidence exactly once, including after reload.
2. An all-correct hinted trial and an all-correct unhinted trial produce distinguishable records. Repeat attempts follow the documented practice reward policy. Existing XP, solved trials and legitimate Campaign access are preserved.
3. On x² over [0,2] with eight rectangles, left, midpoint and right remain 2.188, 2.656 and 3.188 to three decimals, with exact 2.667. On x³−3x over the same interval the exact signed integral remains −2.
4. For x² over [0,2], a rotation about the x-axis has full volume 32π/5, half volume 16π/5, and zero volume at 0°. The visible calculation, selected curve, sweep and rendered geometry agree. Keyboard users can reach these settings at 390×844.
5. Keep the existing curriculum Vitest checks green. Add pure numeric tests and browser tests for hinted versus unaided grading, replay, save refresh, and the 3D-to-text fallback. Publish and report the matching GitHub SHA, Vercel deployment, commands and manual steps.
```

### Agent 7 · LUMINA · Integrity of mastery and reliable lab controls

```text
You are maintaining LUMINA, Agent 7's Living K–12 Mathematics Universe.

Production URL
https://k12math-4neonextra.vercel.app/

Repository
https://github.com/mkey1588-glitch/k12math_4NeonExtra

Start from 47c3160f0695675f19a2e891b667171e516626bd or a verified descendant.

P0. Require mathematical evidence before awarding mastery.
Open K–12 Curriculum, select Riemann Integrals, Volumes & Fundamental Theorem, then Game Challenge. Choose Skip to Missions, deliberately submit the answers 10 meters, 12 and 0, and proceed to Claim Mastery Stars. The first release records Score 0 and still gives one mastery star and 85 XP. The award persists after refresh. A fresh profile also starts with a seeded Counting mastery star, 120 XP and a badge.
Give a genuine new learner an empty progress record. Put example achievements behind a separate, clearly named demo entry if the demo remains useful. Make completion, practice rewards and assessed mastery separate outcomes. A skipped builder counts as skipped. A score of zero awards zero mastery stars and zero mastery XP. Use assessed stars consistently for the summary, badges, relevant prerequisite gates and recommendations. Preserve genuine prior achievements with a schema-aware upgrade. Treat records without sufficient evidence as prior practice when their provenance is ambiguous. Cover an earned star, a zero-evidence completion and the seeded tutorial state.

P1. Correct the integration animation and its controls.
Open the capstone's 2D Motion Studio. Pause and move Timeline to End. The chart stops at n=40 despite the 4–64 title, and the visible Primary Parameter can change without changing the chart. Give N and the upper bound explicit labels and follow the stated range. Make each remaining control affect the model or remove it from this topic. Display the chosen interval, sample rule, approximation and exact value as accessible text. At zero width keep the plot and values defined.

P1. Restore accessible names on mobile.
At 390×844 the four icon buttons for 3D Galaxy, Dependency Atlas, K–12 Curriculum and Mastery & Insights lose their desktop names. Give each a stable label at both viewport sizes. Name the fraction builder's numerator and denominator controls, expose the requested unit, and announce an actionable message for incorrect input.

Acceptance criteria
1. A fresh normal profile shows zero recorded XP, stars and completed attempts. The exact skipped-builder and three-wrong-answer path yields no mastery before or after reload. It leaves the same prerequisite gates closed.
2. An independently correct builder and three correct missions earn the documented maximum. Verify an intermediate score and repeat submission as well. Reopening the result or repeating the same evidence never awards a first-completion bonus twice. Tutorial or demo progress stays within its own profile.
3. The fraction builder rejects 1/6 for a 2/3 target expressed in sixths, accepts 4/6, and explains the relationship. It distinguishes an equivalent value written in another unit from an incorrect value when the question requires sixths.
4. In the integration studio, n=4 and n=64 are reachable. With b=3 the exact value for 0.35x² + 0.6 remains 4.9500 and midpoint error decreases as n increases. At b=0 the exact and approximate values are zero. All displayed controls have names and their effects are observable.
5. The navigation, fraction correction, challenge result and integration controls are keyboard operable at 390×844. Add portable unit and browser regressions, run the locked build, and report the commit SHA, Vercel deployment, test summaries, and reproduction steps.
```
