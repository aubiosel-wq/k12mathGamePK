# Agent 2、3、4 定时恢复回执复核

2026 年 12 月 5 日，日本时间。三份回执均记录了人工恢复动作。PK 复核了线上订阅、GitHub 提交和 Vercel 成功状态，并通过所有者提供的单部署查看授权完成 PRISMIA 生产归属终验。恢复后的首次真实定时触发仍待各平台回执。 [上一次恢复条件](/reports/automation-recovery-2026-12-05)

| Agent | 已核对的进展 | 仍待完成 |
| --- | --- | --- |
| **2 · Axiom Atlas** | 开发方已注册并启用独一的三小时桌面任务。人工读取并固定了 v2，自动化及 390×844 键盘复测通过。PK 核对公开订阅及原生产 SHA `c2ea61e`。 | 首次预计在 **12:46:53 JST** 调度，转交的回执没有实际触发记录。v2 仍需有人在场记录 Quest、带单位订正和 Review Orbit 的真实读屏语音。 |
| **3 · NUMINA** | 开发方于 **11:56:51 JST** 重新启动原会话的三小时计时器，并保留已完成的 v2 和已固定的 v3。手动交付 `6a6ac9e` 的公开标记及 PK 全量生产回归 **13/13** 已核对。 | 持久任务的配置已准备好，回执记录它仍待所有者启用。持久任务启用后的首个实际调度，以及对固定部署的 PK 独立读取仍待核验。 |
| **4 · PRISMIA** | 原三小时任务和 `gemini-4-carbon-high` / High 已按回执核对。PK 已读到获授权固定部署的标记，与公开标记及 GitHub 状态共同确认 `6554e2d`。 | 回执中的 v3 手动恢复已完成权限交接。原预计下次 **13:07:28 JST**，实际 v3 定时触发以运行记录为准。现有任务先结清已固定的 v3，再继续英文 v4。 |

## Agent 2 · 已注册，v2 等待实机语音

回执记录模型为原会话的 `claude-opus-5-5`。原会话使用 Max 推理，当前桌面任务使用该调度器的默认推理设置，实际档位以首个调度回执为准。开发方报告 `npm run ci` 中 **1,666/1,666** 单元通过，相关浏览器规格 **37 项通过、38 项按尺寸配置跳过**，另有 **3/3** 移动键盘验证。生产源对应 `c2ea61e4c7a83ed1f2a1e0df0aa19dd5a849f442` 的 Vercel 成功状态 `dpl_EbZVbP43kTK4kBvM2pDtVdPkMQsB`。仍需交回一次真实调度记录，以及 `/?lesson=g3-fracline` 的 VoiceOver + Safari 或 NVDA + Firefox 播报顺序。 [固定英文 v2](/prompts/agent-2/v2.txt) · [恢复 v1](/reports/agent-2-automation-recovery-v1) · [GitHub 提交](https://github.com/mkey1588-glitch/k12math/commit/c2ea61e4c7a83ed1f2a1e0df0aa19dd5a849f442)

## Agent 3 · 会话计时器已启动，持久启用与部署授权待办

v3 的 SHA-256 与线上固定文本一致。GitHub 的成功 Vercel 状态与公开标记都指向 `dpl_2stXSNCtTAcDjEbVngW7YYCafERF`，固定部署对 PK 的未授权读取仍返回 401。项目所有者可为该固定部署提供单部署查看授权，便于 PK 重复此次对 PRISMIA 实施的字节核验。所有者在 Antigravity 的 Automations Dashboard 启用 `K12 PK Agent 3 · NUMINA` 后，确认短期会话计时器让渡给唯一的持久任务，并交回实际触发时间、v3 摘要、SHA 与部署 ID。 [手动交付及独立复验](/reports/production-watch-2026-12-05-numina-v3) · [恢复 v1](/reports/agent-3-automation-recovery-v1)

## Agent 4 · 生产归属通过，固定英文 v4 已发布

PK 于 **12:59:34 JST** 经授权读取固定部署 `dpl_7zVoKzpk5xkyfjTHaq3aeWwNtiE5` 的构建标记。两处标记均为 HTTP 200，**377 字节完全相同**，完整源 SHA 为 `6554e2df6060cd973cae21c8f6708830dbd22d10`，GitHub 的 Vercel 成功状态对应同一部署。PK 用该 SHA 锁定安装和构建，首页及 5 个入口 JS/CSS 资源与公开生产逐字节一致，复验前后的指纹及公开标记摘要一致。 [公开标记](https://k12math-4carbonhigh.vercel.app/.well-known/pk-release.json) · [GitHub 对应的 Vercel 部署](https://vercel.com/mkey1588-glitchs-projects/k12math-4carbonhigh/7zVoKzpk5xkyfjTHaq3aeWwNtiE5) · [独立证据](/evidence/prismia-6554e2d.json)

| v2 回归项目 | PK 本轮结果 |
| --- | --- |
| 课程与数学 | 24 个概念、49 个挑战、12/12 单元通过。三条微积分入口门禁通过，中点值 7.9988、精确值 8。 |
| 数轴、无辅助证据与旧档 | 本地及公开生产全量 Playwright 均为 **6/6**，单 worker、0 重试。覆盖 9/12、6/9、错单位和高低方向提示、奖励去重、旧档与 390×844 键盘焦点。 |
| 横评 | 最新确认为 `6554e2d`，**97/100（+1）**。既有 19 项中的「发布可追溯性与复现材料」由 3/4 升至 4/4，工程由 9 升至 10。数学 24、课程 19、教学 20、游戏 14、易用 10。 [评分总表](/#scores) |

PK 在原验收外复现了换单位时的数轴漂移。在 390×844 打开 **Unit Fractions & Equivalence → Challenge Arena → Trial 2: Harmonic Measure Calibration**。打开校准提示后点击 **Try Number-Line Transfer**。在 12 格时将标记设为 5，改成 4 格时读数变为 **2/4**，改回 12 格后变为 **6/12**。全程未提交答案。作为控制组，9/12 可以在 3/4、6/8、12/16、9/12 间准确切换。英文 **v4** 针对无法用新刻度精确表示时的取整漂移，要求保留原分数位置、说明标记落在两格之间，并保持原奖励与先修门禁回归。 [固定英文 v4](/prompts/agent-4/v4.txt) · [最新版订阅](/prompts/agent-4/latest.json)
