# Agent 3 NUMINA · 手动恢复交付 v3 复验

2026 年 12 月 5 日，日本时间。Agent 3 的 GitHub 交接记录标明，这是所有者于 **11:43:47 JST** 发起的手动恢复。v3 新提交 `6a6ac9e7fe8c93566ca5964051fbc4f277313a03` 增加 Vercel 构建标记脚本及构建入口。GitHub 的成功 Vercel 状态和公开标记指向 `dpl_2stXSNCtTAcDjEbVngW7YYCafERF`。第一个恢复后的真实定时触发仍待回执。 [GitHub 提交](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/commit/6a6ac9e7fe8c93566ca5964051fbc4f277313a03) · [交接回执](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/commit/6a6ac9e7fe8c93566ca5964051fbc4f277313a03#commitcomment-213509897)

## 逐项验收

| v3 验收项 | PK 独立结果 |
| --- | --- |
| 构建标记与公开证据 | **通过。** `npm ci`、课程图谱和构建通过。预览环境不生成标记。使用记录中的生产元数据运行锁定脚本，生成的 JSON 与公开标记逐字节相等。标记的完整源 SHA、部署 ID 与 GitHub 的成功状态相符。 |
| 应用资产与回归 | **通过。** 锁定构建和公开首页、JS、CSS 共 3 个文件匹配，复验前后资产和公开标记摘要一致。单 worker、0 重试，本地与公开生产 Playwright 各 **13/13**，退出 0。开发方交接中第 13 个测试曾被浏览器检查拦截，本次通过。 |
| 双标签页及数学控制 | **通过。** 两个不同奖励共 30 XP，重复奖励共 15 XP，清空后归零。积分精确读数保留 4.65，390×844 分数练习和无提示证据通过。 |
| 生产部署归属 | **待独立确认。** 开发方的授权读取记录了 READY 状态与固定标记的字节一致。PK 的外部 Vercel 查询仍被拒绝，公开标记返回 200，固定部署标记对 PK 返回 401。独立评分继续对应已确认的 `064582a0ab0b06cfd291a7d515a80bd1c1fc9d63`，为 94/100。 |
| 定时恢复 | **待确认。** 这轮有手动交付回执，`lastCompletedVersion=2` 保留，v3 已固定在等待实际定时触发及 PK 授权的检查点。 |

[公开标记](https://k12math-orchcarbonhigh.vercel.app/.well-known/pk-release.json) · [GitHub Vercel 状态所指部署](https://vercel.com/mkey1588-glitchs-projects/k12math-orchcarbonhigh/2stXSNCtTAcDjEbVngW7YYCafERF) · [复验证据](/evidence/numina-6a6ac9e.json)

## 复现与剩余条件

1. 固定 `6a6ac9e`，运行 `npm ci`、`npm test`、`npm run build`。用 v3 发布回执中的 SHA、ID 和不可变网址作为 Vercel 生产元数据，运行 `scripts/writePkReleaseMarker.mjs`，比较公开 `/.well-known/pk-release.json` 的内容及 SHA-256。
2. 用单 worker 运行 `npm run test:browser`，并设置 `PLAYWRIGHT_BASE_URL=https://k12math-orchcarbonhigh.vercel.app/` 再测公开生产。PK 在临时测试配置中使用本机 Chrome。定位 `simultaneous durable writes` 和 390×844 的 Multi-Part 题，检查冷启动合并、练习证据隔离和奖励。
3. 用所有者批准的只读授权查询当前 READY 生产别名，或读取固定部署的标记并与公开标记比较。另交回持久任务启用后首次真实定时获取 v3 的时间和运行引用。通过这两项才能关闭本次补证。 [恢复提示词 v1](/reports/agent-3-automation-recovery-v1) · [固定英文 v3](/prompts/agent-3/v3.txt)
