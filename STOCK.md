# 存量盘点 · STOCK（只读 · 2026-12-04 11:05 +0800 · IT01）

原则：先启用，再谈新建。本文件只记「有什么 / 在哪 / 是否已用于 Loop」。

## 1. Cursor API 密钥

| 项 | 现态 | 路径 / 证据 | Loop 用途 |
|---|---|---|---|
| `CURSOR_API_KEY`（用户/机器环境变量） | **未设** | `HKCU\Environment`、Process Env 均无 | 计划任务默认读不到 |
| `CURSOR_API_KEY`（cli 存量） | **有** · len=69 · 前缀 `crsr_` | `%USERPROFILE%\.cursor\cli.env` | **本机 IT01 存量密钥**（agent CLI 同机登录 `louie28@gmail.com`） |
| `%USERPROFILE%\.cursor\.env` | 有 Langfuse 键；`LANGFUSE_TRACING_ENVIRONMENT` 含 **IT01** | 非 Cursor SDK 密钥 | 观测面存量，非 SDK |
| `%USERPROFILE%\.cursor\sdk\auth.json` | 无 | — | 未用 |
| 名称字面含「IT01」的独立密钥文件 | 本轮未找到 | 搜 User/ShudaCore/自动迭代仓深度 4 | — |

结论：不新建密钥。启用方式 = 执行器 / 计划任务启动时 **source `cli.env`**（或一次性写入用户环境变量指向同一存量值）。

## 2. 计划任务 / SDK / remote

| 项 | 现态 | 备注 |
|---|---|---|
| `AutoIteration-Loop-Once` | 已注册 · **Disabled** · 每日 03:30 | 任务动作已指向便携 Node22 + `executor/run-once.mjs`；Last Result=267011（从未成功跑） |
| 其他 Shuda/IT01 任务 | 多条 Ready（Rolling / EndpointRegister 等） | 证明 schtasks 可用；本轮不改它们 |
| 便携 Node 22 | 有 | `E:\VSCODE\auto-iteration-loop\.tools\node-v22.23.5-win-x64\node.exe` |
| `@cursor/sdk` | 已装 | `package.json` → `^1.5.3`；`node_modules/@cursor/sdk` 存在 |
| `agent` CLI | 已登录 | `louie28@gmail.com` · 2026.11.22-e9042b2 |
| GitHub remote（循环仓） | `origin` → `louie28lee/auto-iteration-loop` | `gh` 身份 `louie28lee` |
| REPBOM remotes | `origin`/`github` → GitHub；`gitea` 仍在 | Loop 一致性以 GitHub 为准 |

## 3. Grok Build 已开通、尚未用于 Loop 的能力

| 能力 | 账号侧 | 用于 Loop？ | 状态 |
|---|---|---|---|
| Automations（定时/GitHub 事件） | 控制台可进（#19 启动验证） | 否（Opus 日更已取消；工作轮改 IT01 计划任务） | **待学**（非本轮启用） |
| Cloud Agent | 同账号曾开 Draft PR（如 #29） | 否（内网 210 不可达） | **待学**（云端补 GitHub；210 仍靠本机） |
| Bugbot / PR 评论工具 | Repos 已 enable | 否 | **待学** |
| Cursor SDK 本地模式 | 包已装、密钥在 cli.env | **本轮启用目标** | 启用中 |
| `npm run once` / 每小时 schtasks | 脚本与任务骨架已有 | Disabled → 本轮要开 | 启用中 |

## 4. 启用 vs 新建（本轮记账）

| 启用存量 | 新建（应尽量少） |
|---|---|
| cli.env 密钥 | （禁止新建 API 密钥） |
| AutoIteration 任务骨架 | 若改触发为每小时 = 改配置，非新建密钥 |
| @cursor/sdk + Node22 | STOCK.md 本文件（盘点文档） |
| gh / GitHub remotes | REPBOM 标签「自动迭代」（入队用，非密钥） |

若本周「新建」条数 > 「启用存量」条数 → 停新建，先消化本文件。
