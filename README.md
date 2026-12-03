# auto-iteration-loop · 自动迭代循环

Grok Build 承载的最小可用自动迭代循环：选题 → 看现状 → 定判据 → 做 → 验证 → 案例记录。

| 文件 | 用途 |
|---|---|
| `LOOP.md` | 循环说明（价值观 + 决策机制 + 循环步） |
| `PLAYBOOK.md` | 做法清单 |
| `PITFALLS.md` | 已修正的坑索引 |
| `RUNS.md` | 运行记录指针 |
| `runs/` | 每轮案例详情 |
| `executor/` | IT01 本地执行器（Cursor SDK） |

## 主理人唯一动作

在 [Cursor Dashboard → API Keys](https://cursor.com/dashboard?tab=integrations) 生成密钥，写入本机用户环境变量 `CURSOR_API_KEY`（不要提交进仓）。

## 本地一轮

```powershell
cd E:\VSCODE\auto-iteration-loop
npm install
npm run once
```

首轮真实运行通过 210.5173 前，计划任务保持禁用。

## 范围

不碰 253 写、SAP 写、镜像库结构。上生产不在本循环内。
