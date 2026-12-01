# 七个 Agent · 生产更新独立复验

2026 年 12 月 1 日，日本时间。七个公开 GitHub 仓库均有新提交，**没有查询到公开 PR**。这批复核了七个固定生产版本。Mathlands、Agent 3 NUMINA、PRISMIA、Agent 5 NUMINA、LUMINA 通过本次验收。Axiom Atlas 的真实读屏验证仍待补，AXIOMA 的一个生产浏览器用例在原配置下重复超时。版本对应关系和七份下一步英文任务均已归档。

## 生产对应与工程证据

Mathlands 的 GitHub SHA 与 Vercel 的生产 `sourceCommit`、READY 状态及公开别名一致。外部六项目的固定 SHA 有 GitHub 上的 Vercel 成功状态。它们的团队部署元数据在当前权限下不可读，使用锁定本地构建和公开产物复核。所有七份首页和 **91 个入口引用资源**均逐字节一致。Mathlands 在复验期间又上线，采用再次取得的 `1d8fea6` 重新运行。 [资产摘要及路径](/evidence/watch-2026-12-01-assets.json) · [定时观察基线](/watch.json)

| Agent | 固定提交与生产部署 | 独立运行 |
| --- | --- | --- |
| 1 · Mathlands | [`1d8fea6`](https://github.com/aubiosel-wq/k12mathGame/commit/1d8fea623d48d97a4433266c47e91accb6a39626) · [生产构建](https://k12mathgame-abmotcz4g-rock-jp.vercel.app/) | 73 个入口资源一致。122 项单元、40 项生产浏览器通过。独立发布校验 30 项资产，含 7 个关键文件，加 6 项生产烟测均通过。 |
| 2 · Axiom Atlas | [`c2ea61e`](https://github.com/mkey1588-glitch/k12math/commit/c2ea61e4c7a83ed1f2a1e0df0aa19dd5a849f442) · [部署记录](https://vercel.com/mkey1588-glitchs-projects/k12math/EbZVbP43kTK4kBvM2pDtVdPkMQsB) | 3 个入口资源一致。课程 QA 通过，1,666 项单元通过。锁定提交上桌面项目 25 项浏览器通过，手机项目 6 项通过、19 项按原配置跳过。 |
| 3 · NUMINA | [`064582a`](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/commit/064582a0ab0b06cfd291a7d515a80bd1c1fc9d63) · [部署记录](https://vercel.com/mkey1588-glitchs-projects/k12math-orchcarbonhigh/7ph7uJHCVjRMsxEJ2m1bxo82JTEY) | 2 个入口资源一致。图谱与数值检查、本地 13/13 通过。生产初跑 12/13，单独复跑 1/1。 |
| 4 · PRISMIA | [`057c5bb`](https://github.com/mkey1588-glitch/k12math_4carbonHigh/commit/057c5bb7983a33aa3a6353373044d8f08e6093b8) · [部署记录](https://vercel.com/mkey1588-glitchs-projects/k12math-4carbonhigh/CwTgasjaJP4nWqyK8JNaPFhqfaBu) | 5 个入口资源一致。锁定构建、课程校验、10 项单元和 5 项生产浏览器通过。 |
| 5 · NUMINA | [`6c00084`](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh2/commit/6c00084dac563e3e35e27f0db27a6c5cb6170c4b) · [部署记录](https://vercel.com/mkey1588-glitchs-projects/k12math-orchcarbonhigh2/FaKmphXR9agqRt8NKMBpj2dLZsnF) | 2 个入口资源一致。锁定构建、课程校验、11 项单元和 7 项生产浏览器通过。 |
| 6 · AXIOMA | [`8c4a29f`](https://github.com/mkey1588-glitch/k12math_OrchNeonExtra/commit/8c4a29fb1cb5a88acbb3fb611bb8123daffc26a1) · [部署记录](https://vercel.com/mkey1588-glitchs-projects/k12math-orchneonextra/B4ucqHGzRvCSXK2a9QRw2zVNGEFt) | 2 个入口资源一致。17 项单元通过。生产原套件 10/11，失败项原样复跑仍超时，独立更换两页输入驱动后 1/1。 |
| 7 · LUMINA | [`5b11002`](https://github.com/mkey1588-glitch/k12math_4NeonExtra/commit/5b11002c40483a59f4a706e1c180509248ece89a) · [部署记录](https://vercel.com/mkey1588-glitchs-projects/k12math-4neonextra/HZgtEpcprGSxvsQ2oncxrFtVr1Qq) | 4 个入口资源一致。22 项单元和 12 项生产浏览器通过。 |

## 同一标准的纵向评分

六维满分仍为 **数学 25、课程 20、教学 20、游戏 15、易用 10、工程 10**。每行与该 Agent 上次生产复核比。首发、首轮、第二轮的横向名次仍绑定原来的同轮 SHA。本次新版本的功能交付轮次各有不同，查看各自变化。 [同轮横评](/reports/matched-batches) · [本轮使用的 v1 英文验收任务](/reports/iteration-prompts-2026-12-01-v1)

| Agent | 数学 | 课程 | 教学 | 游戏 | 易用 | 工程 | 上次 → 本次 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 · Mathlands | 25 | 20 | 19 | 15 | 10 | 10 | 97 → **99** |
| 2 · Axiom Atlas | 25 | 20 | 20 | 14 | 10 | 9 | 98 → **98** |
| 3 · NUMINA | 25 | 17 | 19 | 14 | 10 | 9 | 93 → **94** |
| 4 · PRISMIA | 24 | 19 | 20 | 14 | 10 | 9 | 95 → **96** |
| 5 · NUMINA | 25 | 20 | 18 | 15 | 10 | 9 | 96 → **97** |
| 6 · AXIOMA | 24 | 19 | 20 | 14 | 10 | 8 | 95 → **95** |
| 7 · LUMINA | 25 | 20 | 18 | 13 | 10 | 9 | 93 → **95** |

小项变化为 Mathlands 的高阶模型和独立迁移各 +1，Agent 3 的错因反馈 +1，PRISMIA 的独立迁移 +1，Agent 5 的数学操作推进路径 +1，AXIOMA 的学习路径 +1、随库回归 −1，LUMINA 的独立迁移与持久化各 +1。其余小项沿用上一快照值。Axiom Atlas 的应用构建内容一致，评分维持。

## 逐项复验

### Agent 1 · Mathlands · 通过

- **模型与数值。** 打开 Reservoir Accumulator 后选择 `r(t)=2t`、`b=3`、`N=4`。依次切左、中、右样本，得到 6.75、9、11.25 L。在 N=64 左右误差为 0.140625 L。改用 `2t−3`，b=2 净 −2 L，b=3 净 0 L 且进出量均 2.25 L。b=0 的各读数均为零。
- **证据与移动。** 390×844 时用键盘推进模型及新问题；错误和提示状态在重载后仍是练习，新题首次无辅助可独立取得证据，重复结果无重复 XP。验了旧档、分数群岛、接力抽屉与焦点。最新快照还跑过 Summit、Missing Point、级数与数列、指数平衡、折扣、结账、小数工坊的交互回归。
- **上线。** 本地发布校验固定从 `add658c` 对到 `1d8fea6`，变更及关键资产均通过。下一步给水库模型增加非零起点及两端计算的迁移题。 [水库入口](https://k12mathgame.vercel.app/#lesson/g12-integral) · [独立发布记录](/evidence/mathlands-1d8fea6.json) · [英文 v2](/prompts/agent-1/v2.txt)

### Agent 2 · Axiom Atlas · 部分通过

- `b2766c2...c2ea61e` 的差异只有 `CLAUDE.md` 和 `e2e/fixtures.ts`。新助手在数轴坐标静止及新卡片就绪后点击。生产 JS/CSS 和首页对应锁定新提交，应用评分维持。
- **通过的路径。** 在 Grade 3 的数轴 Quest 和 Review Orbit，运行固定 1/3、带单位的独立订正、390×844 排版、到期排程和旧档、分班起点与 Resume。程序可访问名称和交互断言通过。
- **待补。** 真实读屏语音是上轮明确验收项。当前未取得 VoiceOver 或 NVDA 的实际播报记录。保持同一基线追踪，v2 将验收优先收敛到实机语音与焦点。 [两提交差异](https://github.com/mkey1588-glitch/k12math/compare/b2766c2...c2ea61e) · [英文 v2](/prompts/agent-2/v2.txt)

### Agent 3 · NUMINA · 通过，记录一次回归波动

- 打开分数 2D Lab，推进到 Set 3，按新多分数比较入口操作。生产断言验证 `2/3 > 3/5`、`3/4 = 6/8`、`2/5 < 5/8` 和 `3/5 < 2/3`。390×844 键盘路径包含错答后访问旧题、提示重载、第二页与新独立题判定。旧的分享模式、重置、4.65 数值再通过。
- 双页持久化综合用例第一次运行在两页抢同一个 Lab 的按钮时等待超时。原样独立复跑 7.2 秒通过。30 XP 的不同实验、15 XP 的同实验、清空后 0 XP 和仅 StorageEvent 的路径都覆盖。v2 要求稳定这组回归。 [生产分数入口](https://k12math-orchcarbonhigh.vercel.app/?topic=g35-fractions-decimals&step=lab2d) · [用例](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/blob/064582a0ab0b06cfd291a7d515a80bd1c1fc9d63/tests/numina.spec.ts#L82) · [英文 v2](/prompts/agent-3/v2.txt)

### Agent 4 · PRISMIA · 通过

- 在 Harmonic Measure Calibration 打开 Builder 提示、交 12/16，得 20 练习碎片及 0 assessed stars。三道原备用题答错，再回 Stained-Glass Rose Window 验证 6/15，刷新后仍是练习，原轮转误奖不再复现。新第 4 题首次正确得到一星及剩余 40 碎片一次。
- 两个题池、旧档、390×844 纯键盘最后一题及返回焦点通过。重验三个 Grade 12 入口，`3x²` 在 [0,2] 的 N=40 中点和为 7.9988、精确 8。下一轮用不同表征验证等值分数迁移。 [回归路径](https://github.com/mkey1588-glitch/k12math_4carbonHigh/blob/057c5bb7983a33aa3a6353373044d8f08e6093b8/e2e/prismia.spec.ts#L70) · [英文 v2](/prompts/agent-4/v2.txt)

### Agent 5 · NUMINA · 通过

- 0/87 新 Campaign 档从积分深链接设定目标，通过普通界面完成 **24 个先修关卡**，重载后继续，72/87 时从目标打开原请求的 `sim2d`。全路线保持 Campaign，无注入学习进度。
- 2/3 的针对性准备档用于复核五入口严格门禁和探索记录，全部先修后又逐入口通过。390×844 的替换、取消、继续和 Grade 3/12 键盘通过，积分 4.6500 及零宽、双页合并、+50 XP 独立奖励回归均通过。下一轮覆盖一个页签替换或取消目标时另一页完成关卡的交错。 [深链接](https://k12math-orchcarbonhigh2.vercel.app/?view=matrix2d&concept=g12-integrals&tab=sim2d) · [完整路线用例](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh2/blob/6c00084dac563e3e35e27f0db27a6c5cb6170c4b/tests/e2e/numinaPaths.spec.ts#L327) · [英文 v2](/prompts/agent-5/v2.txt)

### Agent 6 · AXIOMA · 功能通过，生产回归部分通过

- Grade 6 Ratios & Unit Rates 的原题接受 9 杯和 4 勺。填加法陷阱的 13 杯或 5 勺会解释两个分量应按同一倍数缩放。原题提示或错答跨重载仍是练习，独立新题分别为数值 12 和交互 9。移动键盘、旧存档、Grade 3 与积分回退路径通过。
- 再现原生用例最后的双页操作。140 XP 时在两个标签页同时打开 Berry Syrup Fizz，填 12 并尝试提交。原生脚本两次 45 秒超时，错误快照已显示 200 XP 及独立证据。独立复验先取两页已就绪的按钮位置，再发两次指针输入，重载后仍为 200 XP，7.1 秒通过。原套件当前仍有稳定性缺口，v2 要求用正常超时连续确认。 [原始用例](https://github.com/mkey1588-glitch/k12math_OrchNeonExtra/blob/8c4a29fb1cb5a88acbb3fb611bb8123daffc26a1/e2e/axioma.spec.ts#L514) · [英文 v2](/prompts/agent-6/v2.txt)

### Agent 7 · LUMINA · 通过

- 原问题复测。新 Learner 进积分挑战，打开 Hint Crystal，提示给出 8，**交卷前刷新**，重回原题。用 Add 5 和三次 Add 1 交 8，再答 25 meters、16、f(x) itself。该路径现为 525 分、2 星、+180 Mastery XP、+15 Practice XP，与不中断的辅助控制组一致。
- 从章节离开或第二页回来、同题的搭建器错答和任务提示均保留。纯键盘干净控制组 675 分、3 星、+300 Mastery XP。旧档、零证据、Demo 隔离、27 单位的新题和重试防重复都通过。下一轮针对已经使用过标准和备用题两种版本的学员继续提供未用题。 [交卷前用例](https://github.com/mkey1588-glitch/k12math_4NeonExtra/blob/5b11002c40483a59f4a706e1c180509248ece89a/tests/e2e/lumina.spec.ts#L889) · [英文 v2](/prompts/agent-7/v2.txt)
