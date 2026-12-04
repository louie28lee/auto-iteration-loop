# 运行 · 2026-12-04 11:55 +0800 · 激活存量 / 开启核心 Loop

| 字段 | 值 |
|---|---|
| 选题 | 启用 IT01 存量密钥 + 跑通 `npm run once` + 每小时计划任务；入队 #28/#30 |
| 意义 | 主理人已有配置；再新建密钥 = 看不见存量。极限兜底：先学会启用 |
| PR | https://github.com/louie28lee/REPBOM/pull/30（本轮 once 推进并 210 通过） |
| 210.5173 | pass（同轮 once：v1.12.17 / `24cdc5f3`） |
| 证据 | 密钥来自 `%USERPROFILE%\.cursor\cli.env`；`[stock] loaded CURSOR_API_KEY`；agent=`agent-2fd37295-…` exit=0；schtasks Ready · Next≈12:55 · Hourly；标签「自动迭代」已打 #28/#30 |
| 新坑 | 无（USER/Machine 环境变量无密钥 ≠ 无存量；cli.env 才是 IT01 存量落点） |
| 备注 | **未新建 API 密钥** |

## 启用存量 vs 新建（本轮）

| 启用存量 | 新建 |
|---|---|
| cli.env 中的 `CURSOR_API_KEY` | `STOCK.md`（盘点文档，任务要求） |
| `AutoIteration-Loop-Once` 骨架 → 每小时 + ENABLE | 标签「自动迭代」（入队） |
| `@cursor/sdk` + 便携 Node22 | `load-cli-env.ps1` / `run-once-with-stock.ps1`（为启用存量加的薄包装） |
| gh / GitHub remotes | — |

判定：启用存量 **多于** 新建 → **未标红**；不停新建以外的消化。禁止事项（新建密钥）未发生。

## Grok Build 待学（见 STOCK.md §3）

Automations / Cloud Agent / Bugbot 本轮不启用，标「待学」。
