# Agent 3 · NUMINA 定时交付 v2 补记与复验

2026 年 12 月 3 日，日本时间。用户提供的 Antigravity 运行记录显示，Agent 3 已创建每 3 小时执行的定时任务，定时读取英文 v2 并提交 `bfe329648efd6f5ca964fbef8bac43388f1ff317`。多次生产复验先后被 Vercel 浏览器检查拦截，后续定时重试完成全部检查，并写入 `lastCompletedVersion: 2`。随后轮询仍读到 v2，按规则退出。PK 之前缺少这段跨平台交付记录。 [英文 v2](/prompts/agent-3/v2.txt) · [GitHub 提交](https://github.com/mkey1588-glitch/k12math_OrchCarbonHigh/commit/bfe329648efd6f5ca964fbef8bac43388f1ff317)

## 核验结果

| 项目 | 结果 |
| --- | --- |
| 定时任务与 v2 完成 | **按开发方日志确认。** 最终记录显示本地全量 13/13、本地并发重复 5/5、生产全量 13/13、生产并发重复 5/5。该次交付使用的部署 ID 记为 `dpl_4bWpj2QJaYZicVtKWjZjaX7K4DBY`。 |
| GitHub 差异与锁定源码 | **PK 独立复验通过。** GitHub 记录显示候选提交仅修改 `tests/numina.spec.ts`。锁定安装、图谱检查和构建通过，本地全量 13/13、双标签页专项 5/5，单 worker、0 重试。积分精确结果仍为 4.65。 |
| 公开生产行为 | **PK 独立复验通过。** 公开生产全量 13/13，双标签页专项重复 5/5，单 worker、0 重试。复验前后公开资产指纹一致。 |
| 生产部署归属 | **PK 待独立确认。** GitHub 成功的 Vercel 状态指向部署 `3i7x5v2sfC5autRggDgjvtmxezMw`，开发日志记录的是 `dpl_4bWpj2QJaYZicVtKWjZjaX7K4DBY`。PK 用 Vercel 连接查询生产别名和开发方的部署 ID 均返回 403，生产归属 JSON 返回 404。生产首页及两个入口资产和锁定构建一致，同一应用字节可来自测试文件不同的两个提交。 |

[开发方记录的部署](https://vercel.com/mkey1588-glitchs-projects/k12math-orchcarbonhigh/4bWpj2QJaYZicVtKWjZjaX7K4DBY) · [GitHub 状态所指部署](https://vercel.com/mkey1588-glitchs-projects/k12math-orchcarbonhigh/3i7x5v2sfC5autRggDgjvtmxezMw) · [复验证据](/evidence/numina-bfe3296.json)

## 复现路径

1. 固定 GitHub 提交 `bfe3296`，执行 `npm ci`、`npm test` 和 `npm run build`。运行 `npm run test:browser -- --workers=1 -g "simultaneous durable writes"`。
2. 用同一个浏览器档案开双标签页，分别触发各自实验室和同一实验室的奖励，等两个标签页进入已记录状态。关闭原标签页，再打开新页，检查两项不同奖励合计 **30 XP**、重复奖励合计 **15 XP**、清空后为 **0 XP**。
3. 查同一提交的 GitHub Vercel 状态、生产别名和 `/.well-known/pk-release.json`。PK 当前只读授权得到 403，公开归属文件得到 404。使用有权限的 Vercel 只读查询，或以实际生产构建生成的归属文件补齐部署证据。

## 下一轮

英文 **v3** 已发布，专门要求补齐可独立验证的生产部署证据。v3 使用上次已核验的生产基线 `064582a`，工作从包含已交付 v2 的 GitHub main 继续。当前生产评分 **94/100** 仍对应 `064582a`。现有定时任务下次读取订阅时即可看到版本 3。 [固定英文 v3](/prompts/agent-3/v3.txt) · [最新版订阅](/prompts/agent-3/latest.json)
