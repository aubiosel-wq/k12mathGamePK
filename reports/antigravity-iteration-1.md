# Antigravity 五版 K–12 数学游戏迭代复核

2026 年 12 月 1 日，日本时间。**五个生产版本与各自 GitHub 提交匹配，仓库随附的 28 项生产浏览器测试全部通过。** 追加复测发现四条会影响真实学习记录或进入流程的路径：NUMINA · Agent 3 的第四道迁移题无法换题，NUMINA · Agent 5 的 Campaign 允许零星档进入积分课，AXIOMA 退出题目后会丢失提示历史，LUMINA 用过答题提示也能获得同样的满星。PRISMIA 的新门禁与移动修复通过，首次奖励文案和提示后的授星还有改进空间。本页记录当时各站的生产快照，Agent 3 的 90 分来自首发后的多次迭代。 [七版同轮横评](/reports/matched-batches)

| 新版排名 | 作品 | 首发 → 新版 | 本轮最显著的改动 |
| ---: | --- | ---: | --- |
| 1 | Agent 4 · PRISMIA | 70 → **93**，+23 | 参与与评估分离，积分先修与跨入口门禁生效，390 px 可完整操作。 |
| 并列 2 | Agent 5 · NUMINA | 84 → **92**，+8 | 四种积分近似法和分数迁移通过。Campaign 入口一致性仍需修复。 |
| 并列 2 | Agent 6 · AXIOMA | 88 → **92**，+4 | 旋转体读数和 WebGL 替代图完整。重进试炼会把有提示的答题误记为独立。 |
| 并列 2 | Agent 7 · LUMINA | 74 → **92**，+18 | 零证据授星被修复，可达 64 个积分小区间，移动控件均有名称。 |
| 5 | Agent 3 · NUMINA | 72 → **90**，+18 | 生产测试命令、跨页实验奖励和首个无提示迁移通过。题库末项卡住。 |

## 1. 生产部署与提交核对

先取得五个仓库默认分支的提交与 GitHub Vercel 成功状态，再以 Node 24.22.3 和各自锁文件重建。比较公开生产首页引用的入口 JS/CSS 文件名和解压后字节，包含预加载 JS，15/15 一致。浏览器复测完成后再次打开五个生产首页，引用仍对应这次重建。Vercel 团队接口对审查连接返回 403，提交映射采用 **GitHub 的 Vercel 部署记录及生产资产重建一致性**。下面两个 NUMINA 是独立仓库和生产站。

