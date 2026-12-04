# 做法清单 · PLAYBOOK

最小可执行路径。改流程先改本文件，再跑下一轮。

## A. 本仓（自动迭代循环）

| 步 | 动作 | 命令 / 入口 |
|---|---|---|
| A1 | 拉最新循环说明 | `git -C E:\VSCODE\auto-iteration-loop pull --ff-only` |
| A2 | 读三件套 | `LOOP.md` · `PLAYBOOK.md` · `PITFALLS.md` |
| A3 | 看最近运行 | `RUNS.md` → 最近一条 `runs/*.md` |
| A4 | 执行一轮 | `npm run once` → `executor/run-once-with-stock.ps1`（从 `%USERPROFILE%\.cursor\cli.env` 启用存量密钥，不新建） |
| A5 | 推回本仓 | 脚本成功后 `git push`；失败不推空跑 |
| A0 | 读存量 | 开工先读 `STOCK.md`；新建数不得多于启用存量数 |

## B. REPBOM 选题与施工

| 步 | 动作 | 注意 |
|---|---|---|
| B1 | 选题 | 优先 `gh issue/pr list --label 自动迭代`（例 #28/#30）；否则结构优化 / 开放 PR；写「意义」 |
| B2 | 独立工作树 / 分支 | 不污染 IT01 主工作区脏树；冲突按依赖叠加，不交主理人选题 |
| B3 | 改码 + 本地测 | 只做可逆开发；禁 253 / SAP 写 / 镜像库 DDL |
| B4 | 开或更新 PR | GitHub 为唯一一致性来源；Draft→Ready 由判据决定 |

## C. 210.5173 全自动验收（本循环终点）

| 步 | 动作 | 注意 |
|---|---|---|
| C1 | 确认候选身份 | 源码 SHA / 包 `source_sha` / 不可伪造 |
| C2 | 部署到 210.5173 | 用 REPBOM 既有内部部署脚本；**仅 210**，不上 253 |
| C3 | 冒烟 | `http://172.17.15.210:5173/` + `/api/build-info` + 本任务业务判据；`accept210` 已强制 `delivery_ready` 并写入回执 `deployment_readiness_snapshot`（#21，[runs/20261204-2136](runs/20261204-2136-issue21-accept210-readiness-210.md)）；#21+#23 涉及生产门禁时核 `deployment-readiness.data.production_write_gates`（[runs/20261205-0048](runs/20261205-0048-issue21-production-write-gates-210.md)） |
| C3a | #28 合并候选（速达腿） | `REPBOM_BASE_URL=http://172.17.15.210:5173 python backend/scripts/smoke_zpp39a_routing_preview.py`（须 `delivery_ready` + 逐行 id/`0010`/`0020`；不含 SAP 联调）· 来源 [runs/20261204-1507-issue28-pr32-merge-210-smoke.md](runs/20261204-1507-issue28-pr32-merge-210-smoke.md) |
| C3b | #26 合并候选签收 | `node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package <同包> --accept-pr <PR号> [--zpp39a-merge-smoke]`（须绑定 GitHub PR；在 C3a 同判据上签发 210 回执；仍不上 253）· 来源 [runs/20261204-1725-issue26-accept210-pr-binding-210.md](runs/20261204-1725-issue26-accept210-pr-binding-210.md) |
| C3c | 版本合并 | C3b 通过后 `gh pr merge` 将分支合入 `main`；**运行身份以 `source_sha`/回执为准**，merge commit SHA 不得冒填为 build SHA · 来源 [runs/20261204-1824-issue26-pr34-merge-main-210.md](runs/20261204-1824-issue26-pr34-merge-main-210.md) |
| C4 | 回写 | PR 评论 + `runs/` 案例记录；主理人参与次数目标 = 0 |

## D. 自我改写（每轮内，不另设 Opus cron）

| 步 | 动作 |
|---|---|
| D1 | 案例记录时改 `PLAYBOOK` / `PITFALLS`（更好做法就写进清单） |
| D2 | 无任务或条目返工 → 整理轮（见 LOOP） |
| D3 | Opus 仅主理人发起纠偏对话时介入 |

## E. 定时闸

- 存量密钥跑通 `npm run once` 后：`schtasks-register.ps1`（每小时）+ `/ENABLE`。
- 任务包装器：`run-once-with-stock.ps1`（加载 cli.env）。
