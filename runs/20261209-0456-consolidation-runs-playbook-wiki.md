# 运行 · 2026-12-09 04:56 +0800

| 字段 | 值 |
|---|---|
| 选题 | 整理轮：距 `2225` 满 6 工作轮 · 核对 PLAYBOOK/PITFALLS/Wiki/CASES/ACCEPTANCE |
| 意义 | #28 连续六轮（PR #132–#135）已扩展预览侧消费闸与 210 冒烟；实例验收表述、RUNS 落盘与 Wiki 进化阶梯须与 runs 一致 |
| PR | https://github.com/louie28lee/auto-iteration-loop/pull/9（待开） |
| 210.5173 | n/a |
| 证据 | 对照 `runs/20261208-2325` 至 `20261209-0355`；未改 REPBOM 业务代码 |
| 新坑 | 无（`0030` 印证已有 C3b/D2） |
| 备注 | Mac mini Grok Build 整理轮 |

## 预测 vs 实际

- **预测**：六轮均为 #28 业务案例；需更新 `ACCEPTANCE`/`CASES`/`WIKI-HOME` §7；`RUNS.md` 可能指针缺详情；SAP 腿卡点不变。
- **实际**：与预测一致。**偏差**：发现 `RUNS.md` 已有 `2325`/`0030` 指针但仓内缺对应 `runs/` 文件；本轮补全并禁止再用 `2328`/`0038` 并行文件名。

## 上轮整理轮之后的工作轮（6 条）

| 文件 | PR | 案例 |
|---|---|---|
| `runs/20261208-2325-issue28-preview-item-order-210.md` | #132 | #28 预览行顺序与请求 id 一致 |
| `runs/20261209-0030-issue28-preview-vornr-order-210.md` | #133 | #28 final_vornr 序闸（云端·210 不可达·fail） |
| `runs/20261209-0142-issue28-preview-vornr-order-210.md` | #133 | #28 final_vornr 序闸 Mac mini 续验·pass |
| `runs/20261209-0249-issue28-preview-rules-version-coherence-210.md` | #134 | #28 预览行 rules_version 整批一致 |
| `runs/20261209-0355-issue28-preview-material-coherence-210.md` | #135 | #28 预览 material 请求回显一致 |

> 计数：PR #133 占两条运行记录（fail + 续验 pass），与 `runs/20261206-1915`/`2021` 双路径样本同类，合计 6 工作轮。

## PLAYBOOK / PITFALLS 核对

| 条目域 | 结论 |
|---|---|
| 仓根 `PITFALLS.md` 全表 | 均有出处；**无撤销** |
| `PLAYBOOK.md` B/C/D | 与六轮实践一致；D3 补 PR #133 落盘纪律与 `0456` 指针缺文件修正 |
| 实例 `PITFALLS.md` | 无新增；`0030`/`0142` 符合 C3b |
| 六轮 `runs/` 预测节 | 均存在；`0030` 偏差写环境路由；`0249`/`0355`/`2325` 偏差写「无」 |

## 实例 / Wiki

| 文件 | 变更 |
|---|---|
| `docs/WIKI-HOME.md` | §2 #28 位更新至 PR #135；新增 §7 本轮摘要 |
| `instances/cnld/CASES.md` | #28 速达腿事实至 `0355`；队列段补 2225 后六轮 |
| `instances/cnld/ACCEPTANCE.md` | ZPP39A 通过条件列 `preview_*` 预览闸 |

## #28 SAP 腿（复述卡点三件事）

1. **证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
2. **解除**：获准只读连接标识入库 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
3. **整理轮做不了**：真实 SAP 联调；下一工作轮仍须在证据齐备前复述上述事实或推进速达腿契约（若 issue 仍开放）。

```run-record
slug: consolidation-runs-playbook-wiki-20261209-r1
topic: 整理轮：2225 后 6 工作轮核对 PLAYBOOK/PITFALLS/Wiki/CASES/ACCEPTANCE
meaning: 对齐 #28 PR132-135 验收表述与 RUNS 落盘债，SAP 腿卡点不变
pr: https://github.com/louie28lee/auto-iteration-loop/pull/9
acceptance_210_5173: n/a
evidence: WIKI-HOME §7; ACCEPTANCE preview_* 闸; runs 2325-0355 补落盘
pitfalls_added: 无
notes: 合并后关闭或并入 PR #8 运行记录；下一工作轮按 CASES 续推 #28 或 #44/#45
```