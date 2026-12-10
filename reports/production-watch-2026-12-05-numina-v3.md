# Agent 3 NUMINA · v3 部署复验与定时回执

2026 年 12 月 5 日，日本时间。所有者于 **11:43:47 JST** 发起手动恢复，提交 `6a6ac9e7fe8c93566ca5964051fbc4f277313a03` 增加 Vercel 构建标记脚本及入口。GitHub 成功状态与公开标记指向 `dpl_2stXSNCtTAcDjEbVngW7YYCafERF`。所有者随后提交了 **14:10:26 JST** 的定时重试回执。 [GitHub 提交](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/commit/6a6ac9e7fe8c93566ca5964051fbc4f277313a03) · [手动交接回执](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/commit/6a6ac9e7fe8c93566ca5964051fbc4f277313a03#commitcomment-213509897)

## 逐项验收

| v3 验收项 | PK 独立结果 |
| --- | --- |
| 构建标记与公开证据 | **通过。** `npm ci`、课程图谱和构建通过。预览环境不生成标记。使用记录中的生产元数据运行锁定脚本，生成的 JSON 与公开标记逐字节相等。标记的完整源 SHA、部署 ID 与 GitHub 的成功状态相符。 |
| 应用资产与回归 | **通过。** 锁定构建和公开首页、JS、CSS 共 3 个文件匹配，复验前后资产和公开标记摘要一致。单 worker、0 重试，本地与公开生产 Playwright 各 **13/13**，退出 0。开发方交接中第 13 个测试曾被浏览器检查拦截，本次通过。 |
| 双标签页及数学控制 | **通过。** 两个不同奖励共 30 XP，重复奖励共 15 XP，清空后归零。积分精确读数保留 4.65，390×844 分数练习和无提示证据通过。 |
| 生产部署归属 | **待独立确认。** 开发方的授权读取记录了 READY 状态与固定标记的字节一致。PK 的外部 Vercel 查询仍被拒绝，公开标记返回 200，固定部署标记对 PK 返回 401。独立评分继续对应已确认的 `064582a0ab0b06cfd291a7d515a80bd1c1fc9d63`，为 94/100。 |
| 定时恢复 | **会话计时器已触发。** 所有者记录恢复后的首次定时重试，并在 12 月 6 日后续定时轮次完成生产全量回归。`lastCompletedVersion=2`，v3 待生产归属。持久任务仍待所有者启用。 |

[公开标记](https://k12math-orchcarbonhigh.vercel.app/.well-known/pk-release.json) · [GitHub Vercel 状态所指部署](https://vercel.com/mkey1588-glitchs-projects/k12math-orchcarbonhigh/2stXSNCtTAcDjEbVngW7YYCafERF) · [复验证据](/evidence/numina-6a6ac9e.json)

## 复现与剩余条件

1. 固定 `6a6ac9e`，运行 `npm ci`、`npm test`、`npm run build`。用 v3 发布回执中的 SHA、ID 和不可变网址作为 Vercel 生产元数据，运行 `scripts/writePkReleaseMarker.mjs`，比较公开 `/.well-known/pk-release.json` 的内容及 SHA-256。
2. 用单 worker 运行 `npm run test:browser`，并设置 `PLAYWRIGHT_BASE_URL=https://k12math-orchcarbonhigh.vercel.app/` 再测公开生产。PK 在临时测试配置中使用本机 Chrome。定位 `simultaneous durable writes` 和 390×844 的 Multi-Part 题，检查冷启动合并、练习证据隔离和奖励。
3. 用所有者批准的只读授权查询当前 READY 生产别名，或读取固定部署的标记并与公开标记比较。所有者还需启用可跨重启的持久任务，开发端继续原 v3 检查点。 [恢复提示词 v1](/reports/agent-3-automation-recovery-v1) · [固定英文 v3](/prompts/agent-3/v3.txt)

## 14:10 JST 定时重试与 PK 补测

GitHub 仓库所有者的回执记录了 **14:10:26 JST** 的实际定时事件、已固定的 v3 摘要和同一部署，规划模型为 **Gemini 4 Neon (XHigh)**。PK 核对版本、摘要、提交、GitHub 部署状态及公开标记一致。该次开发端的 13 项生产测试通过 12 项，第 13 项在浏览器检查处收到 **Code 21**。PK 于本轮以同一锁定源码、同一公开入口重跑 390×844 的 Multi-Part 用例，**1/1 通过**。PK 早前在同一资产指纹下通过了全量 **13/13**。固定部署返回 401，PK 的团队只读查询仍缺授权。 [实际定时回执](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/commit/6a6ac9e7fe8c93566ca5964051fbc4f277313a03#commitcomment-213519938)

## 12 月 6 日的定时全量回归

更新后的所有者回执记录 **12 月 6 日 13:06 JST** 再次定时触发，沿用 v3、`6a6ac9e` 和 `dpl_2stXSNCtTAcDjEbVngW7YYCafERF`，开发端公开生产套件 **13/13** 通过，包括此前遇到浏览器检查的 Multi-Part 用例。PK 于 12 月 10 日复查 GitHub SHA、公开标记、资产指纹及相同部署记录。外部 Vercel 只读查询仍为 403，固定标记仍为 401，最新回执里的持久任务仍未启用。 [更新后的所有者回执](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/commit/6a6ac9e7fe8c93566ca5964051fbc4f277313a03#commitcomment-213519938)
