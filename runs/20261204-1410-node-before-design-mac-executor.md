# 运行 · 2026-12-04 14:10 +0800

| 字段 | 值 |
|---|---|
| 选题 | 节点先于设计：IT01 停自动作业 → Mac mini 执行器 |
| 意义 | 主理人面对几十台机；无节点图则设计默认压 IT01。IT01=生产力+调度+探索，禁止弹窗与自动 Loop。 |
| PR | https://github.com/louie28lee/REPBOM/pull/32（Mac 上手动 once 副产物） |
| 210.5173 | pass（Mac once：`runs/20261204-1358-…` / `1405-…`） |
| 证据 | IT01 `AutoIteration-Loop-Once`=Disabled；Mac `com.shuda2026.auto-iteration-loop` interval=3600 bootstrap；密钥存量 `~/.config/cursor/cli.env` len=69；REPBOM 经 IT01 bundle 落 Mac（GitHub HTTPS 深克隆不稳） |
| 新坑 | Mac←GitHub HTTPS clone 易 early EOF；改用 IT01 `git bundle` + scp |
| 备注 | 思想模拟/整理轮 → 云端 Agent（待学接线）；内网 210 验证只在 Mac。IT01 不弹窗。 |

## 节点选型（不问人）

- 候选：Mac mini / Suda-BUILD01 / IT01
- 证据：Mac 与 BUILD01 均达 210+GitHub；BUILD01 无 Node；IT01 禁止自动作业
- 结论：**Mac mini**

## 执行器迁入步骤

1. 停用 IT01 计划任务（只停用）
2. STOCK 节点图
3. Mac：loop 仓 + 存量密钥 + REPBOM + npm `@cursor/sdk` + `gh`
4. 手动 `run-once-with-stock.sh` → exit 0 · 210 pass
5. LaunchAgent 小时触发；IT01 保持 Disabled
