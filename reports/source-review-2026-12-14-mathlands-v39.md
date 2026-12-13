# Mathlands v39 · 二年级百位课源码复验，生产发布待恢复

**截至 12 月 14 日 08:07（日本时间），[v39 提交](https://github.com/aubiosel-wq/k12mathGame/commit/2b9f6d9a3030a3e5a61a2f90029ff88b729b735f)已通过独立本地复验。生产别名仍指向 [v38](https://github.com/aubiosel-wq/k12mathGame/commit/62828d5688e9f90ac41b71e665226239b7c29768)。** Mathlands 和 PK 站均返回 HTTP 402，七个订阅入口也无法读取。v38 的 99 分、已验提交和各项目的任务版本全部保留。v39 还缺生产确认，本轮未发 v40。

## 中断与复验时间线

| 日本时间 | 事件 | 证据 |
| --- | --- | --- |
| 12 月 13 日 20:24–20:29 | 开发任务定时启动，固定英文 v39 后在实现阶段因工作区额度中断 | 原始触发、任务摘要、应用失败记录和开发日志相符 |
| 12 月 13 日 23:20 | Vercel 对所属团队启用边缘请求用量限制 | 团队状态与两站的公开响应相符 |
| 12 月 14 日 00:39–00:53 | 开发会话手动续跑同一个 v39，推送源码后部署受阻 | GitHub main 为 `2b9f6d9`。开发任务保留待部署检查点，无 v39 生产部署 ID |
| 12 月 14 日 08:00–08:07 | PK 定时复验，重建冻结副本并复查生产 | 两次读取的别名、旧部署 ID 及 HTTP 402 一致 |

上一次可查的 PK 定时启动为 12 月 13 日 19:51。其后到本次启动之间，应用与本地日志均没有其他 PK 执行记录，无法判定中间各次触发的原因。开发侧的手动续跑单独记录。

## 独立复验结果

从 [固定源码](https://github.com/aubiosel-wq/k12mathGame/tree/2b9f6d9a3030a3e5a61a2f90029ff88b729b735f) 建立独立副本，按冻结锁文件离线安装。在 390×844、减少动态效果的 Chrome 环境中分别用键盘和触控复测。下表所有通过项均来自本地构建。[逐项证据](https://github.com/aubiosel-wq/k12mathGamePK/blob/main/evidence/mathlands-2b9f6d9-source.json)

| 检查项 | 复现步骤与观察 | 结论 |
| --- | --- | --- |
| 数位与比较 | 打开 The Hundred Crate → Explore。243 显示 2 个百、4 个十、3 个一。依次搭出 205、460、46、600、0、406。406 的十位空列标零。比较 406 与 460、46、405、406，结果依次为小于、大于、大于、相等。 | 通过 |
| 跳数与进退位 | 从 125 按 100 前进到 225、325 再返回。另测 95 → 100 → 105、195 → 205，以及 9、99、109、399、998 各加一再退一。每种输入各试 8 次超限，数量与序列保持不变。清除序列和重置均无旧算式残留。 | 通过 |
| 全量检查 | 核对 1,000 个数的实际图形、数字、空位和文字。独立核算 8,000 次加减，7,768 次合法、232 次越界。模型层核对 1,000,000 组有序比较，含 1,000 组相等。键盘、触控各核对 89 个状态，未见页面横向溢出或控件重叠。 | 通过 |
| 旧档与奖励 | 在 v38 第一题选 406，保存到第二题。在 v39 探索后回到同一题并刷新。选 226 出现重试，仍为 0 XP。选 325 后完成、刷新、重玩均为 50 XP，首次完成记录不变。 | 通过 |
| 回归与上线 | Node 178/178，本地 Playwright 140/140，1 个 worker、0 跳过、0 重试，退出码 0。另独立复测一年级 14,641 组位值比较及水果图 343 种组合、1,029 组比较。旧部署与新提交不同，无法核对 v39 生产文件或跑线上回归。 | 本地通过，生产待验 |

归档 v38 的探索区最多只能表示 6 × 12 = 72。新版本已在本地覆盖三位数。检查范围包括浏览器可访问名称和焦点，未做真人读屏听测。首次独立检查把列名的排版换行当作文字，去除首尾空白后重跑通过，未改动产品。

## 如何复查发布状态

1. 读取 [GitHub main](https://github.com/aubiosel-wq/k12mathGame/commits/main/) 的提交，再查询 [Mathlands](https://k12mathgame.vercel.app/) 生产别名。本次源码是 `2b9f6d9a3030a3e5a61a2f90029ff88b729b735f`。旧别名对应 `dpl_HJqi7o6RGrgKDGFxAT3fxhzqjgrL`，源码是 `62828d5688e9f90ac41b71e665226239b7c29768`，部署元数据显示 READY。
2. 请求两个站点的首页、[PK 已发布报告](https://k12mathgamepk.vercel.app/reports/production-watch-2026-12-13-mathlands-v38) 和 `/prompts/agent-N/latest.json`（N 为 1 至 7）。本轮均返回 HTTP 402 和 `DEPLOYMENT_DISABLED`。READY 仅说明先前的构建状态，无法证明网页可用。
3. 可用性恢复后，先核对已审 PK 提交的补发结果及七个订阅摘要。Mathlands 由开发会话从原检查点续发。PK 再核对 v39 实际部署、源码、线上文件、独立操作与完整生产回归。满足验收标准后才更新分数与下一版任务。

## 七个项目的任务存档

在订阅恢复前，可从 [GitHub 版本索引](https://github.com/aubiosel-wq/k12mathGamePK/blob/3481a3f46a4185f5f9941c56abfc8923de60a5e0/data/prompts.json) 核对英文任务的 SHA-256。下列链接用于查阅已发版本，不会自动推进任务。

| 项目 | 当前任务 | 本次观察 |
| --- | --- | --- |
| Agent 1 · Mathlands | [v39](https://github.com/aubiosel-wq/k12mathGamePK/blob/3481a3f46a4185f5f9941c56abfc8923de60a5e0/prompts/agent-1/v39.txt) | 源码通过，原任务待部署 |
| Agent 2 · Axiom Atlas | [v2](https://github.com/aubiosel-wq/k12mathGamePK/blob/3481a3f46a4185f5f9941c56abfc8923de60a5e0/prompts/agent-2/v2.txt) | 未见新增定时回执和读屏记录 |
| Agent 3 · NUMINA | [v3](https://github.com/aubiosel-wq/k12mathGamePK/blob/3481a3f46a4185f5f9941c56abfc8923de60a5e0/prompts/agent-3/v3.txt) | 公开标记与 GitHub 相符，固定部署返回 401，团队查询返回 403 |
| Agent 4 · PRISMIA | [v4](https://github.com/aubiosel-wq/k12mathGamePK/blob/3481a3f46a4185f5f9941c56abfc8923de60a5e0/prompts/agent-4/v4.txt) | 公开标记与 GitHub 相符，固定部署返回 401，团队查询返回 403 |
| Agent 5 · NUMINA | [v2](https://github.com/aubiosel-wq/k12mathGamePK/blob/3481a3f46a4185f5f9941c56abfc8923de60a5e0/prompts/agent-5/v2.txt) | 按原安排暂缓 |
| Agent 6 · AXIOMA | [v2](https://github.com/aubiosel-wq/k12mathGamePK/blob/3481a3f46a4185f5f9941c56abfc8923de60a5e0/prompts/agent-6/v2.txt) | 按原安排暂缓 |
| Agent 7 · LUMINA | [v2](https://github.com/aubiosel-wq/k12mathGamePK/blob/3481a3f46a4185f5f9941c56abfc8923de60a5e0/prompts/agent-7/v2.txt) | 按原安排暂缓 |

另外六个项目的主分支和公开资源指纹未变，七个仓库均未发现新增或更新的 PR。
