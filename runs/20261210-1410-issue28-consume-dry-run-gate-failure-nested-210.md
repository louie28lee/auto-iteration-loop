# 20261210-1410 · issue #28 · ZPP39A 干跑闸失败路径 consume 嵌套字段同源闸

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（整理轮 `0952` 后第 4 工作轮；业务案例轮）。
- **意义**：上一磨 `sap_leg_blocked_suda_gate` 保证 SAP 卡点下本地闸全过时速达仍通过；本轮补上**闸失败路径**时顶层 `ok=false` 与 `consume` 嵌套写闸元（`ok/blocked/writable/p_write/write_called/write_result`）须同源，避免失败响应字段自相矛盾、误判为可写或已写。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 `consume_dry_run_gate_failure_nested_coherence` 暴露与 210 冒烟。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #163 开→210 部署 1.12.139→ZPP39A 冒烟含新闸→accept210→合并 |
| 最可能卡 | deploy 无锁；冒烟一次通过 |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、main @ PR #162 合并后 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/163（已合并）
- 分支：`feat/issue28-consume-dry-run-gate-failure-nested-20261210` · 运行 `source_sha=c26e744733b6d7ee51e1880e04645d29e7a4a2ef`
- 部署包：`deployment/packages/repbom-1.12.139-20261210-140746-c26e7447.tgz` · `artifact_id=925face3537db30d067c960ce86b6bf4`
- 离线：`cd backend && PYTHONPATH=. pytest tests/test_routing_fb_sap_consume_contract.py -k gate_failure_nested` → **4 passed**

## 验证

- **C2 部署**：`SUDA_ACCEPT_HOST=172.17.15.210 node scripts/internal-deploy-210.js deploy1` → **pass**
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`version=1.12.139` `delivery_ready=true`；`sap_leg_blocked=true`
- **C4 签收**：`accept210 --entry 210.5173 --accept-pr 163 --zpp39a-merge-smoke` → `deployment/receipts/210-accept-210-5173-925face3537db30d067c960ce86b6bf4.json`
- **C5 合并**：`gh pr merge 163` → main 含 #163

## 偏差

无。

## 下一步

- #28 SAP 腿仍等外部路由证据；速达腿可继续扩展 SAP 卡点下「全量本地闸」联合不变量或失败路径 status/message 同源闸。
- 回退：槽上上一包（`artifact_id=6dff2ebc094ab4a3ab7598a3c8ef357a` / 1.12.138）或 revert `c26e7447`。