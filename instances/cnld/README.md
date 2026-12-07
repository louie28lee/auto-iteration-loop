# 实例 · CNLD

本目录只放 **CNLD 这一次部署** 的事实：系统、节点、验收槽、进行中的案例。方法、判据、流程在仓根 `LOOP.md` / `PLAYBOOK.md` / `PITFALLS.md`。

界线来源：主轴 v1.9.3（2026-12-04 15:06）——代码与模式不内嵌本实例的数据与凭据；CNLD 是这些模式的一个部署实例。整理轮：`runs/20261205-0034-dreaming-asset-boundary.md` · `runs/20261207-2343-consolidation-runs-playbook-wiki.md` · `runs/20261208-0730-consolidation-runs-playbook-wiki.md`。

| 文件 | 内容 |
|---|---|
| `NODES.md` | 节点图与密钥落盘位置 |
| `ACCEPTANCE.md` | 验收槽、签收命令、业务冒烟入口 |
| `CASES.md` | 进行中案例与卡点（含 #28） |
| `PITFALLS.md` | 只在本实例出现过的环境坑 |

## 本实例禁写

- 生产节点 `suda253` 写操作
- SAP 写操作
- 镜像库结构变更
- 凭据进 Git

## 代码仓绑定（配置，不是模式）

| 项 | 值 |
|---|---|
| 业务代码仓 | `louie28lee/REPBOM` |
| Mac 工作区 | `~/work/REPBOM`（执行器环境变量 `REPBOM_REPO`） |
| 验收槽 | `210.5173` = `http://172.17.15.210:5173` |
| 运行记录字段 | `acceptance_210_5173`（沿用此名，指本验收槽） |
