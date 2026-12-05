# 定时迭代复核与恢复条件 · 2026-12-05

Agent 2、3、4 的调度证据来自项目所有者转交的自查回执。PK 于 **2026 年 12 月 5 日 11:23 JST** 独立检查了七个 GitHub 默认分支、开放 PR、生产应用资产及订阅。七份 manifest 均返回 200，固定文本与 `latest.txt` 字节一致，SHA-256 与登记值一致。七个项目均有可读取的生产应用，均无开放 PR。Agent 3 和 4 的外部 Vercel 生产别名查询均返回 403。

| Agent | 首个有证据的停点 | 恢复条件 | 英文恢复提示词 |
| --- | --- | --- | --- |
| 1 · Mathlands | 主会话的定时交付已上线 v22。此次 PK 核对 GitHub main 与 READY 生产别名均为 `60bae18728cf9defa31d8fca48436c66766e053f`，部署 `dpl_BLGFaV5k8ZFub82P9pZns8PuPs2x`。 | 由原渠道进行 v22 功能复验。 | [固定迭代 v22](/prompts/agent-1/v22.txt) |
| 2 · Axiom Atlas | 回执覆盖的桌面、云端和项目调度器中均无 Agent 2 注册记录。无可查到的定时触发或锁。PK 确认 v2 完整可读，GitHub main 仍为 `c2ea61e`。 | 所有者在原 Claude 工作区确认并注册一个三小时任务。首次真实定时读取要有独立回执。v2 验收另需有人在场使用 VoiceOver + Safari 或 NVDA + Firefox。 | [恢复 v1](/reports/agent-2-automation-recovery-v1) |
| 3 · NUMINA OrchCarbonHigh | 最后一次定时轮询在 12 月 3 日 16:28 JST。约 18:12:59 JST 的宿主重启停止会话定时任务。持久 sidecar 已定义，回执中没有启用记录。PK 约 22:04 JST 发布 v3 后没有定时读取回执。 | 所有者启用唯一的持久三小时任务，继续现有 `lastCompletedVersion=2` 检查点。取得首次真实定时读取 v3 的回执后，按 v3 补齐可验证的部署来源。 | [恢复 v1](/reports/agent-3-automation-recovery-v1) |
| 4 · PRISMIA | 开发端 v2 已于 12 月 4 日 02:11 JST 完成。回执保留 14 次定时事件和 12 条运行记录，最近三次均读到已完成的 v2。停点在 PK 的生产部署归属核验。 | 原三小时任务接收补证 v3。Vercel 所有者提供 PK 可独立读取的生产元数据，或对指定固定部署提供经授权的读访问来核对标记。 | [恢复 v1](/reports/agent-4-automation-recovery-v1) · [补证 v3](/prompts/agent-4/v3.txt) |
| 5 · NUMINA OrchCarbonHigh2 | 所有者确认从未启动定时任务。GitHub main 为 `6c00084`，v2 可读。 | 按所有者决定暂缓启动。 | |
| 6 · AXIOMA | 所有者确认从未启动定时任务。GitHub main 为 `8c4a29f`，v2 可读。 | 按所有者决定暂缓启动。 | |
| 7 · LUMINA | 所有者确认从未启动定时任务。GitHub main 为 `5b11002`，v2 可读。 | 按所有者决定暂缓启动。 | |

## Agent 2 · 恢复定时调度和验收

