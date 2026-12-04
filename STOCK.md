# 存量盘点 · STOCK

原则：先启用，再谈新建。先有节点图，再谈设计。已退役名称不入表。

更新：2026-12-04 14:10 +0800（Mac mini 执行器已启用 · IT01 保持停用）

## 0. 纪律（IT01）

| 规范名 | 角色 | 自动作业 |
|---|---|---|
| **IT01** | 生产力机器 + 调度核心 + 探索本体 | **禁止**。`AutoIteration-Loop-Once` 已 **Disabled**（只停用未删）。禁止弹窗、抢焦点。 |

偏思想的模拟（整理轮、预测与对照）→ **云端 Agent**；需要内网（`suda210` 等）的验证 → **内网工作节点**（非 IT01）。

---

## 1. 节点图（从存量取证）

证据来源：IT01 `~/.ssh/config(.d)` · `node-canonical-names.mdc` · 仪表盘 API 密钥名称（主理人/Opus 清单）· 本轮 SSH 探针 · `Shuda-*-EndpointRegister` / `com.shuda2026.macmini-endpoint-register`。

| 规范名 | 角色 | 能访问 | 适合跑 | 禁止跑 | 有人用？ | Cursor 密钥名（仪表盘） | 本轮探针 |
|---|---|---|---|---|---|---|---|
| **IT01** | 生产力 + 调度 + 探索本体 | GitHub · 内网（含 `suda210`）· 调度 SSH 出站 | 人机编排、探索、调度 | **任何自动 Loop / 弹窗作业** | **是**（主理人日常） | IT01 | 本机；`cli.env` 有密钥；任务已停用 |
| **Mac mini**（SSH `shuda-macmini`） | 常开对称加工 / **现行 Loop 工作轮执行器** | `suda210` 5173=200 · GitHub=200 · Node/npm/`gh` | **小时 Loop（LaunchAgent）** | 弹窗 GUI；生产写 `suda253`；SAP 写 | console 长登录；自动作业走无窗口 LaunchAgent | Mac-mini / Macmini | `~/.config/cursor/cli.env` 有存量 `CURSOR_API_KEY`；`com.shuda2026.auto-iteration-loop` interval=3600 **已 bootstrap** |
| **Suda-BUILD01**（SSH `suda-build01`） | 构建机 | `suda210`=200 · GitHub=200（重试） | 构建/打包；Loop 备选（需补 Node/密钥） | 有人交互装机时的抢焦点作业 | 倾向无人值守 | Suda-BUILD01 | **无** node/npm/gh；**无** cli.env |
| **LouiedeMacBook-Air** | 个人本 | （未本轮探针） | 人用开发 | 自动作业 | **是** | LouiedeMacBook-Air | 仅密钥名单 |
| **MBP**（SSH `shuda-mbp-intel`） | 个人本 | 本轮 host key 失败 | 人用 | 自动作业 | **是** | MBP | 未通 |
| **suda210** | 验证槽（双槽 5173/5174） | 内网应用 | 部署验收目标 | 当 Loop 执行器主机 | 服务常开 | — | 验证终点，不是执行器 |
| **suda253** | 生产 | 生产库 / 5173 生产入口 | 人授权后的上线 | Agent 自动写；Loop 内上生产 | 生产在用 | suda253 | 健康只读可；写须人闸 |
| **pmm19** | Linux 工人 | `suda210`=200 · GitHub=200（慢） | 通用程序 / 夜跑类 | 当 IT01 替代调度 UI | 无人值守倾向 | — | **无** cli.env |
| **A100**（`ldai` / `wms17029`） | GPU / Ollama | `suda210`=200 · GitHub 超时 | 本地推理 | Loop 全链路（缺 GitHub 稳达） | 算力服务 | A100 | GitHub 不稳 |
| **云端 Agent** | Grok Build 云端 | GitHub 强 · **无** 内网 `suda210` | **整理轮 / 思想模拟 / 预测对照** | 冒充已过 210 验收 | 云端 | （账号级） | **待学**接入 Loop 整理轮 |
| **lidaserver** | SAP 桥 / Gitea 等同机历史 | SAP 网关等 | SAP 相关 | Loop 主执行器 | 服务 | （旧名 101 已退役，不单列 101） | SSH 别名仍在 |
| **les3** | SAP 开发相关 | 内网 SAP | ADT 等 | Loop | — | — | SSH 有 |
| **huawangedge** | 边缘 | SMB 等 | 专项 | Loop | — | — | SSH 有 |
| **itm197** | 敏感信息 / 深信服 | 敏感源 | 凭票只读 | Loop；密钥进仓 | — | — | 规范名保留 |

