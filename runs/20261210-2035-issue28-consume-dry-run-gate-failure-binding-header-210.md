# 20261210-2035 · issue #28 · ZPP39A 干跑闸失败路径 binding_header 缺席闸

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（整理轮 `1719` 后第 3 工作轮；业务案例轮）。
- **意义**：失败路径已校验嵌套字段、status/message、dry_run、write_eligible、SAP 腿不变量；本轮新增 **`consume_dry_run_gate_failure_binding_header_coherence`**，保证闸失败时 `consume` 不得回显 BOM 绑定头，避免半成功态误导下游。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿失败路径 binding_header 缺席闸与 210 冒烟。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #172 开→210 部署 1.12.144→ZPP39A 冒烟含新闸→accept210→合并 |
| 最可能卡 | deploy 打包 ~85s；冒烟一次通过 |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、main @ PR #170 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/172（已合并）
- 分支：`feat/issue28-consume-dry-run-gate-failure-binding-header-20261210` · 运行 `source_sha=d537dd40726d5b0c6f226b8ce71fd355466a8061`
- 部署包：`deployment/packages/repbom-1.12.144-20261210-203332-d537dd40.tgz` · `artifact_id=1c4eb07234b1b6237c9b25722ce8cbdf`
- 离线：`cd backend && PYTHONPATH=. pytest tests/test_routing_fb_sap_consume_contract.py -k gate_failure_binding_header` → **4 passed**

## 验证

- **C2 部署**：`SUDA_ACCEPT_HOST=172.17.15.210 node scripts/internal-deploy-210.js deploy1` → **pass**
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`version=1.12.144` `delivery_ready=true`；`sap_leg_blocked=true`
- **C4 签收**：`accept210 --entry 210.5173 --accept-pr 172 --zpp39a-merge-smoke` → `deployment/receipts/210-accept-210-5173-1c4eb07234b1b6237c9b25722ce8cbdf.json`
- **C5 合并**：`gh pr merge 172` → main 含 #172

## 偏差

无。

## 下一步

- #28 SAP 腿仍等外部路由证据；速达腿可继续失败路径 `write_called` 显式闸或成功路径下一道对齐闸。
- 回退：槽上上一包（`artifact_id=81832b5fd47c72f7562ca207554c0ae8` / 1.12.143）或 revert `d537dd40`。