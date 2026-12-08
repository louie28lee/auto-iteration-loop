# 运行 · 2026-12-08 15:05 +0800

| 字段 | 值 |
|---|---|
| 选题 | 整理轮：距 `0730` 满 6 工作轮 · 核对 PLAYBOOK/PITFALLS/Wiki/CASES/ACCEPTANCE |
| 意义 | `RUNS.md` 已指 0828–1345 但缺详情文件与 Wiki；#28 速达腿判定与 SAP 腿卡点需与 PR #123–#125 对齐 |
| PR | https://github.com/louie28lee/auto-iteration-loop/pull/6（待开） |
| 210.5173 | n/a |
| 证据 | 对照 `runs/20261208-0828` 至 `1345`；合入 12/07–12/08 未合并整理基线；未改 REPBOM |
| 新坑 | 实例 `PITFALLS` +1（`DEPLOY_NODE_HOST_REQUIRED` / `SUDA_ACCEPT_HOST`） |
| 备注 | 云端 Grok Build 整理轮；顶替长期 open 的 PR #4/#5 内容 |

## 预测 vs 实际

- **预测**：6 轮均为已登记业务（#44×3 + #28×3）；PLAYBOOK 无需撤销条目；补 runs 详情与 Wiki §5 即可。
- **实际**：与预测一致。**偏差**：main 在 `0730` 指针已存在但详情与 `docs/WIKI-HOME.md` 未落盘，本轮从 `feat/consolidation-round-20261208-wiki-playbook` 合入并延伸。

## 上轮整理轮之后的工作轮（6 条）

| 文件 | PR | 案例 |
|---|---|---|
| `runs/20261208-0828-issue44-canonical-hosts-connect-env-210.md` | #120 | #44 第二十七片 |
| `runs/20261208-0933-issue44-prometheus-scrape-connect-env-210.md` | #121 | #44 第二十八片 |
| `runs/20261208-1036-issue44-sap-rfc-connect-env-210.md` | #122 | #44 第二十九片 |
| `runs/20261208-1140-issue28-sap-consume-dry-run-210.md` | #123 | #28 队列闸回业务 |
| `runs/20261208-1245-issue28-sap-leg-row-alignment-210.md` | #124 | #28 行对齐 |
| `runs/20261208-1345-issue28-binding-alignment-210.md` | #125 | #28 绑定对齐 |

## PLAYBOOK / PITFALLS / Wiki / 实例

| 文件 | 变更 |
|---|---|
| `docs/WIKI-HOME.md` | 合入 §1–§4（原 PR #5）+ §5 本轮摘要 |
| `PITFALLS.md` | 补 `artifact_id`、无路由 deploy、Draft PR 出处 |
| `PLAYBOOK.md` | C2/C3b/C4 与整理轮一致 |
| `instances/cnld/CASES.md` | #28/#44/#45/#53 与队列闸段 |
| `instances/cnld/ACCEPTANCE.md` | ZPP39A 通过条件对齐 PR #123–#125 |
| `instances/cnld/PITFALLS.md` | 槽 env + `SUDA_ACCEPT_HOST` |
| `runs/` | 补 `20261207-2343`、`0730`、0828/0933/1036 详情 |

## #28

SAP **真实联调** 仍卡外部路由证据；速达腿干跑/行对齐/绑定对齐已在 210 验过。解除条件不变，见 `instances/cnld/CASES.md`。

```run-record
slug: consolidation-runs-playbook-wiki-20261208-r2
topic: 整理轮：0730 后 6 工作轮核对 PLAYBOOK/PITFALLS/Wiki/CASES
meaning: 对齐 runs 详情与验收表述，合并未合并整理 PR 基线
pr: https://github.com/louie28lee/auto-iteration-loop/pull/6
acceptance_210_5173: n/a
evidence: WIKI-HOME §5; CASES #28 PR125; runs 0828-1345
pitfalls_added: deploy1 缺 SUDA_ACCEPT_HOST（实例坑）
notes: 合并后关闭 PR #4/#5；下一工作轮按 CASES 开放片续推
```