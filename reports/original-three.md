# K–12 数学游戏迭代复核报告

## 2026 年 12 月 1 日 · 最新迭代复核

**Mathlands 的移动导航、Nell 焦点和 Orin 提交通过生产验收。Agent 3 NUMINA 的进度合并、Campaign 与分享、键盘标签和数学回归通过。** NUMINA 剩余一项工程问题，仓库的分享断言写死了本地域名。Axiom Atlas 本轮暂停，保留上一轮结果。本节按日本时间记录。Antigravity 五个首发版本另有独立的评分报告和五份英文提示词。 [五版首发横评](/reports/antigravity-baseline)

| 项目 | 生产与仓库 | 当前发布证据 | 验收 |
| --- | --- | --- | --- |
| Codex 主会话 · Mathlands | [Vercel](https://k12mathgame.vercel.app/) · [GitHub](https://github.com/aubiosel-wq/k12mathGame) | 公共 `main` 与生产部署的 `meta.sourceCommit` 均为 [`29591b0`](https://github.com/aubiosel-wq/k12mathGame/commit/29591b08594a06736a2509176d315d4b45f1bfad)。部署为 READY，绑定生产域名。相对上次生产 `0f77791` 变化的 11 个 `dist` 资产与 Git 逐字节一致。[部署实例](https://k12mathgame-hpo59lp3e-rock-jp.vercel.app/) · [复核记录](/evidence/mathlands-29591b0.json) | **通过。** 发布检查的 6 项生产烟测、全量 22 项生产 Playwright 和本地 65 项 Node 测试均通过。 |
| Claude · Axiom Atlas | [Vercel](https://k12math-peach.vercel.app/) · [GitHub](https://github.com/mkey1588-glitch/k12math) | 本轮暂停，上一轮已核对的是 [`56451fc`](https://github.com/mkey1588-glitch/k12math/commit/56451fc95ee30219451e6a0062e9684030af9546)。 | 沿用上一轮记录。 |
| Agent 3 · NUMINA | [Vercel](https://k12math-orchcarbonhigh.vercel.app/) · [GitHub](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh) | 公共 GitHub HEAD [`39897ec`](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/commit/39897ec267a382f0d7aa2d9a1a6b8243477b59f9) 附有 Vercel 成功状态。以该提交重建的 `index-B7NO1A9q.js`、`index-CNzhswQY.css` 与公开入口逐字节一致。[Vercel 部署](https://vercel.com/mkey1588-glitchs-projects/k12math-orchcarbonhigh/BXuMts4BevZrEvAKGSEDmUF2hmKE) | **生产功能通过。** 原样本地浏览器套件 7/7。对生产 7/7 需要在审查副本配置生产域名，并修正一处本地预期域名。 |

### Mathlands 验收和复现

| 项目 | 实测操作和结果 |
| --- | --- |
| 390×844 收起移动抽屉 | 打开 [Numberwood](https://k12mathgame.vercel.app/#realm/1)。关闭状态按 Tab，`Skip to content → Open navigation`。反向 Tab 回跳过链接。Enter 打开后，`Mathlands home` 获焦点，继续 Tab 可到 `World Map`。Escape 关闭并把焦点还给 `Open navigation`。同时从 Chromium 无障碍树验证主导航的出现和消失。桌面与移动布局间切换也通过。 |
| Nell 焦点 | 由 [接力页](https://k12mathgame.vercel.app/#relay) 出发。从横幅 `Visit Nell` 打开对话，用 Escape 或关闭按钮回到横幅。用 Space 从场景打开则回到画布。提交 12 颗石头后横幅重绘，关闭对话回到新的 `Visit Nell`。 |
| Orin 首屏及单次奖励 | Firefly 路线依次带来 12 颗石头、36 cm 木轨和 9 cm 底座，底座分数为 `9/36`、`2/8`。在 1280×800 和 390×844 用鼠标或键盘打开 Orin。关闭与 `Set the height` 初次打开都完整处于可视范围，滚动内容时保持可达。选择 `2 × w + 3`，填 21，提交后焦点到 `Carry it to Geometria`，XP 由 75 到 100。重开仍是 100 XP，第四站只保存一条记录。 |
| 既有分数和接力回归 | 对生产干净浏览器档跑完 22 项，0 失败、0 跳过，正常退出。覆盖 `4/10` 等值迁移、两条岛屿路线、分数加减与绘图、Firefly 及 Dragonfly 接力、旧证据保留。 |

**剩余边界。** 本轮验收路径未见功能阻塞。生产验证脚本按传入的两次发布 SHA 比较变更资产。如果两次发布只差脚本，资产列表可以为空。本次以前次生产 `0f77791` 为基线，因此实查了 11 个文件。下一轮可加入固定关键资产的校验，覆盖只改脚本的发布。 [发布校验脚本](https://github.com/aubiosel-wq/k12mathGame/blob/29591b08594a06736a2509176d315d4b45f1bfad/scripts/verify-release.cjs) · [生产导航用例](https://github.com/aubiosel-wq/k12mathGame/blob/29591b08594a06736a2509176d315d4b45f1bfad/tests/navigation-relay.spec.cjs)

### Agent 3 NUMINA 验收和复现

以下七项在当前生产运行。另用同一提交的本地服务器复跑仓库原始用例。复测用隔离测试档。仓库的 `npm test`、`npm run build` 均通过。

| 验收项 | 实测操作和结果 |
| --- | --- |
| 不同 Lab 两个写入顺序 | 同一干净档开两个标签页，分别进入 [位值 Lab](https://k12math-orchcarbonhigh.vercel.app/?topic=k2-counting-place-value&step=lab2d) 和 [分数 Lab](https://k12math-orchcarbonhigh.vercel.app/?topic=g35-fractions-decimals&step=lab2d)。依 A→B 和 B→A 顺序点击 `Record Lab Exploration`。分别刷新两页，均为 30 XP，两个参与记录均保留。 |
| 同一奖励重试 | 两个标签页都打开位值 Lab。记录一次后在两页重复操作并刷新，均为 15 XP。 |
| 重置与旧标签页 | 两页累计 30 XP，A 切到 Campaign，B 普通导航后仍保留 30。A 确认重置学习进度后，两页同步为 0。B 继续切标签、返课程目录，两页刷新后仍为 0，Campaign 保留。 |
| 位值关卡与解锁 | 同一档在 A 完成 47、62，在 B 完成 235。两页合计 95 XP。切换 Campaign 后能打开后继加减法 Lab。 |
| Campaign 与分享 | B 先打开分数 Lab，A 开启 Campaign，B 关闭锁定课并提示先修；B 去先修课并刷新，Campaign 保留。两个方向的旧 `mode` 参数均被移除且不改变已存模式。剪贴板 URL 只含 `topic` 和 `step`。 |
| 四维标签 | 在概念课对标签用右、左、Home、End，活动标签和焦点同步。检查 `aria-selected`、`tabindex`、`aria-controls` 和面板关联。 |
| 数学保护用例 | 50.0% 和 38.8% 相对误差的默认答案被拒。扫掠 280° 和 360° 分别显示 24.08 和 30.96。二维 `b=3` 精确值 4.65。分数 Mission 1 在提交前仍隐藏四勺答案。 |

**剩余工程问题和复现。** 将套件的 `baseURL` 指向生产并运行分享用例。`tests/numina.spec.ts` 第 251 行把预期域名写成 `http://127.0.0.1:4174`，实际为正确的公开域名，原样对生产结果是 6/7。在临时审查副本将这一处预期地址改为依据配置生成，重跑为 7/7。正式仓库保持原状。两种写入顺序都通过，两个标签页关闭后冷启动、接近同时写盘和缺少 BroadcastChannel 的组合仍值得加入回归。 [浏览器测试源码](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/blob/39897ec267a382f0d7aa2d9a1a6b8243477b59f9/tests/numina.spec.ts#L198-L265) · [当前保存实现](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/blob/39897ec267a382f0d7aa2d9a1a6b8243477b59f9/src/state/useGameStore.ts)

### Mathlands · 下一轮英文提示词

```text
You are maintaining Mathlands, the Codex main-session K–12 math game.

Production URL
https://k12mathgame.vercel.app/

Repository
https://github.com/aubiosel-wq/k12mathGame

Continue from 29591b08594a06736a2509176d315d4b45f1bfad or a verified descendant. The previous narrow-screen navigation, Nell focus and Orin submission fixes are verified in production. Preserve the fraction, saved-progress and both Starlight Relay paths.

Harden the production release verifier for a tooling-only release. Reproduce the coverage gap by comparing 661406f with 29591b0. The tracked dist files are identical, so a changed-files-only verifier can check zero asset bytes even though its metadata and smoke checks run. Keep the existing changed-file verification and add a small, documented set of application entry assets that is always checked. Resolve assets from the tracked release revision and use the final production alias for comparison. Cover the home HTML and representative relay and standalone fraction assets. Keep the matching GitHub main SHA, Vercel sourceCommit, alias and READY checks as required release evidence.

Acceptance criteria
1. A release whose diff has no dist changes still verifies and reports the critical asset digests. A missing or mismatched critical asset and a source SHA mismatch each fail the release command. The JSON report identifies what was checked and why the command failed.
2. Existing deployment verification, removal checks and browser smoke continue to work. The release README gives copyable steps from a clean checkout, including the previous production SHA and how to run with installed Chrome.
3. All Node tests and all 22 browser regressions pass. The six navigation and relay smoke tests pass on the matching production alias. Verify the 390×844 drawer, Nell focus restoration, and single Orin award at both viewports.
4. Provide the GitHub SHA, matching Vercel deployment, verification report, command summaries and exact reproduction steps for the three release-failure cases.
```

### Claude · Axiom Atlas · 恢复额度后可用的英文提示词

```text
You are maintaining Axiom Atlas, the K–12 project maintained by Claude.

Production URL
https://k12math-peach.vercel.app/

Repository
https://github.com/mkey1588-glitch/k12math

Resume from 56451fc95ee30219451e6a0062e9684030af9546 or a verified descendant. The previous three-option mobile layout and legacy review schedule migration passed. Address the remaining accessible math naming issue with a narrowly scoped change.

Reproduce with a synthetic due Review Orbit record for Grade 3 number-line fractions. Open a prompt to place 1/3 on the number line. The group's computed accessible name can be Place 1 3 on the number line while its slider already exposes one over three. Give the group or prompt an unambiguous spoken fraction while keeping its visual mathematics and the slider's accessible value.

Acceptance criteria
1. Accessible names for prompts such as 1/3 and 2/4 express the fraction relationship at the lesson, independent retry and Review Orbit entry points that share this question component. The focus path clearly identifies the question and slider. Verify reductions or equivalent forms only where the visible question expects them.
2. The question fits at 390×844, three-option and four-option layouts stay keyboard operable, and review completion still updates due counts after reload. Preserve valid old schedules and prior XP, evidence and badges.
3. Keep npm run ci green. Add or update a browser regression that queries the computed accessible name. Report the GitHub SHA, Vercel deployment, test counts, and manual reproduction steps. Label any screen-reader testing separately from DOM accessibility checks.
```

## 2026 年 12 月 1 日 · 上一轮复核记录

**Axiom Atlas 本轮功能通过。NUMINA 的数学反馈、题面、旋转体公式和战役模式通过，跨页学习进度仍会丢失，仓库也缺本轮要求的浏览器用例。Mathlands 的修复仍在本地，三个目标问题在线上均可复现。** 以日本时间记录。生产行为、源码或本地用例，以及 GitHub CI 分开列示。

| 版本 | 线上与仓库 | 发布核对 | 本轮判定 |
| --- | --- | --- | --- |
| 主会话 · Mathlands | [线上](https://k12mathgame.vercel.app/) · [仓库](https://github.com/aubiosel-wq/k12mathGame) | 公共 `main` 为 [`0f77791`](https://github.com/aubiosel-wq/k12mathGame/commit/0f77791f4bc36a81ef018797bb91fed43952be8d)。线上 7 个变更资产均与 `0f77791` 一致，均与本地 `661406f` 不同。 | **生产未通过，修复待发布。** |
| Agent 1 · Axiom Atlas | [线上](https://k12math-peach.vercel.app/) · [仓库](https://github.com/mkey1588-glitch/k12math) | [`56451fc`](https://github.com/mkey1588-glitch/k12math/commit/56451fc95ee30219451e6a0062e9684030af9546) 重建的入口 JS、3D 公共 JS 和 CSS 与生产逐字节一致。[Vercel 部署](https://vercel.com/mkey1588-glitchs-projects/k12math/9CBKAZtnGPpYArZo9SGLWD9ivYHL) | **通过。** 数学题组的无障碍朗读仍有独立问题。 |
| Agent 2 · NUMINA | [线上](https://k12math-orchcarbonhigh.vercel.app/) · [仓库](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh) | [`cab4a67`](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/commit/cab4a672db4ada2778b68d0ccc177be53739e01d) 重建的入口 JS 与 CSS 均和生产逐字节一致。[Vercel 部署](https://vercel.com/mkey1588-glitchs-projects/k12math-orchcarbonhigh/H3LUbS2Xs2Jffspqs17nu7PtpgJJ) | **功能验收通过，工程验收部分通过。** 模式不会串改，跨页学习进度仍可覆盖。 |

### Mathlands 移动导航与接力焦点

| 验收项 | 生产复现与本地证据 |
| --- | --- |
| 收起移动侧栏 | **生产失败。** 390×844 打开 Numberwood，侧栏保持关闭。从页面起点按 Tab，顺序为 `Skip to content → Mathlands home → World Map`，后两项的右边界约为 −21 px。本地新用例检查了正反 Tab、打开后可达、Escape 回到 `Open navigation` 和桌面响应式导航。 |
| Nell 对话焦点 | **生产失败。** 打开接力第一站，激活 `Visit Nell`，对话出现后按 Escape，焦点落到 Numberwood 的 `CANVAS`。本地新用例覆盖横幅启动、Escape、关闭按钮、场景启动，以及提交并重绘横幅后的焦点恢复。 |
| Orin 提交 | **生产首屏可达性失败。** 已带来第四站材料时，在 1280×800 从 `Visit Orin` 打开对话，提交按钮顶边约 764.3 px，对话框底边为 764 px，初始需滚动。生产已确认此障碍，四种提交组合和单次奖励由本地用例覆盖。 |

**发布差异与测试状态。** `git ls-remote` 返回 `0f77791`，本地 `main` 的 `661406fd92e3e05ef81b9083157bf821a9c0bf92` 比远端领先一提交。Vercel 的 `game.js`、`relay-atlas.js`、`relay-atlas.css`、`relay-encounters.js`、`numberwood-engine.js`、`numberwood.js`、`highlands.js` 七项均匹配 `0f77791`。本地 Node 65 项通过，新增 Chrome 用例以单 worker 独立复跑，6 项通过并正常退出。独立全量 Chrome 运行输出了 22 个通过标记，随后卡在收尾，缺最终退出摘要。主会话另记录同一提交的完整 22 项通过并正常退出。 [第一站](https://k12mathgame.vercel.app/#realm/1/relay) · [第四站](https://k12mathgame.vercel.app/#realm/4/relay) · [本地六个新增浏览器用例](https://github.com/aubiosel-wq/k12mathGame/blob/661406f/tests/navigation-relay.spec.cjs)

### Axiom Atlas 三选题与复习排程

| 验收项 | 复测结果 |
| --- | --- |
| 390 px 三选题及键盘作答 | **生产通过。** 打开 `g3-fraceq`，在有一颗课星的测试档进入第二级 Quest，行进到比较 `3/5` 和 `3/6` 的三选题。三个选项右边界均为 355 px，页面宽度和滚动宽度均为 390 px。Tab 到第三项 `They are equal` 后按 Enter，页面正确显示答错反馈。 |
| 四选题、排序与桌面 | **通过。** 生产四选题全部在 390 px 内，生产桌面 1280 px 下三选题同排。排序题的窄屏边界由固定题型的本地浏览器用例验证。 |
| 异常 ReviewState 导入 | **通过。** 合成档包含缺少 `n`、步数 `9` 且没有有效到期时间、非法时间值，以及一条有效旧排程。生产通过 `Use a save code` 导入后显示 7 星、2 徽章和 3 个待复习概念。本地浏览器用例逐项检查时间、步数、XP、徽章及学习证据。 |
| 答对、重载与有效旧排程 | **通过。** 在生产 Review Orbit 用键盘答对修复后的 `1/3` 数轴题，显示 `Mastered`。刷新后待复习数从 3 降为 2。本地用例确认新到期时间有限且在未来，原本有效的到期时钟课仍保留。 |
| 工程回归 | **通过。** Node 24 下独立复跑 `npm run ci`，课程 QA 零错误，1,660 个单测和构建通过。独立 Chrome 定向复测 28 项通过，覆盖移动、排程、存档码、迁移、掌握和术语。生产复测直接检查了实际选项边界。 |

**剩余问题。** 同一次生产 Review Orbit 中，数轴题组的无障碍名称为 `Place 1 3 on the number line`，滑块本身已能表达 `one over three`。应修正题组可访问名称，保留数学显示与控件读数。 [线上分数课](https://k12math-peach.vercel.app/?lesson=g3-fraceq) · [移动端测试](https://github.com/mkey1588-glitch/k12math/blob/56451fc95ee30219451e6a0062e9684030af9546/e2e/mobile.spec.ts) · [排程测试](https://github.com/mkey1588-glitch/k12math/blob/56451fc95ee30219451e6a0062e9684030af9546/e2e/schedules.spec.ts) · [同提交的 5 个 CI 任务](https://github.com/mkey1588-glitch/k12math/actions/runs/46411443053)

### NUMINA 数学反馈、题面与跨页保存

| 验收项 | 复测结果 |
| --- | --- |
| 误差与实际判定 | **生产通过。** 在分数 Game Arena，Mission 2 默认 `0.375 L` 对 `0.75 L` 显示 `50.0% relative error`，Mission 3 默认 `0.52 L` 对 `0.85 L` 显示 `38.8% relative error`，两例提交均被拒。Mission 2 改为六个八分之一后显示零误差并通过。线性方程 Mission 2 以零差值为目标，默认值 −9 显示 `9 kg gap absolute error`。 |
| 三维扫掠与二维回归 | **生产通过。** 旋转体初始滑杆、题面和模型均为 `280°`，等式含 `280/360`，结果 24.08。按 End 改为 `360°`，结果 30.96。切到 2D Lab，`b=3` 仍显示精确积分 4.65。 |
| 分数首关提前给答案 | **生产通过。** 初始题面及无障碍树显示 `2/3 cup` 和 `1/6-cup scoops`，未显示四勺答案。提交 4 勺正确，之后反馈才给出 `4/6 = 2/3`。 |
| 跨页模式与分享 | **生产通过。** 两标签页同源，B 打开分数 Lab，A 从 Free Explore 切到 Campaign。B 随即退出锁定的 Lab，并提示先学位值。B 再开图鉴，A 刷新后仍为 Campaign。显式切回 Free Explore 后可重新进入分数 Lab。两种旧 `mode` 参数均未改动现有模式，新链接实测剪贴板仅含 `topic` 与 `step`。 |
| 工程回归 | **部分通过。** 固定提交 `npm test` 和 `npm run build` 均通过，包含数值、URL、序列化与模式规则断言。仓库中未找到本轮要求的双标签页浏览器自动化用例。上述双页结果来自本次生产实测。 |

**新问题，跨页学习进度可相互覆盖。** 使用同一浏览器的一个测试档，在 Free Explore 下先分别打开 A 页的位值 2D Lab 和 B 页的分数 2D Lab，两页都留在课程中。从 0 XP 开始，在 A 点击 `Record Lab Exploration` 得 15 XP，再在未刷新的 B 同样记录分数 Lab。B 自己只显示 15 XP。刷新 A，原位值 Lab 重新出现可领取按钮，总数仍为 15 XP。两个不同参与记录应同时保留，总数应为 30 XP。当前普通保存写入整个学习状态，模式单独保护后，进度写入仍可能使用旧状态。另已在线复现按右方向键时四维标签仍停在原位。 [位值 2D Lab](https://k12math-orchcarbonhigh.vercel.app/?topic=k2-counting-place-value&step=lab2d) · [分数 2D Lab](https://k12math-orchcarbonhigh.vercel.app/?topic=g35-fractions-decimals&step=lab2d) · [普通保存源码](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/blob/cab4a672db4ada2778b68d0ccc177be53739e01d/src/state/useGameStore.ts#L693-L704)

**横评更新。** Mathlands 仍有最连贯的冒险主线，本轮差距主要在发布。Axiom Atlas 的学习记录与工程回归证据最完整，本轮新增修复均已验证。NUMINA 的实验数学反馈已达到本轮用例目标，当前影响最大的遗留风险是并行学习时丢进度。窄屏为浏览器仿真，题组朗读问题根据无障碍树判断，未采集真实读屏器音频。

## 2026 年 11 月 30 日复核记录

### 当时的结论

2026 年 11 月 30 日，日本时间。**Mathlands 的等值分数和 Axiom Atlas 的掌握术语通过本轮功能验收。NUMINA 的单标签页分享链接通过，多标签页保存模式部分通过。** 三个 Vercel 生产入口抽查的 14 个核心文件，均与对应提交的源码或可复现构建逐字节一致。

| 版本 | 线上与仓库 | 生产版本核对 | 结果 |
| --- | --- | --- | --- |
| Codex 主会话 · Mathlands | [线上](https://k12mathgame.vercel.app/) · [仓库](https://github.com/aubiosel-wq/k12mathGame) | [`0f77791`](https://github.com/aubiosel-wq/k12mathGame/commit/0f77791f4bc36a81ef018797bb91fed43952be8d)，HTML、6 个 JS 和 2 个 CSS 一致 | 开放题、指定形式及独立证据通过。一项旧键盘用例在并行测试中超时，单独重跑通过。 |
| Agent 1 · Axiom Atlas | [线上](https://k12math-peach.vercel.app/) · [仓库](https://github.com/mkey1588-glitch/k12math) | [`5b83108`](https://github.com/mkey1588-glitch/k12math/commit/5b831083172b2aa8de3589d17abaaf933e08f5db)，入口 JS、3D 公共 JS 和 CSS 一致。[Vercel 部署](https://vercel.com/mkey1588-glitchs-projects/k12math/74KD5BUsTejqZ6KL4KWTSVAXMEaY) | 星数、掌握术语、Boss 边界、到期复习通过。数轴题组的分数无障碍名称仍有缺口。 |
| Agent 2 · NUMINA | [线上](https://k12math-orchcarbonhigh.vercel.app/) · [仓库](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh) | [`efe2e64`](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/commit/efe2e6486c0d9008b960e87e84400561be085e41)，入口 JS 和 CSS 一致。[Vercel 部署](https://vercel.com/mkey1588-glitchs-projects/k12math-orchcarbonhigh/4tKiohUWfeDXwVKRkeSKyTbhNY92) | 旧链接、门禁、前进后退和新链接格式通过。旧标签页仍可在普通导航时覆盖保存的模式。 |

### Mathlands 等值分数

| 验收项 | 复测步骤与结果 |
| --- | --- |
| 开放题按数值 · 通过 | 在线以 0 XP 打开 [The First Fraction Ferry](https://k12mathgame.vercel.app/#lesson/3-fractions)。选 4 等份，将标记放在第 3 格，提交 `6/8`。进入 `Try on your own`，坡道题提交 `10/12`，显示正确值 `5/6`。选择 `Try a new problem`，手串题提交 `4/10`，显示正确值 `2/5`。Node 回归同样验证原本的 `5/6` 和 `2/5` 都被接受。 |
| 无效输入 · 通过 | 在线进入下一道 4/7 小艇题，分母输入 `0` 后尝试提交，浏览器提示分母至少为 1。改填 `3/7`，页面继续停留本题并提示检查是否表示同一部分。 |
| 指定形式 · 通过 | 打开 [The Common Landing](https://k12mathgame.vercel.app/#lesson/4-equivalent)，选 `Use twelfths` 和 `A is greater`。提交 `3/4` 时，反馈确认数量正确并要求分母为 12。提交 `9/12` 后进入下一阶段。 |
| 独立证据及奖励 · 通过 | 首次无提示用 `10/12` 答坡道题，显示 `Independently demonstrated` 并获得 50 XP。首次无提示用 `4/10` 答手串题并刷新，总 XP 仍为 50，独立证据保留。另用非等值答案失败后改答等值，页面只认可本次练习。提示及重开旧档分支由自动测试覆盖。 |

**回归与剩余问题。** 65 个 Node 测试通过，分数课与两条独立海岛航线的 7 个重点浏览器用例以单 worker 全部通过。全量 Chrome 套件初跑 15/16，唯一失败是 390 px 同分母加减课在按 Enter 打开技能树时超过 7 秒。将该用例单独以 `--workers=1` 重跑，3.8 秒内通过。等值分数复测未见遗留功能问题，并行套件仍有波动证据。 [分数判定源码](https://github.com/aubiosel-wq/k12mathGame/blob/0f77791f4bc36a81ef018797bb91fed43952be8d/dist/fraction-rail.js#L78-L120) · [手串端到端用例](https://github.com/aubiosel-wq/k12mathGame/blob/0f77791f4bc36a81ef018797bb91fed43952be8d/tests/fraction-lessons.spec.cjs#L50-L81) · [超时用例](https://github.com/aubiosel-wq/k12mathGame/blob/0f77791f4bc36a81ef018797bb91fed43952be8d/tests/fraction-arithmetic.spec.cjs#L64-L87)

### Axiom Atlas 星数与掌握术语

| 验收项 | 复测步骤与结果 |
| --- | --- |
| 获星与已练习 · 通过 | 导入合成 Grade 3 测试档，从 Array Archipelago 打开 Fractions on the Number Line。图例显示 `star earned`，该待复习星的无障碍名称为 `star earned, fading: review it`，概念学习记录显示 `Practiced · review due`。单星档与课程、档案的对应名称另有自动测试。 |
| Boss 条件与边界 · 通过 | 通过 `Use a save code` 分别导入 10 与 11 个获星概念的 Grade 3 合成档。10/18 显示需 11 个概念且还差 1 个；11/18 显示 `Boss ready`，点击确实进入 Gearmaw。源码和单测也覆盖分班推定已知与自由漫游。 |
| 到期复习与进度分离 · 通过 | 在 11 个获星概念档进入 Review Orbit，首次无提示用键盘把点放到 `5/8`。反馈和档案均显示 `Mastered`，已掌握计数为 1，总星仍为 11。返回地图，Gearmaw 仍显示 `Boss ready`。 |
| 工程回归 · 通过 | 在官方 Node 24.22.3 独立运行 `npm run ci`，课程数据 QA 零错误、1,651 个单测通过，构建通过。GitHub 上相同 SHA 的 5 个 CI 任务全部通过，包含桌面、平板、手机浏览器用例和交互控件遍历。 |

**剩余问题。** Review Orbit 的数轴题组在无障碍树中仍显示 `Place 5 8 on the number line`，滑块名称则能读出 `one over eight`。复现时进入到期的分数数轴复习并检查题组的 accessible name。生产复核使用由项目保存格式生成的合成档，重复运行可使用仓库 `wording.spec.ts` 的 10/18、11/18 与到期复习数据。 [验收用例和测试档](https://github.com/mkey1588-glitch/k12math/blob/5b831083172b2aa8de3589d17abaaf933e08f5db/e2e/wording.spec.ts) · [Boss 门槛源码](https://github.com/mkey1588-glitch/k12math/blob/5b831083172b2aa8de3589d17abaaf933e08f5db/src/game/progression.ts#L175-L222) · [本提交 CI](https://github.com/mkey1588-glitch/k12math/actions/runs/46373878981)

### NUMINA 分享链接与战役模式

| 验收项 | 复测步骤与结果 |
| --- | --- |
| 旧链接与锁定提示 · 通过 | 在单标签页启用 Campaign Lock，用尚未解锁分数的档案打开[带有 `mode=free` 的旧链接](https://k12math-orchcarbonhigh.vercel.app/?topic=g35-fractions-decimals&step=lab2d&mode=free)。模式仍为 Campaign，分数 Lab 未打开，页面显示 `Start Next Prerequisite: Counting, Subitizing & Base-10 Place Value`。刷新及访问裸首页后，Campaign 保留。 |
| 可用主题及反向旧参数 · 通过 | Campaign 下打开[位值 Lab](https://k12math-orchcarbonhigh.vercel.app/?topic=k2-counting-place-value&step=lab2d)，2D Animation Lab 选中。显式切回 Free Explore，打开[带有 `mode=campaign` 的分数旧链接](https://k12math-orchcarbonhigh.vercel.app/?topic=g35-fractions-decimals&step=lab2d&mode=campaign)，仍为 Free Explore 并进入分数 2D Lab。 |
| 新分享地址 · 通过 | 在分数 2D Lab 点击 `Share Link`，实际复制到剪贴板的是 `https://k12math-orchcarbonhigh.vercel.app/?topic=g35-fractions-decimals&step=lab2d`，仅含 `topic` 和 `step`。 |
| 历史与持久化 · 部分通过 | 单标签页中，从自由探索的分数课显式切换到 Campaign，前进后退均保持 Campaign 并继续锁定分数课。旧档与新档默认值由独立运行的 `npm test` 覆盖。双标签页仍存在下面的覆盖问题。 |
| 工程回归 · 部分通过 | 在固定提交独立运行 `npm test` 与 `npm run build` 均通过。URL 与持久化规则有数据层自动断言。生产浏览器流程由本次手工复现，仓库未发现可以重复执行的浏览器回归脚本。 |

**剩余问题和复现步骤。** 同一浏览器的标签页 A 打开 NUMINA 并设为 Free Explore。标签页 B 打开[分数 2D Lab](https://k12math-orchcarbonhigh.vercel.app/?topic=g35-fractions-decimals&step=lab2d)。回 A 显式切成 Campaign Lock，确认 A 已锁定。回 B 只点 `1. Learn & Scenarios`，随后刷新 A。实测 A 变回 Free Explore。这次覆盖发生在普通步骤导航期间。源码在任意状态更新后写入整个存档，旧页保留的模式因此一并写回。此分支需要以两个同源标签页纳入浏览器回归。 [存档写入源码](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/blob/efe2e6486c0d9008b960e87e84400561be085e41/src/state/useGameStore.ts#L613-L634) · [URL 数据测试](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/blob/efe2e6486c0d9008b960e87e84400561be085e41/scripts/verifyGraph.mjs#L292-L455)

## 上轮横评基线

以下为上一轮对应提交的比较。每个版本的最新状态以本轮复核为准。

Mathlands 最适合展示数学如何推动一场完整冒险。Axiom Atlas 的长期学习证据最充分，已能把订正、次日复习和掌握记录连起来。NUMINA 最适合用作交互实验室，分数和积分的代表性模型已通过数值复核。上一轮报告将**等值答案误判、掌握术语不一致、分享链接静默切换战役模式**列为三版的首要问题。

### 上轮线上入口与版本

| 版本 | 线上入口 | GitHub 仓库 | 审阅提交 | 发布证据 |
| --- | --- | --- | --- | --- |
| Codex 主会话 · Mathlands | [Vercel](https://k12mathgame.vercel.app/) · [星光接力](https://k12mathgame.vercel.app/#relay) | [aubiosel-wq/k12mathGame](https://github.com/aubiosel-wq/k12mathGame) | [`21731b1`](https://github.com/aubiosel-wq/k12mathGame/commit/21731b1e9f860b7f39f234eb92e62ba98a254f37) | 生产首页 HTML 和 5 个核心脚本与审阅提交逐字节一致。 |
| Agent 1 · Axiom Atlas | [Vercel](https://k12math-peach.vercel.app/) | [mkey1588-glitch/k12math](https://github.com/mkey1588-glitch/k12math) | [`79c1cdc`](https://github.com/mkey1588-glitch/k12math/commit/79c1cdc2dd0d0e1c8e8e1faa0a2147f8d72545a3) | 生产入口 JS、3D 公共 JS 和 CSS 与该提交的本地构建逐字节一致。[Vercel 部署记录](https://vercel.com/mkey1588-glitchs-projects/k12math/CdYnjJRBtfZiGJVWcA4XQSgKRshV) |
| Agent 2 · NUMINA | [Vercel](https://k12math-orchcarbonhigh.vercel.app/) | [mkey1588-glitch/k12math_OrchCarbonHigh](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh) | [`34e11aa`](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/commit/34e11aad089d21881ca5b70007332a57f47179bb) | 生产 JS 和 CSS 与该提交的本地构建逐字节一致。[Vercel 部署记录](https://vercel.com/mkey1588-glitchs-projects/k12math-orchcarbonhigh/CPEoJraoRdhwkvHu3Ny2obDyxSot) |

### 统一比较

三个版本都在线抽查了小学分数，再按各自上一轮验收范围测试代表性的错误反馈、进度恢复和键盘操作。课程条目按各项目自身粒度列出。复核覆盖产品行为及工程证据，完整课标对照、学生学习增益、真实触屏和读屏器效果仍待验证。

| 比较维度 | Mathlands | Axiom Atlas | NUMINA |
| --- | --- | --- | --- |
| 课程与依赖 | 132 课，8 节分数相关课程接入新模型和证据记录。技能树可追踪前置、后继和关联。 | 203 概念，年级目录、分班、先修图和复习入口最完整。修订后的可操作订正覆盖数轴与时钟。 | 24 个综合主题，42 条先修边、10 条跨学段桥接。图谱能从积分回溯 17 个祖先。 |
| 分数的数学操作 | 固定整根木轨，联动长度、数轴和符号。学生能重分割、订正，再做换情境的迁移题。 | 在数轴上作答，系统保留错点，让学生重新操作，再安排一道同构新题。 | 分数条、披萨、数轴和百格表适合比较表示。三个探究均可操作，预设也能完成“输入已验证”。 |
| 进度代表什么 | 区分接触、练习和当次独立迁移。接力完成仅记录练习。 | XP 和星负责单局奖励，答题证据与到期复习决定长期掌握。 | 参与、挑战与掌握星分开。位值任务三关通过才授星并解锁后续。 |
| 游戏体验 | 两种灯型、六站连续交接、结局场景随成果和天气变化。叙事与数学操作结合最紧。 | 星图、短局、连击、复习轨道构成清楚的长期循环。首次推荐和续学能直接进入课程。 | 四种教学入口和可旋转的 3D 工作台凸显数学变量变化。任务更适合短时主题探索。 |
| 键盘与窄屏 | 本地 390 px Chrome 跑通两种灯型，线上答题反馈获得焦点并播报。 | 线上 390×844 可操作数轴与进入订正。部分分数题组仍被读成分开的数字。 | 分数 Lab 窄屏无横向溢出，A/B 滑条有独立名称。四维标签组的方向键切换仍有缺口。 |

### Mathlands 上轮复核

- **基础分数与迁移通过。** 在线把 48 cm 木轨四等分，在第三格填 `4/3` 时，反馈指出两个计数颠倒。用提示控件改为 `3/4` 后，换成六格坡道题，首次无提示答 `5/6`，技能树显示 `Independently demonstrated`。四年级重分割实测 `3/4 → 6/8`，标记仍是 36 cm。 [基础分数](https://k12mathgame.vercel.app/#lesson/3-fractions) · [等值分数](https://k12mathgame.vercel.app/#lesson/4-equivalent)
- **课程与接力双向连通。** Dragonfly 的 16 颗石头对应 48 cm 木轨。Fraction Isles 提交 10 cm 时提示四段会剩下 8 cm。经提示进入分数课，教学模型使用同一 48 cm 整体。返回和刷新后重新与 Neri 对话均恢复 10 cm 草稿，改为 12 cm 后过关。新增 Sample Bench 在线记录五条测量，读图得到 `18/8`，均分时接受 `9/20`。 [接力](https://k12mathgame.vercel.app/#relay) · [线图课](https://k12mathgame.vercel.app/#lesson/5-plots)
- **主要剩余问题是开放题的等值评分。** 基础分数课完成迁移后点 `Try a new problem`，手串题问“五格中填了两格”的比例。题面未限定表示，线上提交 `4/10` 被判错，`2/5` 被接受。本地状态机也复现 `10/12` 与 `5/6` 的同类差异。建议开放比例题采用数值等价判定，要求特定单位的题则在题面明确单位。部署切换还有一项边界，旧 ChatGPT Sites 与 Vercel 各自保存浏览器进度，仓库的旧档兼容测试覆盖的是同源数据。 [评分源码](https://github.com/aubiosel-wq/k12mathGame/blob/21731b1e9f860b7f39f234eb92e62ba98a254f37/dist/fraction-rail.js#L607-L629)
- **工程证据。** 复跑 `node --test tests/*.test.cjs` 得 57 项通过。用仓库 Playwright 配置和本机 Chrome 复跑 13 项通过，覆盖两种灯型到底、草稿恢复、旧档与新分数交互。窄屏为仿真视口。 [测试说明](https://github.com/aubiosel-wq/k12mathGame/blob/21731b1e9f860b7f39f234eb92e62ba98a254f37/tests/README.md)

### Axiom Atlas 上轮复核

- **首课、订正和续学通过。** 新 Grade 3 档案跳过分班后，只突出一门有解释的首课。另从搜索进三年级数轴课，实测一次错误引出等分诊断，另一次引出计数诊断。两次都保留原答案、进入实际数轴操作，再给不同分母与情境的独立再试。原局 `4/6`、一星、93 XP，两道再试答对后为 `Practiced · review tomorrow`，档案 `Mastered 0`。刷新可通过 Resume 返回。第二题型时钟的订正由 CI 覆盖。 [数轴用例](https://github.com/mkey1588-glitch/k12math/blob/79c1cdc2dd0d0e1c8e8e1faa0a2147f8d72545a3/e2e/mastery-loop.spec.ts#L94-L120) · [时钟用例](https://github.com/mkey1588-glitch/k12math/blob/79c1cdc2dd0d0e1c8e8e1faa0a2147f8d72545a3/e2e/mastery-loop.spec.ts#L222-L245)
- **真实旧档复习通过。** 上一轮浏览器测试档迁移后保留一星、93 XP、两枚徽章，此前的 `Mastered` 修正为 `Practiced · review due · earlier progress`。在生产站实际完成到期复习，两题独立答对后晋升 `Mastered 1`。新档满条件的延时晋升另有模拟时钟测试。 [掌握规则](https://github.com/mkey1588-glitch/k12math/blob/79c1cdc2dd0d0e1c8e8e1faa0a2147f8d72545a3/docs/MASTERY.md#L32-L65) · [延时测试](https://github.com/mkey1588-glitch/k12math/blob/79c1cdc2dd0d0e1c8e8e1faa0a2147f8d72545a3/e2e/mastery-loop.spec.ts#L122-L142)
- **主要剩余问题是同一个词指向两套进度。** 档案已区分游戏星与掌握，图谱图例仍把星圈描述为 `mastered`，Boss 显示 `60% mastery`，门槛实际按游戏星计算。另在已有 Grade 3 进度的档案里完成分班，诊断建议约 Grade 1，回地图后主卡仍突出原三年级进度。数轴滑块已有 `one over four`，题组标题仍可被读成 `Place 2 4`。 [图谱图例](https://github.com/mkey1588-glitch/k12math/blob/79c1cdc2dd0d0e1c8e8e1faa0a2147f8d72545a3/src/screens/atlas.ts#L60-L66) · [Boss 门槛](https://github.com/mkey1588-glitch/k12math/blob/79c1cdc2dd0d0e1c8e8e1faa0a2147f8d72545a3/src/screens/atlas.ts#L120-L139)
- **工程证据。** HEAD 在 Node 24 的 GitHub Actions 五个任务通过，包含类型、课程数据 QA、单元测试、构建、桌面／平板／手机端到端用例和交互控件遍历。本地独立构建、课程数据 QA 均通过。额外使用 Node 22.17.0 运行单测，1,641 项通过、1 项失败。无障碍标签 `plainLabel('★ 3')` 在 Unicode 16 运行时返回 `3`，在本机 Node 24 的 Unicode 17 运行时直接复测返回 `★ 3`。这项差异影响跨运行时的可复现性。 [GitHub Actions](https://github.com/mkey1588-glitch/k12math/actions/runs/46263857798) · [失败断言](https://github.com/mkey1588-glitch/k12math/blob/79c1cdc2dd0d0e1c8e8e1faa0a2147f8d72545a3/tests/a11y.test.ts#L74-L81) · [标签清理源码](https://github.com/mkey1588-glitch/k12math/blob/79c1cdc2dd0d0e1c8e8e1faa0a2147f8d72545a3/src/core/words.ts#L11-L16)

### NUMINA 上轮复核

- **数学一致性通过。** 实测三个分数探究 `1/2 = 2/4`、`1/3 + 1/4 = 7/12`、`4/10 = 40/100 > 35/100`。积分 Lab 讲义现用 `f(x) = 0.35x² + 0.5`。取 `b=3, n=6`，左端点、中点、右端点和梯形法依次显示 3.9063、4.6281、5.4813、4.6937，精确值 4.65。取 `b=0` 时各结果为零。三次点击分数预设也能得到 `3/3 Verified by Inputs`，此计数适合表示设定过实验条件。 [分数 Lab](https://k12math-orchcarbonhigh.vercel.app/?topic=g35-fractions-decimals&step=lab2d) · [积分 Lab](https://k12math-orchcarbonhigh.vercel.app/?topic=g912-integrals-ftc&step=lab2d)
- **掌握、恢复和门禁大部分通过。** 分数课自签三项参与只加 45 XP，主题掌握仍是零星，重复签到无额外奖励。键盘通过位值任务 47、62、235，第三关才授星并解锁加减课。过关记录和所选页面可刷新恢复，局部滑杆值会重置。旧档保留 XP 并清理缺少证据的旧掌握星。图鉴、依赖图、3D 图、课内桥接和普通深链实测都能提示待完成的先修。 [位值 Lab](https://k12math-orchcarbonhigh.vercel.app/?topic=k2-counting-place-value&step=lab2d) · [状态源码](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/blob/34e11aad089d21881ca5b70007332a57f47179bb/src/state/useGameStore.ts)
- **主要剩余问题是共享链接改变本机模式。** 先打开 Campaign Lock，再访问应用生成且带 `mode=free` 的分数链接，浏览器直接进入未解锁课程，并把模式保存为 Free Explore。回到裸首页时仍然是自由模式。若战役代表持续的学习约束，模式变化应由明确操作触发。另有标签组件标为 `tab`，实测右箭头未切换，且缺少关联的 `tabpanel`。 [复现链接](https://k12math-orchcarbonhigh.vercel.app/?topic=g35-fractions-decimals&step=lab2d&mode=free) · [模式源码](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/blob/34e11aad089d21881ca5b70007332a57f47179bb/src/state/useGameStore.ts#L403-L434) · [标签源码](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/blob/34e11aad089d21881ca5b70007332a57f47179bb/src/components/arena/ConceptArena.tsx#L211-L242)
- **工程证据。** 在暂存目录用锁文件安装依赖，使用官方 Node 22.17.0 复跑 `npm test` 和 `npm run build`，均通过。数据测试覆盖 24 节点、52 条边、无环、数学模型、奖励去重、门禁和迁移。生产构建仍给出主 JS 块约 1.22 MB、gzip 约 345 kB 的体积提醒。该数据套件与上文的手工端到端验证是两组证据。 [测试脚本](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/blob/34e11aad089d21881ca5b70007332a57f47179bb/scripts/verifyGraph.mjs)

### 上轮的独立评测提示词

```text
Independently audit these three K–12 math games using their live deployments and repositories.

- Mathlands — https://k12mathgame.vercel.app/ | https://github.com/aubiosel-wq/k12mathGame
- Axiom Atlas — https://k12math-peach.vercel.app/ | https://github.com/mkey1588-glitch/k12math
- NUMINA — https://k12math-orchcarbonhigh.vercel.app/ | https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh

Use fresh profiles. Test fractions in all three, including a wrong answer, feedback, an unaided retry or transfer where available, and progress after reload. Also test Mathlands’ Starlight Relay, Axiom Atlas’s placement and mastery review, and NUMINA’s integration lab and campaign access through shared links. Check keyboard use and a 390 px viewport. Compare mathematical correctness, teaching quality, game design, curriculum navigation, accessibility, and release quality. Report the tested revision, reproducible findings, evidence links, and verification limits. Distinguish live observations from source and CI evidence. Keep all repositories and deployments read-only.
```