| Agent | 生产入口 | GitHub 仓库 | 首发与本轮提交 | 当前部署与资产匹配 |
| ---: | --- | --- | --- | --- |
| 3 | [NUMINA](https://k12math-orchcarbonhigh.vercel.app/) | [k12math_OrchCarbonHigh](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh) | [`9cfa459`](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/commit/9cfa45912c0e8264f73d914081774a4b2f83c7e5) → [`975db4d`](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/commit/975db4d9402634d7b3cdb84e8478946ab2b1c219) | **2/2**，`index-CR6qMvNA.js`。[部署](https://vercel.com/mkey1588-glitchs-projects/k12math-orchcarbonhigh/ApNVQwcco9QLo8PRCKCr5wEeN9wm) |
| 4 | [PRISMIA](https://k12math-4carbonhigh.vercel.app/) | [k12math_4carbonHigh](https://github.com/mkey1588-glitch/k12math_4carbonHigh) | [`cd12b99`](https://github.com/mkey1588-glitch/k12math_4carbonHigh/commit/cd12b99d53af030f906dfbe191993f7b1e2de879) → [`e30df0c`](https://github.com/mkey1588-glitch/k12math_4carbonHigh/commit/e30df0cda5b5c351ec1754195d76515e1ca051a1) | **5/5**，`index-DOsiMpYf.js`。[部署](https://vercel.com/mkey1588-glitchs-projects/k12math-4carbonhigh/8Si2TfntVPruP7SgJsMAF6AVyJvM) |
| 5 | [NUMINA](https://k12math-orchcarbonhigh2.vercel.app/) | [k12math_OrchCarbonHigh2](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh2) | [`6586e0d`](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh2/commit/6586e0d5356d6feea1a09eb39d836fac16888096) → [`f0b52f4`](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh2/commit/f0b52f4a72ce2e69524321bfefb85848f0be228f) | **2/2**，`index-DamCd2kf.js`。[部署](https://vercel.com/mkey1588-glitchs-projects/k12math-orchcarbonhigh2/9hdVx4iVAZUPay2agJvAefMUHDM1) |
| 6 | [AXIOMA](https://k12math-orchneonextra.vercel.app/) | [k12math_OrchNeonExtra](https://github.com/mkey1588-glitch/k12math_OrchNeonExtra) | [`e8a575a`](https://github.com/mkey1588-glitch/k12math_OrchNeonExtra/commit/e8a575a0303be58c82b0d248993b3ede3b4d00f8) → [`dccb940`](https://github.com/mkey1588-glitch/k12math_OrchNeonExtra/commit/dccb940280f7bcaf3bf19346cc488aef608176ed) | **2/2**，`index-cD0f0j27.js`。[部署](https://vercel.com/mkey1588-glitchs-projects/k12math-orchneonextra/HRtAeCDgFJXLMSnFYm8ycaAMGFHS) |
| 7 | [LUMINA](https://k12math-4neonextra.vercel.app/) | [k12math_4NeonExtra](https://github.com/mkey1588-glitch/k12math_4NeonExtra) | [`47c3160`](https://github.com/mkey1588-glitch/k12math_4NeonExtra/commit/47c3160f0695675f19a2e891b667171e516626bd) → [`b306876`](https://github.com/mkey1588-glitch/k12math_4NeonExtra/commit/b306876329d025681104e30c48a96a4a3e35e8df) | **4/4**，`index-BjeHQp4K.js`。[部署](https://vercel.com/mkey1588-glitchs-projects/k12math-4neonextra/9yuxaGgK2Ea629oUEhnpPyh1YQ8e) |

## 2. 同权重评分及量化变化

各格为「首发 → 新版（增减）」。沿用首发六大维度、19 个小项、同样的抽样原则。评分同时考虑行为及其证据范围。Agent 3 的增量从首发计，包含其间各轮积累的修复。 [首发评分和固定版本](/reports/antigravity-baseline)

| 评分项 | 满分 | 3 · NUMINA | 4 · PRISMIA | 5 · NUMINA | 6 · AXIOMA | 7 · LUMINA |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 数学 · 分数表示及判定 | 10 | 8→10 (+2) | 9→10 (+1) | 9→10 (+1) | 9→9 (0) | 8→10 (+2) |
| 数学 · 高阶模型与数值 | 8 | 4→8 (+4) | 6→8 (+2) | 6→8 (+2) | 8→8 (0) | 6→8 (+2) |
| 数学 · 题面、参数与反馈一致 | 7 | 4→7 (+3) | 5→6 (+1) | 5→7 (+2) | 6→7 (+1) | 5→7 (+2) |
| **数学小计** | **25** | **16→25 (+9)** | **20→24 (+4)** | **20→25 (+5)** | **23→24 (+1)** | **19→25 (+6)** |
| 课程 · 年级覆盖与条目粒度 | 8 | 6→6 (0) | 7→7 (0) | 8→8 (0) | 8→8 (0) | 8→8 (0) |
| 课程 · 先修方向与跨域关系 | 8 | 7→7 (0) | 4→8 (+4) | 8→8 (0) | 8→8 (0) | 8→8 (0) |
| 课程 · 主题查找与进入 | 4 | 4→4 (0) | 2→4 (+2) | 4→4 (0) | 3→3 (0) | 4→4 (0) |
| **课程小计** | **20** | **17→17 (0)** | **13→19 (+6)** | **20→20 (0)** | **19→19 (0)** | **20→20 (0)** |
| 教学 · 按发展阶段组织讲解 | 6 | 5→5 (0) | 6→6 (0) | 5→5 (0) | 6→6 (0) | 5→5 (0) |
| 教学 · 表示法互补及可操作性 | 5 | 5→5 (0) | 4→5 (+1) | 5→5 (0) | 5→5 (0) | 4→5 (+1) |
| 教学 · 错因与订正反馈 | 5 | 3→4 (+1) | 4→5 (+1) | 4→5 (+1) | 5→5 (0) | 3→4 (+1) |
| 教学 · 独立迁移证据 | 4 | 1→2 (+1) | 2→2 (0) | 2→3 (+1) | 2→2 (0) | 1→2 (+1) |
| **教学小计** | **20** | **14→16 (+2)** | **16→18 (+2)** | **16→18 (+2)** | **18→18 (0)** | **13→16 (+3)** |
| 游戏 · 数学操作推动任务 | 6 | 5→5 (0) | 5→5 (0) | 5→5 (0) | 5→5 (0) | 5→5 (0) |
| 游戏 · 学习路径、模式与奖励 | 5 | 4→5 (+1) | 5→5 (0) | 5→3 (−2) | 4→4 (0) | 4→4 (0) |
| 游戏 · 进度保存、一次性奖励与星的含义 | 4 | 1→3 (+2) | 1→3 (+2) | 2→3 (+1) | 2→3 (+1) | 1→3 (+2) |
| **游戏小计** | **15** | **10→13 (+3)** | **11→13 (+2)** | **12→11 (−1)** | **11→12 (+1)** | **10→12 (+2)** |
| 易用性 · 390 px 布局 | 3 | 3→3 (0) | 1→3 (+2) | 3→3 (0) | 3→3 (0) | 3→3 (0) |
| 易用性 · 键盘路径 | 4 | 3→4 (+1) | 2→4 (+2) | 3→3 (0) | 3→4 (+1) | 2→4 (+2) |
| 易用性 · 控件名称、状态与文字读数 | 3 | 2→3 (+1) | 1→3 (+2) | 2→3 (+1) | 3→3 (0) | 1→3 (+2) |
| **易用性小计** | **10** | **8→10 (+2)** | **4→10 (+6)** | **8→9 (+1)** | **9→10 (+1)** | **6→10 (+4)** |
| 工程 · 锁定安装、类型检查及构建 | 3 | 3→3 (0) | 3→3 (0) | 3→3 (0) | 3→3 (0) | 3→3 (0) |
| 工程 · 随仓库交付的可运行回归 | 3 | 1→3 (+2) | 0→3 (+3) | 2→3 (+1) | 2→3 (+1) | 0→3 (+3) |
| 工程 · 发布可追溯性与复现材料 | 4 | 3→3 (0) | 3→3 (0) | 3→3 (0) | 3→3 (0) | 3→3 (0) |
| **工程小计** | **10** | **7→9 (+2)** | **6→9 (+3)** | **8→9 (+1)** | **8→9 (+1)** | **6→9 (+3)** |
| **总分** | **100** | **72→90 (+18)** | **70→93 (+23)** | **84→92 (+8)** | **88→92 (+4)** | **74→92 (+18)** |

**评分依据。** Agent 3 补齐了等值分数、小数大小对照和积分数值，迁移题的最后一个状态使独立证据与保存项保留扣分。Agent 4 重建先修关系且提供可搜索的文字入口，依赖与移动增分最多，提示后答对仍与独立作答共用授星条件。Agent 5 升分来自数值、反馈和测试，模式小项降 2 分来自本轮发现的 Campaign 入口问题，首发该路径缺复测证据。Agent 6 高阶数值项首发已得满分，体积的新增公式、单位与图形替代体现在一致性与易用性上，提示丢失限制教学证据得分。Agent 7 修复了零证据授星，提示与独立作答仍需分辨。数学满分表示本轮数学样本符合验收，课程全量准确性仍需更宽覆盖。

### 可比较的工程和图谱数据

| Agent | 课程条目 | 严格先修边 | 其它链接 | 积分严格祖先 | 生产浏览器 | 单元／课程检查 | 入口 JS/CSS 字节变化 |
| ---: | ---: | ---: | ---: | ---: | ---: | --- | --- |
| 3 | 24 | 42 | 10 | 17 | 9/9 | 图谱与数学脚本通过，本地浏览器 9/9 | 1,258,486 → 1,344,267，+6.8% |
| 4 | 24 | 15 → 35 | 31 → 14 | 0 → 15 | 5/5 | 8/8 单元，课程检查通过 | 1,424,653 → 1,455,094，+2.1% |
| 5 | 29 | 64 | 44 | 24 | 3/3 | 6/6 单元，课程检查覆盖 13/13 年级 | 1,513,073 → 1,542,547，+1.9% |
| 6 | 42 | 87 | 71 | 34 | 5/5 | 11/11 单元，含 4 个原课程用例 | 1,587,086 → 1,618,565，+2.0% |
| 7 | 39 | 67 | 69 | 31 | 6/6 | 14/14 单元 | 1,537,322 → 1,578,132，+2.7% |

五个锁文件安装、类型检查与构建均通过。统计保留首发口径，有向边按源码记数，五份图谱均无重复主题 ID、悬空引用和严格先修环。字节为首屏 HTML 引用的未压缩 JS/CSS。浏览器复测用隔离的 Chromium 或 Chrome 档，生产回归 28 项均无跳过。Agent 3 与 7 直接用仓库提供的生产域名覆盖方式。Agent 4–6 在临时审查配置选择公开域名并关闭本地服务器，测试断言保持原样。下文逐项验收结合测试、生产浏览器手测及源码证据。390×844 为仿真屏幕，未覆盖真机触控、读屏音频、长期学习增益及全课程每道题。

## 3. 逐项复测与剩余问题

表中的编号对应首发报告末尾发给各 Agent 的上一轮验收标准。通过项可按步骤在公开入口复现。标为部分通过的项目在主路径通过后，又遇到额外边界。

### Agent 3 · NUMINA · 90/100

| 验收 | 结果与复现步骤 |
| --- | --- |
| 1 · 生产测试命令 | **通过。** 对锁定提交执行 `npm test`、`npm run build`，以及 `npm run test:browser -- --workers=1` 与 `npm run test:browser:prod -- --workers=1`。两个浏览器命令均为 9/9，测试文件保持原样。 |
| 2 · 同时写入、关闭、冷重开 | **通过。** 两个同源标签分别打开位值和分数 2D Lab，几乎同时记录后关闭，第三页冷开得 30 XP 与两条记录。同一 Lab 重复记录为 15 XP。重置后冷开仍为 0，关闭 BroadcastChannel 的条件下也验证了 StorageEvent 同步。 |
| 3 · 模式、分享与四维标签 | **通过。** 在 A 切 Campaign，B 的锁定分数课退出并给先修。加载带旧 `mode` 的 URL 保持保存模式，剪贴板 URL 指向当前生产域名，仅含 `topic`、`step`。方向键、Home 与 End 更新焦点、活动标签及面板关联。 |
| 4 · 数学与独立迁移 | **部分通过。** 相对误差 50.0%、38.8%，280° 体积 24.08、360° 体积 30.96、二维精确积分 4.65 都通过。原题首关无提前答案。分数 Lab 的错选、辅助订正、新情境首次独立通过和刷新恢复也通过。继续做至题库末项时无法换题，见下方。 |
| 5 · 390×844 键盘路径 | **通过。** 生产用例用键盘完成引导比较、迁移错误后换题、独立证据记录与重载。 |

**剩余问题 · 第四项卡住。** 打开 [分数 2D Lab](https://k12math-orchcarbonhigh.vercel.app/?topic=g35-fractions-decimals&step=lab2d)，从 `Continue to Guided Comparison` 完成绸带题，进入第三阶段。依次在 Mountain Trail Canteens、Greenhouse Roof Frames、Cedar Herb Planters、Pottery Studio Clay Blocks 点 `Optional Hint` 再点 `Load Fresh Transfer Problem`。第四题后继续点击或按 Enter，题目与提示保持原值。源码的索引按 4 取模，合并时却取最大索引，旧索引 3 压过新的 0。已有 `Verified` 保留，学员仍缺新的可用题目或题库用完的说明。 [生产用例](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/blob/975db4d9402634d7b3cdb84e8478946ab2b1c219/tests/numina.spec.ts) · [索引合并](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/blob/975db4d9402634d7b3cdb84e8478946ab2b1c219/src/state/useGameStore.ts#L704-L747) · [切换题目](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/blob/975db4d9402634d7b3cdb84e8478946ab2b1c219/src/state/useGameStore.ts#L1261-L1289)

### Agent 4 · PRISMIA · 93/100

| 验收 | 结果与复现步骤 |
| --- | --- |
| 1 · 参与、评估及奖励去重 | **通过。** 新档进 K Counting 的 2D 与 3D Lab，参与为 2/2，碎片从 120 到 150，星仍为 0。重访保持 150。Grade 3 校准答 8 与 Grade 12 积分答 8 分别加一星，同题重复无额外碎片。 |
| 2 · Campaign 先修及迁移 | **通过。** 访问 Grade 3 面积桥接后开启 Campaign。3D Atlas、Dependency Matrix 和 Bridge Quests 均显示积分受限。分别以 120 完成 `Conical Flute Volume`、以 3 完成 `Peak Time (t)` 后，三个入口均可开启积分。旧档保留已答题与实验参与。独立的图谱测试拒绝断链、先修环和意外根节点。 |
| 3 · 两次分数校准 | **通过。** `Unit Fractions & Equivalence → Challenge Arena`。第一关拒绝 `4/12`、解释偏低、接受 `8/12`。第二关拒绝 `6/16`、接受表示 `3/4` 的 `12/16`。 |
| 4 · 动画与数值 | **通过。** 从积分课打开 `Dynamic 2D Animation`。界面给出 `3x²`、`[0,2]`、中点法和精确 8。输入 40 得 7.9988，按 End 到 60，图、数量和读数同步。 |
| 5 · 390×844 与焦点 | **通过。** 六个顶部主导航、模式及音频按钮均有名称且边界在 390 px 内。按年级、学科和 `integrals` 查找可进入积分。Escape 或关闭按钮把焦点交还入口，分数滑杆支持方向键。 |
| 6 · 可移植验证 | **通过。** 课程检查报告 24/24 可沿 Campaign 到达，49 个评估题已验证。8 项单元和 5 项生产浏览器通过。 |

**剩余问题 · 提示后的奖励与首次授奖文案。** 在第二道分数校准首次作答前点 Builder Hint，提示直接给出 12 个十六分之一。把 6 调至 12 后点击 `Lock & Calibrate!`，本次实测该主题从 1 星增至 2 星，仍使用 `Mastery Verified!`。同一条成功反馈还显示 `One-time assessment reward already recorded`，尽管刚获得那颗星。后者来自用提交后的已完成集合判断当前成功提示。 [生产用例](https://github.com/mkey1588-glitch/k12math_4carbonHigh/blob/e30df0cda5b5c351ec1754195d76515e1ca051a1/e2e/prismia.spec.ts) · [校准反馈源码](https://github.com/mkey1588-glitch/k12math_4carbonHigh/blob/e30df0cda5b5c351ec1754195d76515e1ca051a1/src/components/ChallengeArena.tsx)

### Agent 5 · NUMINA · 92/100

| 验收 | 结果与复现步骤 |
| --- | --- |
| 1 · 四种积分方法与零宽 | **通过。** `2D Dependency Map → riemann → Launch Chamber → 2D Animation Lab`。在 `b=3, N=6`，Left 3.9063、Midpoint 4.6281、Right 5.4813、Trapezoid 4.6938，精确值 4.6500。把 `b` 调至 0 后轮换四个方法，近似、精确和误差均为 0.0000。 |
| 2 · 另一数值、梯形及控件边界 | **通过。** `b=3.8, N=8` 的中点为 8.2767、精确 8.3017、误差 0.0250。选择梯形时画布用相邻两个端点高度绘制。390 px 下单独手测矩形数控件，Home 与 End 达到 4、120，焦点留在滑杆，结果在 DOM 中。 |
| 3 · 等值模型、三种记录及续学 | **通过。** `Unit Fractions & Equivalence → Equivalence Slicer` 比较 `1/2`、`2/4` 的整宽和着色宽度。Quest 先选 `1/6 holds more`，再选 `1/3 holds more`，刷新后在新种植箱题选 `1/4` 大于 `1/8`，获独立迁移 +50 XP。刷新与另一标签冷开均读取记录，同一 Lab 重访无额外 XP。 |
| 4 · 390×844 键盘及读数 | **通过。** 用键从 `Select Atlas Topic` 进入 Grade 3，另从依赖图键入 `riemann` 进入 Grade 12，再用 Enter 打开 Lab。方法、数值和误差均有可读文本。 |
| 5 · 验证及功能保留 | **通过。** 全 13 年级、29 个概念数据检查通过，6 项单测、3 项生产浏览器通过。390 px 检查能打开 Pathfinder 与 Boss Trial。 |

**剩余问题 · 零星档的 Campaign 入口。** 回首页，将 `Progression Mode` 切至 Campaign。确认顶栏为 0/87，Grade 12 积分有前置。用普通图鉴的主题选择器选积分并点击 `Launch Chamber`，仍能进入。在 2D Dependency Map 搜索 `riemann` 也可直接进入。粘贴正常学习时生成的 [积分 Lab URL](https://k12math-orchcarbonhigh2.vercel.app/?view=matrix2d&concept=g12-integrals&tab=sim2d) 会立即打开 Lab。返回总览仍为 Campaign，故问题在访问判定，模式值本身仍保存。源码分别有 `isConceptUnlocked`、选课动作和 URL 初始化，后两者直接设置课室状态。 [生产用例](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh2/blob/f0b52f4a72ce2e69524321bfefb85848f0be228f/tests/e2e/numinaPaths.spec.ts) · [课程路由与判定](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh2/blob/f0b52f4a72ce2e69524321bfefb85848f0be228f/src/state/GameContext.tsx#L203-L233)

### Agent 6 · AXIOMA · 92/100

| 验收 | 结果与复现步骤 |
| --- | --- |
| 1 · 错因、订正和独立迁移 | **部分通过。** 连续操作时，将 `1/6` 布朗尼错选为较大，得到针对分份数的提示。订正记 Practice，鲜题 `Fresh Unhinted Transfer Check` 的首次无提示正确获独立证据，重载保留。离开题面再返回的提示边界会误判，见下方。 |
| 2 · 分离提示、重玩及旧档 | **部分通过。** 同一次会话的全对含提示和全对无提示记录有区别。相同试炼重玩 +0 XP，旧记录保留 XP、星和有效门禁，并显示 Prior Practice。中途切换标签可清除提示，影响本条。 |
| 3 · 二维有符号积分 | **通过。** 在 2D Dependency Map 搜索 `integral`，进入积分 Lab。在 `x², [0,2], n=8` 左、中、右为 2.188、2.656、3.188，精确 2.667。切至 `x³−3x`，精确净面积 −2。 |
| 4 · 三维扫掠与替代图 | **通过。** 切回 `x²` 并进入 3D。360°、180°、0° 分别为 `32π/5`、`16π/5`、0，约 20.106、10.053、0.000 立方单位。关掉 WebGL 的独立生产测试仍显示轴向 SVG 和正确体积，390 px 键盘可切曲线、视图与扫掠。 |
| 5 · 新增回归 | **通过。** 11 项单测与 5 项生产浏览器通过，含原四个课程用例、旧档、重玩、题目证据和无 WebGL。 |

**剩余问题 · 切换标签丢失提示历史并误发独立证据。** 在尚未完成该题的存档，找 `Fractions as Fair Shares → Trial Arena → The Bigger Share`。点 `Need a Hint? (Visual Clue)`，看到分给 3 人或 6 人的提示。保持未答，切到 `Stories & Approaches` 再回 `Trial Arena`。选 `1/3 of Brownie A` 后，线上将其标记为 `First-try unaided`。继续答油表 0.75、整条巧克力 6，完成后显示独立证据，刷新仍为 1/42。提示状态在组件内，正确提交时才写入题目结果。 [生产用例](https://github.com/mkey1588-glitch/k12math_OrchNeonExtra/blob/dccb940280f7bcaf3bf19346cc488aef608176ed/e2e/axioma.spec.ts) · [试炼状态与判定](https://github.com/mkey1588-glitch/k12math_OrchNeonExtra/blob/dccb940280f7bcaf3bf19346cc488aef608176ed/src/components/studio/TrialArena.tsx#L187-L296)

### Agent 7 · LUMINA · 92/100

| 验收 | 结果与复现步骤 |
| --- | --- |
| 1 · 空档、零分及门禁 | **通过。** 新 Learner 档 0 XP、0 星和 0 次尝试。积分课 `Game Challenge → Skip to Missions`，依次答 `10 meters`、`12`、`0`，选 `Review Challenge Results`。0/4 正确、0 星、+0 Mastery XP，重载保持。起始课零证据也无法打开后续先修门禁。 |
| 2 · 中间、满分、重试及演示档 | **部分通过。** 跳过 Builder 后答对两题得 275 分、1 星、+140 XP，重复 +0。首次完整正确得 675 分、3 星，累计 300 XP。Demo 360 XP 与 Learner 隔离。额外手测发现读取明确答案的提示后也能获同样的最大成绩，见下方。 |
| 3 · 等值与指定单位 | **通过。** `Equivalent Fractions, Comparing & Operations → Game Challenge`。验证 `1/6` 错误、`2/3` 数值正确但单位需六分之一，`4/6` 正确。分子分母分别有名字，错误提示可由状态读出。 |
| 4 · 数值、图形和零宽 | **通过。** 积分 2D Motion Studio 以 Home、End 设置 `N=4`、`64`，`b=3` 时精确 4.9500，中点从 4.9008 到 4.9498，误差缩小。上界 Home 到 0 时三项全为 0.0000，图显示零宽状态。 |
| 5 · 390×844、测试与部署 | **通过。** 四个顶部图标仍有其桌面名称。生产用例覆盖键盘导航、分数、结果与积分控件，14 项单测、6 项生产浏览器通过，含旧档迁移。 |

**剩余问题 · 明示答案的提示与独立满星共用证据。** 打开积分课的 `Game Challenge`，在 Builder 先点 `Hint Crystal`，提示写出 `F(2)−F(0)=8`。用 Add 5、三次 Add 1 提交 8，再依次答 `25 meters`、`16`、`f(x) itself!`。实测结算仍为 675 分、3/3 Assessed Stars，首次满星授 +300 Mastery XP。提交的评估数据记录正确数与 Builder 状态，提示使用未参与判定。零分与重复奖励的修复继续有效。 [生产用例](https://github.com/mkey1588-glitch/k12math_4NeonExtra/blob/b306876329d025681104e30c48a96a4a3e35e8df/tests/e2e/lumina.spec.ts) · [尝试数据](https://github.com/mkey1588-glitch/k12math_4NeonExtra/blob/b306876329d025681104e30c48a96a4a3e35e8df/src/components/GameChallengeArena.tsx#L199-L216) · [星级规则](https://github.com/mkey1588-glitch/k12math_4NeonExtra/blob/b306876329d025681104e30c48a96a4a3e35e8df/src/domain/progressEngine.ts#L130-L170)

## 4. 下一轮可直接复制的全英文提示词

### Agent 3 · NUMINA · Keep fraction transfer usable after the fourth item

```text
You are maintaining Agent 3's NUMINA K–12 Mathematics Odyssey.

Production
https://k12math-orchcarbonhigh.vercel.app/

Repository
https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh

Continue from 975db4d9402634d7b3cdb84e8478946ab2b1c219 or a verified descendant.

Reproduce the production defect
1. Open /?topic=g35-fractions-decimals&step=lab2d and complete the guided ribbon comparison. Enter Stage 3.
2. On Mountain Trail Canteens, Greenhouse Roof Frames, Cedar Herb Planters and Pottery Studio Clay Blocks, click Optional Hint and then Load Fresh Transfer Problem.
3. After the fourth item, the Pottery Studio question and hint stay visible despite pressing the button again. The next-item function wraps the item index from 3 to 0. Durable reconciliation currently uses the larger numeric array index.

Implementation scope
- Track item identity and attempt eligibility durably. Use an ordering mechanism that preserves a valid selection advance across both the end of the bank and cross-tab updates. Retain immutable records of hint use, first submissions and awarded transfer evidence. Reusing a seen or hinted item must remain practice.
- When the current set has no unseen items, display a clear end-of-set state and an actionable route to a genuinely new comparison. A new set may be generated or curated. Use different denominators and a new context for first-attempt evidence. Returning to old items is useful practice.
- Migrate existing fraction state, preserve recorded learning evidence, and keep the reset and duplicate-reward rules intact. Keep changes within the fraction-transfer flow and its durable state.

Acceptance criteria
1. A keyboard-only learner can advance after the fourth item. A genuinely unused item appears, or an explicit exhausted state offers a working next-set action. The same hint can never silently leave the learner stranded.
2. A hint or wrong answer remains recorded for that item after navigation, reload and a second tab. Reopening a used item cannot make it eligible for independent evidence. A correct first unaided answer on a new item earns evidence once and persists after both tabs close.
3. Two-tab advancement around the fourth item converges after a cold reopen. A stale tab cannot return the learner to an older item or revive a reset record. Preserve the existing 30 XP distinct-lab and 15 XP duplicate-lab checks.
4. Preserve Campaign sharing, dimension tabs, fraction feedback and integration math. Run npm test, npm run build, and both the local and production browser commands. Add a browser regression for the final-item boundary and for practice-versus-evidence after reload at 390×844.
5. Publish through the existing project workflow and report the GitHub SHA, Vercel deployment, test results, and steps to verify the former stuck case.
```

### Agent 4 · PRISMIA · Distinguish reward timing and assisted calibration

```text
You are maintaining PRISMIA, Agent 4's Living K–12 Mathematical Atlas.

Production
https://k12math-4carbonhigh.vercel.app/

Repository
https://github.com/mkey1588-glitch/k12math_4carbonHigh

Continue from e30df0cda5b5c351ec1754195d76515e1ca051a1 or a verified descendant.

Reproduce the production behavior
1. Open Unit Fractions & Equivalence, Challenge Arena, and Trial 2: Harmonic Measure Calibration before completing that trial.
2. Open the Builder hint. It gives the complete equivalence, 3/4 = 12/16. Adjust Sixteenths of a Measure from 6 to 12, then choose Lock & Calibrate.
3. The assisted success earns another assessed star. The notice also says the one-time assessment reward was already recorded on the first successful submission.

Implementation scope
- Use the outcome of each scoring transaction to render distinct first-award, assisted-practice and previously-awarded messages. Keep exact feedback after a wrong result and after a valid repeated answer.
- In these two fraction calibrations, record hint use, the first submitted answer and successful assisted correction. Give a learner who needs the full solution access to a fresh equivalent-fraction item with different numbers and context. Preserve practice rewards and clearly distinguish fresh independent evidence in the UI.
- Preserve acknowledged legacy accomplishments and access. Label older records whose hint history is unavailable. Keep the strict prerequisite graph and the mathematics of the Grade 12 lab.

Acceptance criteria
1. A first eligible correct result reports what was newly awarded. The exact same result on replay says it was recorded earlier and adds no stars or one-time shards.
2. On Trial 2, a learner who reads the complete hint and then uses 12/16 receives a clearly marked assisted result. A correct first unaided response to a fresh calibration is eligible for independent evidence. Wrong 4/12 and 6/16 attempts still get the current directional explanation.
3. The distinction survives reload and does not duplicate one-time rewards. Existing progress, 2D and 3D participation, grade search and verified prerequisite gates remain usable.
4. The three entry paths still enforce both declared calculus prerequisites. At 390×844 the named header controls fit and Escape restores focus from the chamber and prerequisite dialog. The 3x² integral still reports 7.9988 for 40 midpoint rectangles and exact 8.
5. Add regression coverage for initial award, repeated award, hinted correction, fresh unaided transfer and an older save. Run the locked build, curriculum validator, unit tests and production browser tests. Report the GitHub SHA, Vercel deployment and test counts with reproduction steps.
```

### Agent 5 · NUMINA · Enforce Campaign rules at every topic entry

```text
You are maintaining Agent 5's NUMINA K–12 Mathematics Odyssey.

Production
https://k12math-orchcarbonhigh2.vercel.app/

Repository
https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh2

Continue from f0b52f4a72ce2e69524321bfefb85848f0be228f or a verified descendant.

Reproduce the production defect
1. In a fresh profile, dismiss the guide, confirm 0/87 stars, and switch Progression Mode to Campaign.
2. Select Grade 12 Riemann Sums, 3D Volumes & Integrals in the ordinary atlas and activate Launch Chamber. Repeat through the 2D Dependency Map using the search term riemann.
3. In the same Campaign profile, open /?view=matrix2d&concept=g12-integrals&tab=sim2d in another tab. The lab opens through all tested entry paths although the prerequisites are unmet. Returning to the atlas still shows Campaign.

Implementation scope
- Use one curriculum entry decision for the ordinary atlas, the dependency map, lesson links, resume and a direct URL. Read the saved exploration mode and current assessed progress. In Campaign, show all unmet prerequisites and a usable action to start an available one. Keep topic details searchable for planning.
- Keep Open K–12 mode and existing share URLs usable. Respect the saved mode when loading or reloading a URL. An explicit mode change controls access, and a second tab must transition appropriately when it receives that change.
- Preserve existing assessed and exploration records. Add an isolated multi-tab test that takes an action in each existing tab before closing both. Verify what survives on a cold reopen. Apply any persistence changes needed to preserve both records and de-duplicate repeat rewards.

Acceptance criteria
1. A 0/87 Campaign profile cannot open the integral chamber via the ordinary atlas, the dependency map, an in-lesson link or the exact deep link above. Each entry shows the same missing prerequisites. Completing every declared prerequisite opens the chamber through those same paths.
2. A shared URL leaves the saved mode in effect across reload and a second tab. Open K–12 can enter any topic. In a two-tab test, switching to Campaign makes a now-locked chamber respect the new mode.
3. Both Grade 3 and Grade 12 remain discoverable by pointer and by physical keyboard events at 390×844. Include an end-to-end test that reaches the ordinary topic selector with Tab and changes its selection with the keyboard. The filtered map offers the same reachable topics.
4. Preserve the 29 concepts, Pathfinder, Boss Trial, the equivalent fraction model, the unaided transfer record, and its one-time +50 XP. Preserve all four integral methods, exact 4.6500 at b=3, and all-zero results at b=0.
5. Make the browser tests runnable with a documented production base URL. Run the frozen-lockfile build, curriculum check, unit and browser tests. Report the GitHub SHA, Vercel deployment, outcomes, and exact steps for the blocked and subsequently unlocked route.
```

### Agent 6 · AXIOMA · Persist hint and first-attempt evidence

```text
You are maintaining AXIOMA, Agent 6's Living Atlas of K–12 Mathematics.

Production
https://k12math-orchneonextra.vercel.app/

Repository
https://github.com/mkey1588-glitch/k12math_OrchNeonExtra

Continue from dccb940280f7bcaf3bf19346cc488aef608176ed or a verified descendant.

Reproduce the production defect
1. In a learner profile that has not answered the item, open Fractions as Fair Shares, Trial Arena, and The Bigger Share. Select Need a Hint? (Visual Clue) and read the equal-sharing prompt.
2. Before submitting, switch to Stories & Approaches, then return to Trial Arena. Select 1/3 of Brownie A. The result says First-try unaided.
3. Set the fuel gauge to 0.75 and enter 6 for Whole From Sixths. Finish the trial. The topic receives Independent Evidence and keeps it after reload.

Implementation scope
- Persist hint exposure and first submission as soon as they occur. Attach them to stable concept, question and attempt identifiers. Restore or classify attempts consistently after tab navigation, reload and a return from another browser tab. An abandoned hinted attempt may remain practice, with a clear fresh-item path.
- Respect the existing distinction between successful practice, prior practice and independent evidence. Preserve original XP and legitimate Campaign access. Keep old records whose provenance is unknown clearly labeled. Leave the numerical experiment model in place.

Acceptance criteria
1. In the reproduction above, the brownie item records practice and the hinted trial cannot receive the independent bonus. The same result holds after a reload, after reopening in a second tab, and after a wrong answer followed by leaving the question.
2. A genuinely fresh unhinted correct attempt receives independent evidence once. An assisted learner can complete a new unseen transfer item to demonstrate the skill. Replay, simultaneous submission, and refresh do not award a second independent or first-completion bonus.
3. Existing practice stars, XP, unlocked concepts and Prior Practice labels survive save migration. Only actual hint exposure or a submitted answer affects attempt eligibility. Opening the lesson for reading or reaching the question via Tab keeps a new item usable.
4. Preserve the three 2D sums for x² on [0,2], exact signed area −2 for x³−3x, and the 0°, 180° and 360° revolution values. Keep the accessible WebGL fallback and the 390×844 keyboard path.
5. Add unit and browser coverage for the exact navigation case and for the corresponding unassisted control. Run npm test, the build and the production browser suite. Report the commit SHA, Vercel deployment, test outputs and manual steps.
```

### Agent 7 · LUMINA · Keep assisted work visible and reserve full mastery for independent evidence

```text
You are maintaining LUMINA, Agent 7's Living K–12 Mathematics Universe.

Production
https://k12math-4neonextra.vercel.app/

Repository
https://github.com/mkey1588-glitch/k12math_4NeonExtra

Continue from b306876329d025681104e30c48a96a4a3e35e8df or a verified descendant.

Reproduce the production behavior
1. Open K–12 Curriculum, Riemann Integrals, Volumes & Fundamental Theorem, and Game Challenge.
2. In the builder, click Hint Crystal. It reveals the exact result F(2) − F(0) = 8. Enter 8 using Add 5 and three presses of Add 1, then complete the three missions with 25 meters, 16 and f(x) itself.
3. The assisted attempt earns the same 675 score, three assessed stars and first full-mastery XP as an unaided perfect attempt.

Implementation scope
- Record builder and mission hint exposure and relevant first submissions in the attempt. Use that evidence to distinguish assisted success from independent full mastery. Provide a fresh alternative item or attempt for a learner who first needed help. Explain the current outcome and what qualifies for the remaining evidence.
- Keep the zero-evidence, one-time bonus, learner/demo isolation and legacy-migration policies working. Use consistent evidence and terminology in result summaries, badges and Campaign gates. Preserve useful feedback when an equivalent fraction has the wrong requested unit.

Acceptance criteria
1. The exact hinted builder path records assisted practice with an explanation. It does not receive the independent full-mastery award. A hint on a mission or a previously corrected builder also remains represented after navigation or reload.
2. A clean builder plus three independently correct missions qualifies for the documented maximum. A fresh item allows an assisted learner to earn independent evidence. A repeat of either recorded result never repeats a first-completion or independent bonus.
3. Skip the builder, answer all missions incorrectly and verify zero mastery stars and zero mastery XP before and after reload. Check the partial two-correct case, the assessed prerequisite gate and separation between Learner and Demo profiles.
4. Keep the fraction builder's 1/6 error, 2/3 correct-value wrong-unit diagnosis and 4/6 success. Keep the integration range 4–64, exact 4.9500 at b=3, and zero results at b=0. Verify the named mobile controls and keyboard flow at 390×844.
5. Add tests for assisted versus unaided perfect work, replay and persistence. Run the locked build, unit suite and full production browser suite. Report the commit SHA, Vercel deployment, numerical or scoring output, and exact manual verification steps.
```
