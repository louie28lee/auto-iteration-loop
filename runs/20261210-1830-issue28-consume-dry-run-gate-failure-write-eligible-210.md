# 20261210-1830 · issue #28 · ZPP39A 干跑闸失败路径 write_eligible 行禁止闸

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（整理轮 `1719` 后第 1 工作轮；业务案例轮）。
- **意义**：失败路径已校验嵌套字段、status/message 与 dry_run 同源；本轮新增 **`consume_dry_run_gate_failure_write_eligible_coherence`**，保证闸失败时不携带 `write_eligible` 行或残留 `consume.rows`，避免误将失败响应当成可写批量。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿失败路径 write_eligible 闸与 210 冒烟。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #168 开→210 部署 1.12.142→ZPP39A 冒烟含新闸→accept210→合并 |
| 最可能卡 | deploy 打包 ~80s；冒烟一次通过 |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、main @ PR #166 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/168（已合并）
- 分支：`feat/issue28-consume-dry-run-gate-failure-write-eligible-20261210` · 运行 `source_sha=8f3594002474784a6a2a83fd154344e98bbba6b9`
- 部署包：`deployment/packages/repbom-1.12.142-20261210-182428-8f359400.tgz` · `artifact_id=f6d594cc78b0fbd4a422a16ea43f3d91`
- 离线：`cd backend && PYTHONPATH=. pytest tests/test_routing_fb_sap_consume_contract.py -k gate_failure_write_eligible` → **4 passed**

## 验证

- **C2 部署**：`SUDA_ACCEPT_HOST=172.17.15.210 node scripts/internal-deploy-210.js deploy1` → **pass**
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`version=1.12.142` `delivery_ready=true`；`sap_leg_blocked=true`
- **C4 签收**：`accept210 --entry 210.5173 --accept-pr 168 --zpp39a-merge-smoke` → `deployment/receipts/210-accept-210-5173-f6d594cc78b0fbd4a422a16ea43f3d91.json`
- **C5 合并**：`gh pr merge 168` → main 含 #168

## 偏差

无。

## 下一步

- #28 SAP 腿仍等外部路由证据；速达腿可继续失败路径 sap_leg 不变量或 p_write/write_called 显式闸。
- 回退：槽上上一包（`artifact_id=a29e98adf23ac975286112e5e45fc6fc` / 1.12.141）或 revert `8f359400`。