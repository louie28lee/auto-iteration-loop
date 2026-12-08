# 运行 · 2026-12-08 22:25 +0800

| 字段 | 值 |
|---|---|
| 选题 | 整理轮：距 `1505` 满 6 工作轮 · 核对 PLAYBOOK/PITFALLS/Wiki/CASES/ACCEPTANCE |
| 意义 | #28 连续六轮（PR #126–#131）已改消费闸契约与 210 冒烟；实例验收表述与 Wiki 进化阶梯须与 runs 一致 |
| PR | https://github.com/louie28lee/auto-iteration-loop/pull/7（待开） |
| 210.5173 | n/a |
| 证据 | 对照 `runs/20261208-1553` 至 `2120`；未改 REPBOM 业务代码 |
| 新坑 | 实例坑 +1（`deploy1` 自定义 tgz 仍重打包 → accept 用 deploy 产出） |
| 备注 | 云端 Grok Build 整理轮 |

## 预测 vs 实际

- **预测**：六轮均为 #28 业务案例；PLAYBOOK 通用条目可保留；需更新 `ACCEPTANCE`/`CASES`/`WIKI-HOME` §6；SAP 腿卡点不变。
- **实际**：与预测一致。**偏差**：无。

## 上轮整理轮之后的工作轮（6 条）

| 文件 | PR | 案例 |
|---|---|---|
| `runs/20261208-1553-issue28-binding-header-coherence-210.md` | #126 | #28 绑定头整批一致 |
| `runs/20261208-1705-issue28-binding-line-keys-posnr-210.md` | #127 | #28 行键与 posnr 工序对齐 |
| `runs/20261208-1807-issue28-binding-stlkn-order-210.md` | #128 | #28 stlkn 请求序单调 |
| `runs/20261208-1911-issue28-binding-posnr-order-210.md` | #129 | #28 posnr 请求序单调 |
| `runs/20261208-2016-issue28-binding-idnrk-coherence-210.md` | #130 | #28 idnrk 唯一性 |
| `runs/20261208-2120-issue28-binding-keys-exact-210.md` | #131 | #28 绑定键与请求 id 精确匹配 |

## PLAYBOOK / PITFALLS 核对

| 条目域 | 结论 |
|---|---|
| 仓根 `PITFALLS.md` 全表 | 均有出处；**无撤销** |
| `PLAYBOOK.md` B/C/D | 与六轮实践一致；C4 补 `1553`（deploy 重打包） |
| 实例 `PITFALLS.md` | 补预包 vs deploy `artifact_id` 一行 |
| 六轮 `runs/` 预测节 | 均存在；`2120` 偏差写「无」；`1553` 记录 artifact_id 绕过 |

## 实例 / Wiki

| 文件 | 变更 |
|---|---|
| `docs/WIKI-HOME.md` | §2 #28 位更新至 PR #131；新增 §6 本轮摘要 |
| `instances/cnld/CASES.md` | #28 速达腿事实至 `2120`；队列段补 1505 后六轮 |
| `instances/cnld/ACCEPTANCE.md` | ZPP39A 通过条件列全量消费闸干跑闸 |

## #28 SAP 腿（复述卡点三件事）

1. **证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
2. **解除**：获准只读连接标识入库 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
3. **整理轮做不了**：真实 SAP 联调；下一工作轮仍须在证据齐备前复述上述事实或推进速达腿契约（若 issue 仍开放）。

```run-record
slug: consolidation-runs-playbook-wiki-20261208-r3
topic: 整理轮：1505 后 6 工作轮核对 PLAYBOOK/PITFALLS/Wiki/CASES
meaning: 对齐 #28 PR126-131 验收表述与 deploy 签收坑，SAP 腿卡点不变
pr: https://github.com/louie28lee/auto-iteration-loop/pull/7
acceptance_210_5173: n/a
evidence: WIKI-HOME §6; ACCEPTANCE 全量 binding 闸; runs 1553-2120
pitfalls_added: deploy1 自定义 tgz 仍重打包（实例坑）
notes: 合并后下一工作轮按 CASES 开放项续推；勿连续交付工具
```