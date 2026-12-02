# K12 Game PK

七个 K–12 数学游戏的作品档案、同轮横评和版本演进。网站保留七个仓库默认分支可追溯的固定提交，包括可达的合并子提交。每个版本都链接到固定 SHA 的 GitHub 源码及下载包。发现 Vercel 部署记录时一并展示。具有访问保护的历史部署可能需要项目权限。找不到历史构建时，可使用该版本的源码和锁文件重建。Axiom Atlas 单独的初版 v1 暂无公开可追溯原件。

## 本地运行

需要 Node.js 24。

```sh
npm ci
npm run build
npm run preview
```

打开 http://127.0.0.1:4327。历史目录、已审评分与报告从版本控制中的数据构建，连接 GitHub 失败时仍可浏览。

## 持续维护

- Vercel 的 `/api/releases` 查询固定的七个公开 GitHub 仓库。打开网页或点击「检查仓库更新」会获取近期发现的提交。页面在前台时约每十分钟检查一次。缓存命中时检测可能稍有延迟。
- 网页新发现的提交标记为「待复核」。报告、评分及生产验收始终绑定各自确认的 SHA。
- 复核一个新版本时，先运行 `npm run sync` 生成可提交的源码档案。根据相同的 19 项细则复测应用、核对 GitHub 和 Vercel 对应关系、移除该 SHA 的 pending 标记并更新 `data/scores.json`、`data/agents.json` 与 `reports/`。需要新增报告时同时登记在 `data/reports.json`。
- `npm run build` 校验每个评分项、分数总和及提交链接。构建通过后提交并推送 `main`，再用已关联的 Vercel CLI 部署该提交快照。当前 Vercel GitHub App 尚无本仓库的授权。只同步源码档案时，保留上次验证的生产提交和验收报告。
- GitHub 速率受限时可在本地终端或 Vercel Function 设置 `PK_GITHUB_TOKEN`，只需要读取这些公开仓库。页面不会收到该变量。

## 定时复核与迭代提示词

按 [复核发布流程](docs/review-workflow.md) 使用 `npm run watch` 分别记录 PR、生产部署与公开产物，按固定 SHA 独立复验并保留历史成绩。 `npm run run-log` 记录触发和中断阶段，`npm run release -- reconcile` 校验并补发已有的 PK 发布。站点的 [最新观察记录](https://k12mathgamepk.vercel.app/watch.json) 随复核发布。

各 Agent 的固定页面为 `/prompts/agent-N`，机器读取 `/prompts/agent-N/latest.json`。该清单给出递增的 `versionNumber`、`baselineSha`、`sha256` 和固定的 `promptUrl`。每次发出后续英文迭代任务时用 `npm run add-prompt` 登记新版本。之前的纯文本版本和聚合提示词档案均可下载，全部 Agent 的当前版本仍在 `/reports/next-iteration-briefs`。

## 快照复现

从版本列表下载对应提交的源码。Mathlands 的早期版本可以直接用静态 HTTP 服务器服务 `dist/`。其他项目按固定提交的 README 和锁文件安装依赖并执行 `npm run build` 或 `pnpm run build`，用该项目的 Preview 命令检查。可同时参考对应评测中的视口、输入与步骤。
