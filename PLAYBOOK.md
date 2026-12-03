# 做法清单 · PLAYBOOK

最小可执行路径。改流程先改本文件，再跑下一轮。

## A. 本仓（自动迭代循环）

| 步 | 动作 | 命令 / 入口 |
|---|---|---|
| A1 | 拉最新循环说明 | `git -C E:\VSCODE\auto-iteration-loop pull --ff-only` |
| A2 | 读三件套 | `LOOP.md` · `PLAYBOOK.md` · `PITFALLS.md` |
| A3 | 看最近运行 | `RUNS.md` → 最近一条 `runs/*.md` |
| A4 | 执行一轮 | `npm run once`（需 `CURSOR_API_KEY`） |
| A5 | 推回本仓 | 脚本成功后 `git push`；失败不推空跑 |

## B. REPBOM 选题与施工

| 步 | 动作 | 注意 |
|---|---|---|
| B1 | 选题 | `gh issue list --repo louie28lee/REPBOM --label 结构优化` 或已有开放 PR；写「意义」 |
| B2 | 独立工作树 / 分支 | 不污染 IT01 主工作区脏树；冲突按依赖叠加，不交主理人选题 |
| B3 | 改码 + 本地测 | 只做可逆开发；禁 253 / SAP 写 / 镜像库 DDL |
| B4 | 开或更新 PR | GitHub 为唯一一致性来源；Draft→Ready 由判据决定 |

## C. 210.5173 全自动验收（本循环终点）

| 步 | 动作 | 注意 |
|---|---|---|
| C1 | 确认候选身份 | 源码 SHA / 包 `source_sha` / 不可伪造 |
| C2 | 部署到 210.5173 | 用 REPBOM 既有内部部署脚本；**仅 210**，不上 253 |
| C3 | 冒烟 | `http://172.17.15.210:5173/` + 后端 `/api/build-info` + 本任务业务判据 |
| C4 | 回写 | PR 评论 + `runs/` 案例记录；主理人参与次数目标 = 0 |

## D. Opus 日更纠偏

| 步 | 动作 |
|---|---|
| D1 | 读 `runs/` 最近记录与 `PITFALLS.md` |
| D2 | 只改本仓 `LOOP.md` / `PLAYBOOK.md` / `PITFALLS.md`（使下轮更好） |
| D3 | 直接提交推送；不改 REPBOM 产品码 |

## E. 定时闸

- 首轮真实运行（含 210.5173 通过）成功前：**计划任务保持 Disabled**。
- 成功后：启用 `AutoIteration-Loop-Once`（见 `executor/schtasks-register.ps1`）。