**已退役不入图**：裸名 `101`（归入 `lidaserver`）、`pmm19-legacy` 旧址、密钥名单里的过时别名若与上表重复则只保留规范名。

### 1.1 执行器选型（本轮证据，不问人）

| 候选 | 210 | GitHub | 无人自动作业适配 | 密钥落盘 | 工具链 | 结论 |
|---|---|---|---|---|---|---|
| Mac mini | ✅ | ✅ | 常开工人；LaunchAgent 已装 | `~/.config/cursor/cli.env` 存量密钥 | Node/npm/`gh`/`agent` | **已选用并启用**：手动 once pass → 小时触发；IT01 任务保持 Disabled |
| Suda-BUILD01 | ✅ | ✅（重试） | 构建机 | 本机无 | 无 Node/npm | 备选 |
| IT01 | ✅ | ✅ | **禁止** | 有 | 有 | 只调度，不跑 |

---

## 2. Cursor API 密钥（落盘现态）

| 项 | 现态 | 路径 |
|---|---|---|
| IT01 落盘 | **有** len=69 前缀 `crsr_` | `%USERPROFILE%\.cursor\cli.env` · `C:\ShudaCore\secrets\cli.env`（同内容） |
| Mac mini 落盘 | **有** len=69 前缀 `crsr_`（从 IT01 存量启用，不新建） | `~/.config/cursor/cli.env` |
| Suda-BUILD01 落盘 | 无 cli.env | — |
| 仪表盘名称（存量名单，值不可回读） | Suda-BUILD01 · LouiedeMacBook-Air · Mac-mini · IT01 · MBP · suda253 · A100 · Macmini | 控制台 Integrations |

不新建密钥。执行器节点启用 = 使用已落盘存量值或把仪表盘已有密钥写入该节点 `cli.env`（本轮仅 IT01 落盘值可用）。

---

## 3. 计划任务 / SDK / remote（IT01 侧）

| 项 | 现态 |
|---|---|
| `AutoIteration-Loop-Once` | **Disabled**（2026-12-04 13:25；#19 已记） |
| `Shuda-IT01-EndpointRegister` | Ready（节点注册存量） |
| `Shuda-IT01-Rolling-Watch` 等 | Ready / 部分 Disabled |
| `@cursor/sdk` + 便携 Node22 | IT01 仓内已装 |
| GitHub `louie28lee/auto-iteration-loop` | origin 可达 |

---

## 4. Grok Build 能力（相对 Loop）

| 能力 | 用于 Loop？ | 状态 |
|---|---|---|
| Automations | 思想侧可学；不替代内网 210 | **待学** |
| Cloud Agent | **整理轮 / 模拟优先** | **待学**（本轮定角色，未接线） |
| Bugbot | 否 | **待学** |
| IT01 本地 SDK 定时 | **停用** | 已停 |
| Mac mini 本地 SDK | **工作轮执行器（现行）** | LaunchAgent 小时触发已开；手动 once 2026-12-04 13:58 pass |

---

## 5. 启用 vs 新建（节点迁移轮）

| 启用存量 | 新建（尽量少） |
|---|---|
| IT01 停用已有计划任务 | STOCK 节点图章节（文档） |
| Mac mini SSH / Node / LaunchAgents 机制 | Mac 上 clone 循环仓（若无） |
| 存量 `CURSOR_API_KEY` 启用到 Mac | bash 包装器（对等 PS1） |
| 云端 Agent = 整理轮/思想模拟角色 | — |

禁止：再在 IT01 上启用自动 Loop；禁止新建 API 密钥；思想模拟不占内网执行器。
