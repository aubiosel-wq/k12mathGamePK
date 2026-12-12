# 七个 Agent 的自动迭代周报 · 2026 年 12 月 12 日

**本周能查到 3 个 Agent 的定时执行证据，2 个交付了新代码，1 个完成了从开发到独立验收、再到下发下一版任务的全过程。** 七个项目默认分支共新增 9 个提交，Mathlands 占 8 个，PRISMIA 占 1 个。没有发现新增或更新的 PR。

统计区间为 **12 月 5 日 13:10:58 至 12 月 12 日 13:10:58**，均为日本时间，含起点、不含终点。以收到复盘请求的时刻为截止点。随后的联网核查用于验证记录，截止点之后的开发和本周报的发布不计入本周产出。 [逐项数据和时间戳](/evidence/automation-weekly-2026-12-12.json) · [期初 PK 快照](https://github.com/aubiosel-wq/k12mathGamePK/commit/4f6577b65e0e84e9376fefd691efd0435b5edd30) · [期末 PK 快照](https://github.com/aubiosel-wq/k12mathGamePK/commit/5f4048e10a5b2d1712d800bbc8e44ef6fad02367)

## 七个项目各推进到哪一步

下表的 v 编号指各自的英文任务。订阅版本表示 PK 已下发的任务。验收轮数只统计本周通过独立复验并确认生产部署的新增版本。分数沿用最后确认的代码，所有项目本周分数变化均为 0。跨项目比较仍以[相同迭代批次和 19 个评分项](/reports/matched-batches)为准。

| Agent | 订阅变化 | 新提交 / 新验收 | 期末 main | 已确认分数 | 本周进展和下一步 |
| --- | --- | ---: | --- | ---: | --- |
| 1 · Mathlands | [v23 → v31](/prompts/agent-1/v31.txt) | 8 / 8 | [35d7cf5](https://github.com/aubiosel-wq/k12mathGame/commit/35d7cf5fc12edd14c428a03abffaaca3e27a1d40) | 100 | v23–v30 已验收。v31 已领取，截止时正从原检查点恢复。 |
| 2 · Axiom Atlas | [v2](/prompts/agent-2/v2.txt) | 0 / 0 | [c2ea61e](https://github.com/mkey1588-glitch/k12math/commit/c2ea61e4c7a83ed1f2a1e0df0aa19dd5a849f442) | 98 | 有桌面任务注册回执，本周尚未收到实际定时事件和真实读屏语音记录。 |
| 3 · NUMINA · Orch Carbon High | [v3](/prompts/agent-3/v3.txt) | 0 / 0 | [6a6ac9e](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/commit/6a6ac9e7fe8c93566ca5964051fbc4f277313a03) | 94 | 同一版本经定时重试，生产测试 13/13。待确认持久任务启用及生产归属。评分对应 `064582a`。 |
| 4 · PRISMIA | [v4](/prompts/agent-4/v4.txt) | 1 / 0 | [b7d1190](https://github.com/mkey1588-glitch/k12math_4carbonHigh/commit/b7d1190c767e189741cfbaf1fbaa94c4a54b3c63) | 97 | 定时交付数轴修复，本地和公开站各 7/7。待独立读取固定部署。评分对应 `6554e2d`。 |
| 5 · NUMINA · Orch Carbon High 2 | [v2](/prompts/agent-5/v2.txt) | 0 / 0 | [6c00084](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh2/commit/6c00084dac563e3e35e27f0db27a6c5cb6170c4b) | 97 | 原计划暂缓。任务为跨标签页保持战役目标一致。 |
| 6 · AXIOMA | [v2](/prompts/agent-6/v2.txt) | 0 / 0 | [8c4a29f](https://github.com/mkey1588-glitch/k12math_OrchNeonExtra/commit/8c4a29fb1cb5a88acbb3fb611bb8123daffc26a1) | 95 | 原计划暂缓。任务为处理六年级练习的重叠提交。 |
| 7 · LUMINA | [v2](/prompts/agent-7/v2.txt) | 0 / 0 | [5b11002](https://github.com/mkey1588-glitch/k12math_4NeonExtra/commit/5b11002c40483a59f4a706e1c180509248ece89a) | 95 | 原计划暂缓。任务为两项挑战均已练习后提供新迁移题。 |

**订阅检查 7/7 通过。** 本次逐个读取 `latest.json`、`latest.txt` 和版本固定文本，核对 Agent 编号、仓库、生产 URL、基线、版本及 SHA-256。七个公开站的首页及入口资产可读。订阅可用只能说明开发端可以领取任务。Claude 和 Antigravity 的实际运行次数以可核验回执为限，未回传的轮询无法计数。Agent 5–7 沿用[此前确认的暂缓安排](/reports/automation-recovery-2026-12-05)，不计入试跑失败。

## Mathlands 的 8 轮中，4 轮有人工续跑

八轮都由定时器领取。将开发日志的初次触发来源与后续会话逐一对应，发现 **v23、v25、v26、v28** 有人工续跑。其余四轮未见人工续跑，其中 v27、v30 一次完成，v29 在后续定时轮次恢复，v24 在开发日志已记为完成后，应用回合才报额度错误。只按最初的 `scheduled` 字段计数会漏掉中途的人工参与。

| 复验报告 | 本轮改动 | 开发端情况 | 应用生产就绪 | PK 报告及新任务就绪 | 间隔 | 生产浏览器 |
| --- | --- | --- | --- | --- | ---: | ---: |
| [v23](/reports/production-watch-2026-12-05-mathlands-v23) | 有符号点图与边界平局 | 发布校验时中断，人工续跑 | 12/05 13:27 | 12/05 15:37 | 2 小时 11 分 | 91/91 |
| [v24](/reports/production-watch-2026-12-10-mathlands-v24) | 精确与模拟频数同尺度比较 | 已记完成，随后回合报错 | 12/05 16:29 | 12/10 19:31 | **123 小时 02 分** | 93/93 |
| [v25](/reports/production-watch-2026-12-10-mathlands-v25) | 两组种子的有符号误差 | 基线复现后人工续跑 | 12/10 21:47 | 12/10 22:34 | 47 分 | 95/95 |
| [v26](/reports/production-watch-2026-12-11-mathlands-v26) | 显著性阈值比较 | 本地回放后人工续跑 | 12/11 02:50 | 12/11 10:30 | 7 小时 40 分 | 97/97 |
| [v27](/reports/production-watch-2026-12-11-mathlands-v27) | 先锁定方案再揭示 | 一次完成 | 12/11 11:09 | 12/11 13:37 | 2 小时 28 分 | 99/99 |
| [v28](/reports/production-watch-2026-12-11-mathlands-v28) | 负差值和下侧检验 | 提示词校验后人工续跑 | 12/11 18:18 | 12/11 19:40 | 1 小时 23 分 | 99/99 |
| [v29](/reports/production-watch-2026-12-12-mathlands-v29) | 独立判断显著性 | 生产回归时中断，后续定时恢复 | 12/12 02:12 | 12/12 07:41 | 5 小时 29 分 | 101/101 |
| [v30](/reports/production-watch-2026-12-12-mathlands-v30) | 先数尾部再判断 | 一次完成 | 12/12 08:18 | 12/12 10:49 | 2 小时 31 分 | 103/103 |

两个就绪时刻均取 Vercel 的生产 READY 时间，表内显示到分钟，间隔按原始时间差四舍五入至分钟。PK 报告和下一版英文任务同批上线。8 轮、两端合计 **16 个生产部署**的源 SHA 均与 GitHub 和原复验记录相符。生产浏览器列来自逐版独立复验的最终成功运行，本次复盘重新比对了部署、摘要和测试记录。v28 的首次进程收尾异常及重跑已在该轮报告中保留。

**开发任务共留下 12 条定时运行记录。** 9 次固定了新任务，另有 2 次读取后确认无更新、1 次遇到运行锁。9 份任务中 8 份完成，余下的 [v31](/prompts/agent-1/v31.txt) 于 12 月 12 日 11:07 固定，11:09 复现基线后遇到额度中断，13:10 人工恢复。v31 的目标是让学习者处理多个符合条件的差值和边界上的重复分配。

**开发会话另有 8 个回合记录了额度错误。** 其中 6 次发生在任务完成之前，涉及 v23、v25、v26、v28、v29、v31。另 1 次发生在 v24 已记完成后，12 月 8 日还有 1 次在应用启动阶段停止，无法确定触发来源。回合、定时运行和已交付版本分别计数，重试沿用原任务。

八轮全部集中在[同一节 11 年级统计推断课](https://k12mathgame.vercel.app/#lesson/g11-inference)。该课程已从查看分布推进到让学生独立计数并判断显著性。Node 回归规模从 160 增至 166，单套浏览器从 91 增至 103。这说明同一课的练习深度和测试覆盖扩大，现有证据不足以推断整个 K–12 课程的学习成效同步提高。

## PK 复核为什么会延迟

**三小时配置仍启用，实际可见的复核间隔并不稳定。** 七天包含 56 个三小时时段。PK 会话与独立日志共同确认 9 次定时复核，8 次发布、1 次无变化。另有 1 次对原提交的发布重试，未重复计为一次定时触发或新版本。56 是按频率计算的参照值，缺少调度器逐次派发记录，无法把差额直接判为失败次数。

- **最长空档为 123 小时 49 分。** 12 月 5 日 15:27:59 至 12 月 10 日 19:17:20，两次复核启动之间没有其他可见的 PK 运行。12 月 6–9 日四个完整自然日均无该会话的复核记录。开发端有额度错误，现有证据无法证明它解释了整个 PK 空档。
- **v24 的主要等待发生在交付之后。** 12 月 5 日 16:29 应用已就绪，16:37 开发端已记完成。12 月 10 日 17:00 开发端仍读到已完成的 v24，直到 19:31 才有 v25 可领。同一空档还延迟了 PRISMIA v4 和 NUMINA 后续回执的独立检查。
- **八轮从应用就绪到下一任务就绪的中位数为 2 小时 29 分，3 轮超过 3 小时。** v30 报告首次发布未完成，PK 从同一已审提交 `5f4048e` 补发成功。没有重复生成提示词版本。

## 另外三个试跑项目需要什么

### Agent 2 · Axiom Atlas

[恢复回执](/reports/automation-recovery-receipts-2026-12-05)确认了桌面任务注册和人工检查。开发方曾报告 1,666 项单元通过、37 项浏览器通过、38 项按设备配置跳过，另有 3 项移动键盘验证。这些记录在本周窗口开始前已经存在。本周未找到新的定时执行回执，无法确认任务是否持续触发，也没有依据认定它因额度而停。

验收分两步。先提供原任务最近一次实际定时事件、有效模型与推理档位、v2 摘要和检查点。再由在场人员使用 VoiceOver 与 Safari 或 NVDA 与 Firefox，在[分数数轴课](https://k12math-peach.vercel.app/?lesson=g3-fracline)记录首个 Quest、带单位的错误和订正、Review Orbit 的真实播报与焦点顺序。自动化可访问性检查无法证明实际语音顺序。 [英文恢复指引](/reports/agent-2-automation-recovery-v1)

### Agent 3 · NUMINA

`6a6ac9e` 的提交时间是 12 月 5 日 11:52，早于本周起点。其后的[定时回执](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/commit/6a6ac9e7fe8c93566ca5964051fbc4f277313a03#commitcomment-213519938)覆盖 12 月 5 日 14:10 和 12 月 6 日 13:06 的两个可定位事件。首轮公开站 12/13，受阻用例由 PK 补测通过，随后开发端定时重跑达到 13/13。两次处理同一 v3，本周新增提交为 0。 [独立复验](/reports/production-watch-2026-12-05-numina-v3)

最近提供的回执仍显示持久任务未启用。建议核对原任务是否已经启用，确认跨重启后只有一套计时器，并交回最近一次实际事件。回执记载的规划模型为 Gemini 4 Neon (XHigh)，与项目名中的 Orch Carbon High 存在差异，执行模型尚缺可核验的对应关系。需另行确认实际模型与推理档位，当前不作同模型效率比较。

### Agent 4 · PRISMIA

[定时回执](https://github.com/mkey1588-glitch/k12math_4carbonHigh/commit/b7d1190c767e189741cfbaf1fbaa94c4a54b3c63#commitcomment-213531951)记录了 12 月 5 日 17:11 的触发及 Gemini 4 Carbon (High) 与 High 推理档位。开发端结清原 v3 补证步骤后交付 v4。PK 已验证 5/12 改为四等分再切回时仍是 5/12，7/12 在八等分下保留精确位置。单元 13/13、本地与公开生产浏览器各 7/7。 [独立复验](/reports/production-watch-2026-12-10-prismia-v4)

**Agent 3 和 4 有相同的生产归属缺口。** 本次重新读取两份公开标记，SHA、部署 ID、GitHub 成功状态和之前复验的资产指纹均一致。PK 查询外部团队生产元数据返回 403，两个固定部署标记返回 401。此前 PRISMIA 单次授权覆盖的是 `6554e2d` 对应的旧部署。新部署需要各自的授权。

| 项目 | 公开标记 | 需要核验的 Vercel 部署 |
| --- | --- | --- |
| Agent 3 | [6a6ac9e](https://k12math-orchcarbonhigh.vercel.app/.well-known/pk-release.json) | [dpl_2stXSNCtTAcDjEbVngW7YYCafERF](https://vercel.com/mkey1588-glitchs-projects/k12math-orchcarbonhigh/2stXSNCtTAcDjEbVngW7YYCafERF) |
| Agent 4 | [b7d1190](https://k12math-4carbonhigh.vercel.app/.well-known/pk-release.json) | [dpl_9ydpkWDxp4WxtbsPXG944PJeSXqo](https://vercel.com/mkey1588-glitchs-projects/k12math-4carbonhigh/9ydpkWDxp4WxtbsPXG944PJeSXqo) |

保留现有部署保护。由项目所有者给 PK 所需的最小只读权限，以便核对 READY 别名、完整源 SHA 和部署 ID，或私下提供上述单个部署的查看授权，供 PK 比较标记字节。可直接复核这两个既有候选，无需为了触发验收而重新提交或重新部署。 [归属规则](https://github.com/aubiosel-wq/k12mathGamePK/blob/main/docs/review-workflow.md#public-deployment-proof-for-external-projects)

## 下周建议，按影响排序

1. **先恢复 PK 的可观察性。** 建议用独立于当前复核会话的记录检查最近成功扫描时间。连续两个周期没有扫描时只提醒一次，恢复后补查窗口内的提交、已关闭 PR 和更新过的回执。用连续 24 小时的实际触发与完成时间验证。
2. **一次解决两个生产归属卡点。** 优先补齐 Agent 3、4 的上述只读证明，再据同一 SHA 完成终验。Agent 3 同时确认唯一持久任务，Agent 2 分别交回定时与实机语音证据。
3. **分别记录首次触发与每次续跑。** 保留原任务版本和摘要，增加每次恢复的来源、时间、原中断阶段及结果。按周统计无人工续跑的已验收比例，单列完成后报错和重复锁。维护可查的最近一次无变化回执，避免用 GitHub 提交数推断定时器健康。
4. **重新检查选题覆盖。** Mathlands 完成已固定任务后，建议先横跨年级抽检旧档、迁移题和独立证据，再按发现安排下一课。Agent 5–7 继续沿用原暂缓决定。

## 截止后的进展

Mathlands v31 于 12 月 12 日 13:20 部署，晚于本周统计截止点。独立复验通过了新案例的 54 次计数与判断。另抽查 4 节低年级课程，发现幼儿园兔子相加的故事与等组乘法演示错配，在 v30 归档中也能复现。最新抽样教学分下调 1 分，总分为 99。此项单列，不回改期末的 100 分和 8 次验收。 [v31 复验及复现步骤](/reports/production-watch-2026-12-12-mathlands-v31) · [英文 v32](/prompts/agent-1/v32.txt)

本次复盘未增设任务或修改七个开发项目，定时频率和验收标准保持不变。 [七份英文任务](/reports/next-iteration-briefs) · [版本与评分总表](/#scores)
