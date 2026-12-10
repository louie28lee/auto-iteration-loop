# 20261210-1515 · issue #28 · ZPP39A 干跑闸失败路径 consume status/message 同源闸

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（整理轮 `0952` 后第 5 工作轮；业务案例轮）。
- **意义**：上一轮 `gate_failure_nested` 约束闸失败时嵌套写闸元与顶层 `ok=false` 同源；本轮补上失败路径须携带可观测 **`status`（非 ok）/`message`（非空）/`rows`（空）**，避免「blocked 却无原因码」或携带半成候选行误导运维。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 `consume_dry_run_gate_failure_status_message_coherence` 暴露与 210 冒烟。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #165 开→210 部署 1.12.140→ZPP39A 冒烟含新闸→accept210→合并 |
| 最可能卡 | deploy 打包；冒烟一次通过 |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、main @ PR #163 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/165（已合并）
- 分支：`feat/issue28-consume-dry-run-gate-failure-status-message-20261210` · 运行 `source_sha=7d676e57d2873f1e72e238862d7d6de02c93bfa9`
- 部署包：`deployment/packages/repbom-1.12.140-20261210-151255-7d676e57.tgz` · `artifact_id=5221063422175e9f300a0cfac88f437d`
- 离线：`cd backend && PYTHONPATH=. pytest tests/test_routing_fb_sap_consume_contract.py -k status_message` → **4 passed**

## 验证

- **C2 部署**：`SUDA_ACCEPT_HOST=172.17.15.210 node scripts/internal-deploy-210.js deploy1` → **pass**
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`version=1.12.140` `delivery_ready=true`；`sap_leg_blocked=true`
- **C4 签收**：`accept210 --entry 210.5173 --accept-pr 165 --zpp39a-merge-smoke` → `deployment/receipts/210-accept-210-5173-5221063422175e9f300a0cfac88f437d.json`
- **C5 合并**：`gh pr merge 165` → main 含 #165

## 偏差

无。

## 下一步

- #28 SAP 腿仍等外部路由证据；速达腿可继续失败路径 `dry_run` 与嵌套同源闸或 SAP 卡点下全量本地闸联合不变量。
- 回退：槽上上一包（`artifact_id=925face3537db30d067c960ce86b6bf4` / 1.12.139）或 revert `7d676e57`。