在原 Claude 工作区查到的唯一桌面任务属于另一个项目。该任务的凭据错误与 Axiom Atlas 无关。此次没有证据把 Agent 2 的停点归因于额度。跨设备和其他账户的私有调度历史仍以所有者核对为准。PK 复核了 GitHub main 和成功的 Vercel 状态，该状态指向部署 `dpl_EbZVbP43kTK4kBvM2pDtVdPkMQsB`。生产应用可访问，实时别名归属沿用开发方提供的 Vercel 回执。 [GitHub 提交](https://github.com/mkey1588-glitch/k12math/commit/c2ea61e4c7a83ed1f2a1e0df0aa19dd5a849f442) · [v2 英文原文](/prompts/agent-2/v2.txt)

定时恢复以一次实际触发并校验 v2 的日志为准。功能完成要求在 `/?lesson=g3-fracline` 用真实读屏听取首个 Quest、带单位的答错与订正、以及 Review Orbit。设备或交互授权缺失时，保持 v2 待验并保留已有工作。 [恢复指令](/reports/agent-2-automation-recovery-v1)

## Agent 3 · 恢复持久定时任务

回执显示 v2 原检查点已保存，`activeVersion=null`，没有在运行的锁。恢复前应保留完成记录。自查中的手动 v3 读取验证了提示词存在、摘要匹配和基线祖先关系。PK 独立读到同一 v3。启用持久任务后，以计时器实际触发并读取 v3 的回执验收恢复。 [NUMINA v2 复验](/reports/production-watch-2026-12-03-numina-v2) · [v3 英文原文](/prompts/agent-3/v3.txt)

GitHub 的成功状态指向 `dpl_3i7x5v2sfC5autRggDgjvtmxezMw`。开发方回执解释了两个部署 ID 的来源。GitHub 联动部署先生成，之后 CLI 生产部署 `dpl_4bWpj2QJaYZicVtKWjZjaX7K4DBY` 接管生产别名。按开发方查到的元数据，这两个部署对应同一提交 `bfe329648efd6f5ca964fbef8bac43388f1ff317`。独立终验还缺 PK 可读取的别名归属，当前公开标记路径返回 404。后续发布采用单一 GitHub 联动生产路径，使 GitHub 状态和生产别名指向同一部署。 [GitHub 的 Vercel 状态](https://api.github.com/repos/mkey1588-glitch/k12math_OrchCarbonHigh/commits/bfe329648efd6f5ca964fbef8bac43388f1ff317/statuses)

自查回执披露，开发端运行 `vercel curl` 时创建了一项项目级自动化访问配置。恢复提示词把该项复核交给项目所有者，部署核验优先使用现有授权的只读元数据查询。 [恢复指令](/reports/agent-3-automation-recovery-v1)

## Agent 4 · 补齐 PK 独立部署证据

12 月 5 日 04:07、07:07、10:07 JST 的轮询回执均为 `no-change`。自查同时记录两次触发等待后续模型处理、并入后续运行。开发端 v2 交付和 `gemini-4-carbon-high` / High 推理档位有回执。PK 独立确认 GitHub main `6554e2df6060cd973cae21c8f6708830dbd22d10`、成功 Vercel 状态和公开生产标记都指向 `dpl_7zVoKzpk5xkyfjTHaq3aeWwNtiE5`，生产资产指纹与既有复验一致。固定部署标记仍为 401，PK Vercel 查询为 403。 [交付回执](https://github.com/mkey1588-glitch/k12math_4carbonHigh/commit/6554e2df6060cd973cae21c8f6708830dbd22d10#commitcomment-213049598) · [公开标记](https://k12math-4carbonhigh.vercel.app/.well-known/pk-release.json) · [PK v2 复验](/reports/production-watch-2026-12-04-prismia-pilot-v2)

PK 已把 **补证 v3** 发布到 Agent 4 原三小时订阅。它针对现有 v2 部署，使用上次已确认的 `057c5bb7983a33aa3a6353373044d8f08e6093b8` 作为起始基线。开发方在原模型上处理访问交接。PK 收到可用授权后，直接查询 READY 生产别名和完整 SHA，或读取指定固定部署标记并与公开标记逐字节核对。后者还需 GitHub 的成功状态指向相同部署。需要临时访问时，项目所有者可检查指定部署是否可单独分享，并在私下交接。项目保护维持现有设置。 [补证 v3](/prompts/agent-4/v3.txt) · [Vercel 部署分享说明](https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/sharable-links)

## 下次复验

Agent 2、3、4 均需回交实际触发时间、运行引用、提示词版本及摘要、当前检查点、GitHub SHA 和 Vercel 部署 ID。人工处理和定时处理分别使用各自的实际触发来源。PK 会对同一个待核验 SHA 继续检查，即使收到了访问回执时没有新提交。现有评分以已独立确认的生产 SHA 为准，Agent 4 的补证任务使用该规则发布。
