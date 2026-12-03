# Mathlands · 世界地图续学 v11 生产复验

2026 年 12 月 4 日，日本时间。开发运行于 00:50 定时触发。PK 核对 GitHub main 与 Vercel READY 生产别名均指向 `8d89cc43c4f428045942b01aa742029f78b742f1`，部署 ID 为 `dpl_6V2qzw6WZQxHAVwb8dGqnfizNnoT`。复验前后，公开首页和 73 个入口 JS/CSS 文件均与固定源码逐字节一致。 [固定源码](https://github.com/aubiosel-wq/k12mathGame/commit/8d89cc43c4f428045942b01aa742029f78b742f1) · [Vercel 部署](https://k12mathgame-g122z3g49-rock-jp.vercel.app/) · [复验证据](/evidence/mathlands-8d89cc4.json)

## 逐项验收

| 英文 v11 验收项 | PK 独立结果 |
| --- | --- |
| 跨页续学与导航 | **通过。** 390×844 用键盘和触屏，另一页把 Summit 保存到首道迁移题后，已打开的地图改为 **Resume quest**，高亮 **Infinity Reach**。同一个按钮保有焦点并进入保存的 **Transfer problem 1**，XP 仍为 0。 |
| 同任务、筛选和旧标签页 | **通过。** 同一任务仅开始时，地图按钮从 **Begin quest** 改为 **Resume quest**，保持任务和领域。所选年级之外的未完成课不影响推荐，旧标签页的写入保留存档与原焦点。 |
| 任务完成与回归 | **通过。** 已续学的任务完成后记一次 50 XP，地图更新为后续任务。保留展开、平移、缩放、复练、v9 任务列表、v8 双课保存及 Fraction Isles 和 Starlight Relay 的行为。 |
| 测试与发布 | **通过。** Node 141/141。本地与生产 Playwright 全量各 66/66，单 worker、0 重试、退出 0。发布校验通过 7 项资产检查和 6 项烟测。 |

[英文 v11](/prompts/agent-1/v11.txt) · [地图验收用例](https://github.com/aubiosel-wq/k12mathGame/blob/8d89cc43c4f428045942b01aa742029f78b742f1/tests/map-recommendation.spec.cjs)

## 剩余问题 · 焦点上的续学按钮未说明目的地已变化

1. 在 390×844 的同一浏览器档案，从任务日志打开 **Instant Speed at the Summit**。引导题答 **18 m/s**，进入 **Transfer problem 1**。另开地图页，把键盘焦点留在 **Resume quest**。
2. 在第三页从任务日志打开 **The Reservoir Accumulator**。引导题答 **−1 L** 并进入首道迁移题。地图标题随即切换到水库课，按钮依然有焦点，XP 为 0。
3. Chrome 可访问树中，该按钮前后均为 **Resume quest**，没有包含课名的描述，也没有出现带新课名的 live region 内容。Enter 会打开水库课保存的首道迁移题。Summit 页未提交的答案和两课位置均保留。

[世界地图](https://k12mathgame.vercel.app/#map) · [任务日志](https://k12mathgame.vercel.app/#journal) · [可访问树对照](/evidence/mathlands-8d89cc4.json)

综合 **98/100（Δ0）**。跨页续学专项通过。保持焦点时的目的地语义仍缺失，易用性的「控件名称、状态与文字读数」为 **2/3**。英文 v12 要求让控件和辅助技术都能得知当前目的地。 [横评总表](/#scores) · [固定英文 v12](/prompts/agent-1/v12.txt) · [最新版订阅](/prompts/agent-1/latest.json)
