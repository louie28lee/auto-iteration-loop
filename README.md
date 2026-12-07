# auto-iteration-loop · 自动迭代循环

Grok Build 承载的最小可用自动迭代循环：选题 → 看现状 → 定判据 → 做 → 验证 → 案例记录。

模式在仓根。某一次部署的系统、节点和案例在 `instances/<实例>/`。现行实例是 `instances/cnld/`。

| 文件 | 用途 |
|---|---|
| `LOOP.md` | 循环说明（价值观 + 决策机制 + 循环步 + 队列闸） |
| `PLAYBOOK.md` | 做法清单 |
| `PITFALLS.md` | 已修正的坑（通用） |
| `STOCK.md` | 存量盘点的方法 |
| `instances/cnld/` | CNLD 实例：节点、验收槽、案例卡点 |
| `RUNS.md` | 运行记录指针 |
| `runs/` | 每轮详情 |
| `executor/` | 执行器（无窗口；跑在实例节点图允许的工人上） |
| `docs/WIKI-HOME.md` | 共用 Wiki 首页（整理轮维护 · [issue #2](https://github.com/louie28lee/auto-iteration-loop/issues/2)） |

## 密钥

密钥放在该节点已有的用户环境或 `cli.env`，不提交进仓。先启用存量，不新建。

## 本地一轮

在实例节点图指定的执行器上，于本仓根执行该节点的 `run-once` 入口。验收槽、业务仓路径见 `instances/cnld/README.md`。

## 范围

不写生产、不写源业务系统、不改镜像库结构。上生产不在本循环内。本实例的对应禁写见 `instances/cnld/README.md`。
