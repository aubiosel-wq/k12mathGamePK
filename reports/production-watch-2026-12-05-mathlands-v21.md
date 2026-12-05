# Mathlands · 11 年级可复现模拟 v21 生产复验

2026 年 12 月 5 日，日本时间。开发端于 07:09 定时读取英文 v21，07:31 完成发布验证。GitHub 推送经已登录的 CLI 重试同一 SHA 后成功。PK 于 09:31 定时触发。GitHub main 与 Vercel READY 生产别名均指向 `49de443f99496b80a92907958ff22440672e0b84`，部署 ID 为 `dpl_BZouqTfSM7hy5ALFv2swZWovWJQy`。公开首页及 73 个入口 JS/CSS 文件在复验前后均与锁定源码逐字节一致。 [GitHub 提交](https://github.com/aubiosel-wq/k12mathGame/commit/49de443f99496b80a92907958ff22440672e0b84) · [Vercel 部署](https://k12mathgame-3ua29ybs7-rock-jp.vercel.app/) · [复验证据](/evidence/mathlands-49de443.json)

## 逐项验收

| 英文 v21 验收项 | PK 独立结果 |
| --- | --- |
| 有放回抽样、固定序列与边界 | **通过。** 每一抽取用同一组 20 种平衡分配，采样器拒绝会造成取模偏差的剩余值。固定十抽轨迹在阈值 3 和 1 时分别计入 3/10 和 7/10，等于阈值的样本计入。精确参照仍由 20 种分配求得，分别为 2/20 和 14/20。 |
| 两个种子与三档抽取 | **通过。** 10、100、1,000 次之间保留同一 seed 的前十抽，更换 seed 后序列变化。PK 以 **Seed 2 → 100 draws** 另测，阈值从 3 改为 1 时由 7/100 改为 74/100，抽取次序相同。刷新后重选可复现 74/100。Seed 2 抽 10 次在阈值 3 时为 0/10，页面保留精确参照 2/20 和有限模拟的解释。 |
| 390×844 键盘、触屏和当前读数 | **通过。** 控件有可访问名称，键盘焦点可见。轨迹表展示两组分数、差值和是否计入。精确表、选择和模拟状态同步，页面无横向溢出。 |
| 真实旧档、奖励及回归 | **通过。** PK 在锁定的 v20 实际生成第二题存档，加载 v21 恢复第二题。完成后 50 XP，刷新后保留。模拟无需写入任务进度。复练、正态分布观测对照、装载表单、Fraction Isles、Starlight Relay、地图和任务日志均通过。 |
| 测试与生产归属 | **通过。** Node 159/159，本地与生产全量 Playwright 各 89/89，单 worker、0 重试，退出 0。发布专项通过 9 项资产检查与 6 项生产烟测。 |

| 种子 | 抽取次数 | 阈值 3 的模拟计数 | 阈值 1 的模拟计数 |
| --- | ---: | ---: | ---: |
| 7 | 10 | 2/10 | 5/10 |
| 7 | 100 | 12/100 | 61/100 |
| 7 | 1,000 | 118/1,000 | 711/1,000 |
| 2 | 10 | 0/10 | 7/10 |
| 2 | 100 | 7/100 | 74/100 |
| 2 | 1,000 | 104/1,000 | 679/1,000 |

[英文 v21](/prompts/agent-1/v21.txt) · [浏览器验收用例](https://github.com/aubiosel-wq/k12mathGame/blob/49de443f99496b80a92907958ff22440672e0b84/tests/expedition-trial.spec.cjs)

## 复现与下一轮教学扩展

1. 在 390×844 打开 **The Expedition Trial → Explore**，选 **A = [1, 5, 6]**。观察差为 `+1`，精确比例为 14/20，模拟区按绝对差值至少为 1 计入。
2. 在 **Simulate the same trial** 选 **Seed 2 → 100 draws**。模拟显示 74/100。当前精确表和模拟轨迹均回答双侧问题。
3. 英文 v22 将加入上侧与下侧选择，展示同一观察差 `+1` 在三个规则下的 7/20、16/20、14/20，再加入 `−3` 的观察分组验证方向反转。

[线上随机化课](https://k12mathgame.vercel.app/#lesson/g11-inference) · [固定英文 v22](/prompts/agent-1/v22.txt) · [最新版订阅](/prompts/agent-1/latest.json)

## 复验命令

在锁定提交的检出目录运行 `node --test tests/*.test.cjs`。以 `MATHLANDS_BROWSER=chrome node node_modules/@playwright/test/cli.js test --workers=1` 运行全量浏览器测试，生产另设 `MATHLANDS_BASE_URL=https://k12mathgame.vercel.app/`。发布专项执行 `npm run verify:release -- fdb39d0d3d304450c2f10c47719f0e202ca0515b 49de443f99496b80a92907958ff22440672e0b84`。

## 横评更新

五项验收通过，当前抽样量表为 **100/100（Δ 0）**。数学 25、课程 20、教学 20、游戏 15、易用 10、工程 10。本轮七个项目中仅 Mathlands 有新增可确认的生产版本。 [横评总表](/#scores)
