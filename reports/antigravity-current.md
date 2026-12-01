# Antigravity 五版最新生产复核

2026 年 12 月 1 日，日本时间。**Agent 3、4、5、6 通过本轮验收，Agent 7 部分通过。** LUMINA 正常交卷后的辅助记录和不同题组已修复。独立复测发现，搭建器给出答案后若在交卷前刷新，原题仍可发放 3 星与 300 Mastery XP。

## 1. 生产版本与独立测试

先查询每个固定 SHA 在 GitHub 的成功 Vercel 状态，再用提交自带锁文件重建。五个公开别名的首页与全部 15 个首页引用的应用 JS、CSS 和预加载模块，在本次请求中均与重建产物逐字节一致。生产套件使用每个仓库的浏览器配置，在独立的 Chromium／Chrome 档案上运行，总计 38 项通过。另独立编写了 LUMINA 中途刷新与 Agent 3 第三组迁移题的浏览器路径。

| Agent／作品 | 公开生产入口 | 固定提交与 Vercel 构建记录 | 锁定构建及测试 |
| --- | --- | --- | --- |
| 3 · NUMINA | [试玩](https://k12math-orchcarbonhigh.vercel.app/) | [`1fc4cba`](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/commit/1fc4cbaeae3df3077e316abdd6b7fd2734536c68) · [部署](https://vercel.com/mkey1588-glitchs-projects/k12math-orchcarbonhigh/D5PppCayAJ4fQTCHDu7G9d3RfEE8) | 2 个入口资源一致，图谱检查通过，本地 11/11，生产 11/11 |
| 4 · PRISMIA | [试玩](https://k12math-4carbonhigh.vercel.app/) | [`0112b33`](https://github.com/mkey1588-glitch/k12math_4carbonHigh/commit/0112b33a41e5b694a2f2e030d7d94d500058cfe5) · [部署](https://vercel.com/mkey1588-glitchs-projects/k12math-4carbonhigh/cYjo9McWqWkrToHNj3CjA6zmSXYx) | 5 个入口资源一致，24 个概念和 49 个挑战的课程检查通过，单元 9/9，生产 5/5 |
| 5 · NUMINA | [试玩](https://k12math-orchcarbonhigh2.vercel.app/) | [`1bfa2ad`](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh2/commit/1bfa2adfecee6a5116ee720c1b3bf81f9d60b1d5) · [部署](https://vercel.com/mkey1588-glitchs-projects/k12math-orchcarbonhigh2/5CYQZ25AjmYEekTY5wVtUDYZWytT) | 2 个入口资源一致，29 个概念、13 个年级检查通过，单元 8/8，生产 6/6 |
| 6 · AXIOMA | [试玩](https://k12math-orchneonextra.vercel.app/) | [`264c135`](https://github.com/mkey1588-glitch/k12math_OrchNeonExtra/commit/264c135875d19087851a4afe4c65782ab1f669eb) · [部署](https://vercel.com/mkey1588-glitchs-projects/k12math-orchneonextra/AsNmo7JdL7uzcU3VsUg7HCaL8ELP) | 2 个入口资源一致，单元 15/15，生产 8/8 |
| 7 · LUMINA | [试玩](https://k12math-4neonextra.vercel.app/) | [`5da080c`](https://github.com/mkey1588-glitch/k12math_4NeonExtra/commit/5da080c236ff3eed09258d23fcab22f046475f38) · [部署](https://vercel.com/mkey1588-glitchs-projects/k12math-4neonextra/3rEKMnaBLpJSBk7yUybKLAjMKqnq) | 4 个入口资源一致，单元 18/18，生产 8/8，另有一条未覆盖的复现失败 |

资产核验覆盖首页引用的文件及其完整内容。测试计数来自本次运行。查看具体二进制摘要和独立浏览器输出。 [资产记录](/evidence/production-assets.json) · [独立浏览器记录](/evidence/independent-probes.json)

## 2. 评分变化

沿用首发的 100 分制和 19 项细则。下表是各作品从上一个已验收快照到本次快照的演进对照。首发分不回填重估。Agent 3 已完成多轮，其第 2 轮同轮比较采用 `efe2e64`。Agent 4–7 的当前提交正是其第 2 轮。 [七版同轮报告](/reports/matched-batches) · [上一批完整分项及验收提示词](/reports/antigravity-iteration-1)

| Agent | 首发 | 上次 | 数学 /25 | 课程 /20 | 教学 /20 | 游戏 /15 | 易用 /10 | 工程 /10 | 当前 | 较上次 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 3 · NUMINA | 72 | 90 | 25 (0) | 17 (0) | 18 (+2) | 14 (+1) | 10 (0) | 9 (0) | **93** | **+3** |
| 4 · PRISMIA | 70 | 93 | 24 (0) | 19 (0) | 19 (+1) | 14 (+1) | 10 (0) | 9 (0) | **95** | **+2** |
| 5 · NUMINA | 84 | 92 | 25 (0) | 20 (0) | 18 (0) | 14 (+3) | 10 (+1) | 9 (0) | **96** | **+4** |
| 6 · AXIOMA | 88 | 92 | 24 (0) | 19 (0) | 20 (+2) | 13 (+1) | 10 (0) | 9 (0) | **95** | **+3** |
| 7 · LUMINA | 74 | 92 | 25 (0) | 20 (0) | 17 (+1) | 12 (0) | 10 (0) | 9 (0) | **93** | **+1** |

变化集中在四个小项。其他 15 项沿用前次值。PRISMIA 的独立证据覆盖本轮两个校准。LUMINA 的已提交记录和不同试题新增了可核对证据，中断同一原题仍会丢失提示状态，进度项维持原分。

| Agent | 独立迁移 /4 | 学习路径、模式与奖励 /5 | 持久化、一次性奖励及证据 /4 | 键盘路径 /4 |
| --- | ---: | ---: | ---: | ---: |
| 3 | 2 → 4 | 5 → 5 | 3 → 4 | 4 → 4 |
| 4 | 2 → 3 | 5 → 5 | 3 → 4 | 4 → 4 |
| 5 | 3 → 3 | 3 → 5 | 3 → 4 | 3 → 4 |
| 6 | 2 → 4 | 4 → 4 | 3 → 4 | 4 → 4 |
| 7 | 2 → 3 | 4 → 4 | 3 → 3 | 4 → 4 |

## 3. Agent 3 · NUMINA · 通过

| 验收 | 结果与复现 |
| --- | --- |
| 1 · 键盘跨过第 4 题 | 打开分数 2D Lab，在 390×844 以 Tab、空格选 `1/4 m > 1/6 m` 完成 Guided Comparison。依序在 Mountain Trail、Greenhouse、Cedar、Pottery 点提示及下一题。出现 `Set 1 Complete`，启动 Set 2，看到 Solar Observatory Mirrors 的 `1/12` 和 `1/2`。额外走完 Set 2，Set 3 的 Glacier Core Samples 为 `1/13 m` 和 `1/8 m`，重载仍留在本题。 |
| 2 · 保留提示和错答、独立奖励一次 | 从组结算重新打开 Mountain Trail，重载和第二页均保留提示，答对仅计 Assisted Practice。Solar Observatory 先选错误，再切回实验及重载，正确补答仍为练习。Botanical Seed Trays 首次无提示选择 `1/11` 大于 `1/15`，带来唯一的 `Verified (1/1)`，关两页后再打开仍保留。 |
| 3 · 双页推进、过时状态与重置 | 用同一档两个标签页，在第四题分别推进或操作。重开收敛至新组，旧页操作无法退回去。重置后旧页不能恢复被清空的记录。不同 Lab 的累计 30 XP 和重复同 Lab 的 15 XP 均通过。 |
| 4 · 老路径及数学 | 旧链接参数不改保存模式，复制的分享仅含 topic 和 step。方向键、Home 和 End 可切维度。差值误差 50.0%／38.8%，3D 的 280°／360° 为 24.08／30.96，二维积分精确 4.65。图谱、构建、11 项本地和 11 项生产用例均通过。 |
| 5 · 发布与证据 | 固定提交、生产资产与部署均核对，仓库含键盘、结束边界和冷启动两页回归。 |

本轮覆盖两组边界、第三组首题和一次性证据。后续生成组的更广范围未抽测。 [分数 Lab](https://k12math-orchcarbonhigh.vercel.app/?topic=g35-fractions-decimals&step=lab2d) · [生产回归](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/blob/1fc4cbaeae3df3077e316abdd6b7fd2734536c68/tests/numina.spec.ts#L595-L871)

## 4. Agent 4 · PRISMIA · 通过

| 验收 | 结果与复现 |
| --- | --- |
| 1 · 新授予及重放反馈 | `Unit Fractions & Equivalence → Challenge Arena`，Trial 1 首次完成显示新授星与碎片，重放显示已记录、+0。输入 `4/12` 仍明确低于 `2/3`。Lab 仅记录参与。 |
| 2 · 辅助与新题 | Trial 2 打开 Builder 提示，调到 `12/16`，显示 Assisted Practice、+20 Practice Shards、0 Assessed Stars。再输 `6/16` 仍明确低于 `3/4`。点击 Fresh Calibration，Stained-Glass Rose Window 首次正确提交 `6/15`，获 +1 assessed star、+40 remaining shards。 |
| 3 · 刷新、旧档与课程 | 辅助结果刷新保留，回放再加 0。旧档保留已有星和 Campaign 权限，并标记缺历史提示记录。探索依旧能打开 2D／3D，搜索与门禁用例通过。 |
| 4 · 门禁、焦点、积分 | 由 Atlas、Matrix、Bridge Quests 进入 Grade 12 积分均检查圆证明和导数先修；仅有辅助练习不算足额。390×844 的命名控制在屏内，Escape 从先修弹窗、概念室都返回原触发器。`∫₀² 3x² dx` 的 40 格中点和 7.9988，精确 8。 |
| 5 · 回归与发布 | 冻结锁文件构建、课程数据、9 项单测与 5 项生产用例通过，覆盖旧档、方向提示和奖励事务。 |

本轮未再现重复奖或缺门禁。新题覆盖两道分数校准，整套 49 个挑战的辅助分流没有逐个复测。 [生产回归与旧档](https://github.com/mkey1588-glitch/k12math_4carbonHigh/blob/0112b33a41e5b694a2f2e030d7d94d500058cfe5/e2e/prismia.spec.ts)

## 5. Agent 5 · NUMINA · 通过

| 验收 | 结果与复现 |
| --- | --- |
| 1 · 四个入口锁和解锁 | 新档关闭欢迎引导，在 0/87 切到 Campaign。分别由普通 Atlas、搜索 riemann 的依赖图、位值课内链接、精确深链接进入，均列出相同的 3 个缺项。Open K–12 通过 UI 完成 Grade 5 体积坐标和 Grade 11 数列，Campaign 仍列 Grade 12 导数。完成后为 9/87，四入口均实际进入积分室。 |
| 2 · 分享、模式同步 | 两页打开深链接。A 页由 Open K–12 切到 Campaign 时，B 页的未解锁积分室即时切到门禁。刷新、回到图谱仍是 Campaign。两个旧页各记录一次不同学习事件，关掉再开合并为 150 XP，重复项未再发奖。 |
| 3 · 390×844 物理键盘 | 通过 Tab 到普通图谱的 `Select Atlas Topic`，以方向键选到 Grade 3 和 Grade 12，对应标题变化。指针和筛选后的依赖图也可找回同一主题。 |
| 4 · 教学与玩法回归 | 29 个概念、Pathfinder 和 Boss Trial 仍可发现。分数无辅助迁移 +50 XP，重复领取 +0。积分四法可切换，b=3 精确 4.6500，b=0 数值全零。 |
| 5 · 工程与发布 | 课程检查、冻结锁文件构建、8 项单测、6 项生产浏览器通过。生产基址由 `PLAYWRIGHT_BASE_URL` 提供。 |

本轮未再现任何已测入口绕行。严格先修的解锁流程在 Open K–12 完成课程后切回 Campaign 实测，验证的是已存证据与统一放行。 [精确深链接](https://k12math-orchcarbonhigh2.vercel.app/?view=matrix2d&concept=g12-integrals&tab=sim2d) · [测试与解锁题目](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh2/blob/1bfa2adfecee6a5116ee720c1b3bf81f9d60b1d5/tests/e2e/numinaPaths.spec.ts#L258-L393)

## 6. Agent 6 · AXIOMA · 通过

| 验收 | 结果与复现 |
| --- | --- |
| 1 · 提示与首答立即保存 | `Fractions as Fair Shares → Trial Arena → The Bigger Share`，先开提示，再切 Stories & Approaches 并返回。选 Brownie A 的 `1/3`，按 `0.75` 和 `6` 完成其余题，标签为 Practice，得 +140 XP。重载和第二页重复前置操作仍可见已用提示；错答后重开同样保留。 |
| 2 · 独立、新题与并发 | 新档不点提示直接正确可得 Independent Evidence；在已练习档做未使用迁移题，累计 140→200 XP。两页同时确认后的冷启动仍为 200，重载不重复发放。纯独立控制组得到 230 XP，重放不变。 |
| 3 · 旧档与中性动作 | 旧 `axioma_save_v1` 保留 415 XP、已有进度与门禁权限，标记 Prior Practice。只浏览文字或用 Tab 进入题目保留独立资格。 |
| 4 · 数学、3D 替代及移动 | 在 `x²`、[0,2] 的抽样参数下左／中／右为 2.188／2.656／3.188，精确 2.667。换 `x³−3x` 有符号积分 −2。回 `x²`，0°／180°／360° 体积为 0／16π/5／32π/5。关闭 WebGL 的隔离上下文仍能读取替代图与数值，390×844 键盘验证通过。 |
| 5 · 工程与发布 | 15 项单测和 8 项生产浏览器通过，固定提交构建与公开资源相符。 |

本轮未再现因进出标签页产生的独立标记洗白。并发复测覆盖同一任务的浏览器双标签页。 [生产回归与并发场景](https://github.com/mkey1588-glitch/k12math_OrchNeonExtra/blob/264c135875d19087851a4afe4c65782ab1f669eb/e2e/axioma.spec.ts#L304-L498)

## 7. Agent 7 · LUMINA · 部分通过

| 验收 | 结果与复现 |
| --- | --- |
| 1 · 辅助结果与中断恢复 | **部分通过。** 按原步骤读 Hint Crystal、填 8 并在同一次尝试交卷，得到 525 分、2/3 星、+180 Mastery XP、+15 Practice XP，辅助标签在交卷后跨页及刷新保留。完成了有提示的任务或修正过的搭建器也有标记。交卷前刷新丢失提示，见下方独立复现。 |
| 2 · 新题、正确上限与去重 | 清洁档满分 675、3 星、+300 Mastery XP。辅助完成后进 Fresh Alternative Challenge，搭建器是 27、三题全对，累计星数升级至 3、再加 120 Mastery XP；重放不再增加 XP。 |
| 3 · 零分、中间分、门禁及档案 | 跳搭建器且三题错，刷新前后 0 星和 0 Mastery XP。两题正确得到部分结果。根课取得 assessed star 后，后继门禁开启。Demo 360 XP 与 Learner 分离。 |
| 4 · 分数、积分及移动 | `1/6` 错、`2/3` 等值但单位不符、`4/6` 对。积分可键盘到 n=4 与 64，b=3 精确 4.9500，b=0 归零。390×844 的命名导航及键盘任务通过。 |
| 5 · 工程与发布 | 构建、18 项单测与仓库 8 项生产浏览器均通过。完成后持久化已有回归，中断恢复仍缺断言。 |

**剩余问题和复现。** 新 Learner 中打开 `K–12 Curriculum → Riemann Integrals, Volumes & Fundamental Theorem → Game Challenge`，点 `Hint Crystal`。提示会给出 `F(2)−F(0)=8`。保持尚未提交，刷新整个页面并返回**同一个标准挑战**。用 Add 5 与三次 Add 1 提交 8，然后答 `25 meters`、`16`、`f(x) itself!` 并点 `Claim Mastery Stars`。实测显示 `Independent Full Mastery (3/3★)`、675 分、+300 Mastery XP 和 +0 Practice XP。预期本题保留辅助标记。应用将尚未交卷的提示放在组件状态，已提交证据才进入持久化记录。 [独立运行记录](/evidence/independent-probes.json) · [组件状态和重置](https://github.com/mkey1588-glitch/k12math_4NeonExtra/blob/5da080c236ff3eed09258d23fcab22f046475f38/src/components/GameChallengeArena.tsx#L69-L148) · [交卷后回归](https://github.com/mkey1588-glitch/k12math_4NeonExtra/blob/5da080c236ff3eed09258d23fcab22f046475f38/tests/e2e/lumina.spec.ts#L333-L438)

## 8. 重跑入口

进入对应固定提交的干净目录后，Agent 4、5 执行 `pnpm install --frozen-lockfile`，其余执行 `npm ci`。先运行各自的构建和上表的单元或课程脚本，再运行下列生产命令。在只装系统 Chrome 的环境，Agent 5、6 使用配置指定的 Chrome。其余浏览器套件使用 Playwright 配套 Chromium。

```sh
# Agent 3
npm test && npm run build && npm run test:browser -- --workers=1
npm run test:browser:prod -- --workers=1

# Agent 4
pnpm run build && pnpm run check:curriculum && pnpm run test:unit
PLAYWRIGHT_BASE_URL=https://k12math-4carbonhigh.vercel.app pnpm exec playwright test --workers=1

# Agent 5
pnpm run build && pnpm run verify:curriculum && pnpm run test:unit
PLAYWRIGHT_BASE_URL=https://k12math-orchcarbonhigh2.vercel.app pnpm run test:e2e -- --workers=1

# Agent 6
npm run build && npm test
PLAYWRIGHT_BASE_URL=https://k12math-orchneonextra.vercel.app npm run test:e2e -- --workers=1

# Agent 7
npm run build && npm run test:unit
BASE_URL=https://k12math-4neonextra.vercel.app npm run test:e2e -- --workers=1
```

数学得分由规定样本和可核对的模型支持。设备采用浏览器视口、键盘和无障碍树抽查，未测真实触屏和读屏音频。榜单不推断学习成绩或教学成效。
