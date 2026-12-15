# 运行 · 2026-12-16 07:30 +0800

| 字段 | 值 |
|---|---|
| 选题 | 整理轮：距 `2352` 满 6 工作轮 · 核对 PLAYBOOK/PITFALLS/Wiki/CASES/ACCEPTANCE |
| 意义 | PR #185 `consume_dry_run_gate_failure_blocked_coherence` 六轮 **续验**（代码 `d7463f08` 已开 PR）均因 Mac-mini **DKWAN Invalid / 无 172.17 路由** 未部署；须与 C3b、实例 VPN 坑对齐，并改正 runs 误引 `2349` 整理轮编号 |
| PR | https://github.com/louie28lee/auto-iteration-loop/pull/22 |
| 210.5173 | n/a |
| 证据 | 对照 `runs/20261216-0056` 至 `runs/20261216-0628`；REPBOM PR #185 开放、槽未升 2.0.6 |
| 新坑 | 无（VPN/iCloud 场景区块已记入实例 `PITFALLS.md`，与仓根 C3b 一致） |
| 备注 | Grok Build / Mac-mini 执行器整理轮 |

## 预测 vs 实际

- **预测**：六轮均为 #28 业务案例（非交付工具）；`ACCEPTANCE` 待 PR #185 pass 后补 `consume_dry_run_gate_failure_blocked_coherence`；实例 VPN 坑须补 `0413`/`0628` 出处；六轮 runs 整理轮前缀误写 `2349` 应改为 `2352`。
- **实际**：与预测一致。**偏差**：r7 整理（`2352`）曾开 PR #21 未合 main，本轮与 r8 同 PR 一并合入，避免计数分叉。

## 上轮整理轮之后的工作轮（6 条）

| 文件 | PR | 210 | 要点 |
|---|---|---|---|
| `runs/20261216-0056-issue28-consume-dry-run-gate-failure-blocked-210.md` | #185 实现 | fail | 本地闸 + 单测；GitHub/210 不可达 |
| `runs/20261216-0202-issue28-consume-dry-run-gate-failure-blocked-210.md` | #185 续验 | fail | rebase；210 仍不可达 |
| `runs/20261216-0306-issue28-consume-dry-run-gate-failure-blocked-210.md` | #185 续验 | fail | DKWAN 无效；无 172.17 路由 |
| `runs/20261216-0413-issue28-consume-dry-run-gate-failure-blocked-210.md` | #185 续验 | fail | iCloud 0B ovpn；DKWAN仍 Invalid |
| `runs/20261216-0524-issue28-consume-dry-run-gate-failure-blocked-210.md` | #185 续验 | fail | 无 auth.txt；IT01 不可达 |
| `runs/20261216-0628-issue28-consume-dry-run-gate-failure-blocked-210.md` | #185 续验 | fail | Ruijie 连上仍无 172.17 路由 |

（六轮同一开放 PR #185、同一 `source_sha=d7463f08`；属节点续验，**不是**连续六轮新合并。**不是**交付工具线。）

## PLAYBOOK / PITFALLS 核对

| 条目域 | 结论 |
|---|---|
| 仓根 `PITFALLS.md` 全表 | 均有出处；**无撤销** |
| `PLAYBOOK.md` C3b | 与六轮「不记包缺陷」一致；D3 补 PR #185 六续验样本 |
| 六轮 `runs/` 预测节 | 均存在；偏差均写路由/VPN 卡点（D2 非「无」） |
| 实例 `PITFALLS.md` | DKWAN/Ruijie、iCloud ovpn 行已含 `0306`/`0413`；补 `0524`/`0628` 出处 |

## 实例 / Wiki

| 文件 | 变更 |
|---|---|
| `docs/WIKI-HOME.md` | §2 注明 PR #185 开放待槽验；§14 本轮摘要 |
| `instances/cnld/CASES.md` | 开放 PR #185；2352 后六续验队列段 |
| `instances/cnld/ACCEPTANCE.md` | pass 前不写 blocked 闸（待 `runs` pass 后对齐） |
| `runs/` | 六文件整理轮前缀 `2349`→`2352` |

## #28 SAP 腿（复述卡点三件事）

1. **证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
2. **解除**：获准只读连接标识入库 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
3. **整理轮做不了**：真实 SAP 联调；下一工作轮在 VPN 恢复后续验 PR #185 或复述本卡点。

```run-record
slug: consolidation-runs-playbook-wiki-20261216-r8
topic: 整理轮：2352 后 6 工作轮核对 PLAYBOOK/PITFALLS/Wiki/CASES/ACCEPTANCE
meaning: PR185 六续验路由卡点文档化，合入滞留 r7，SAP 腿不变
pr: https://github.com/louie28lee/auto-iteration-loop/pull/22
acceptance_210_5173: n/a
evidence: WIKI §14; CASES PR185 开放; instances PITFALLS VPN; runs 0056-0628
pitfalls_added: 无
notes: VPN/DKWAN 恢复后续验 PR185；勿把六续验计作六轮新契约
```