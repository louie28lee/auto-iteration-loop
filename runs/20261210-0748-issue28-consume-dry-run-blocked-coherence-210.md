# 20261210-0748 · issue #28 · ZPP39A 干跑 consume.blocked 与 ok 同源闸

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（整理轮 `0225` 后第 5 工作轮；业务案例轮）。
- **意义**：核准 SAP 只读路由前，210 须在干跑响应内可观测「消费闸成功与失败时 `consume.blocked` 与 `ok` 同源」，避免 SAP 腿接线后成功/阻断语义不一致、同会话难以对账。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 `consume_dry_run_blocked_coherence` 干跑暴露与 210 冒烟。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #158 开→210 部署 1.12.134→ZPP39A 冒烟含 `consume_dry_run_blocked_coherence`→accept210→合并 |
| 最可能卡 | router 漏挂字段或与 `consume_batch_status_ok_coherence` 的 blocked 断言重复但仍需独立键可读 |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、main @ PR #157 合并后 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/158（已合并）
- 分支：`feat/issue28-consume-dry-run-blocked-coherence-20261210` · 运行 `source_sha=a76d92bc0e53980a06c0a2bce8af2b786c7e02fe`
- 部署包：`deployment/packages/repbom-1.12.134-20261210-074307-a76d92bc.tgz` · `artifact_id=6d4bf64c95e79d4eef5d5514a6cdbce5`
- 离线：`cd backend && PYTHONPATH=. pytest tests/test_routing_fb_sap_consume_contract.py -k consume_dry_run_blocked_coherence` → **4 passed**

## 验证

- **C2 部署**：`SUDA_ACCEPT_HOST=172.17.15.210 node scripts/internal-deploy-210.js deploy1` → **pass**
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`version=1.12.134` `delivery_ready=true`；`line10/20_vornr=0010/0020`
- **C4 签收**：`accept210 --entry 210.5173 --accept-pr 158 --zpp39a-merge-smoke` → `deployment/receipts/210-accept-210-5173-6d4bf64c95e79d4eef5d5514a6cdbce5.json`
- **C5 合并**：`gh pr merge 158` → main 含 #158

## 偏差

无（API 接线与冒烟、签收一次通过）

## 下一步

- #28 SAP 腿仍等外部路由证据；速达腿可继续干跑 `sap_leg_blocked` 与实例 boundary 同源可观测，或失败路径嵌套字段递进。
- 回退：槽上上一包（`artifact_id=7779f371438ad9b51c103c0cad6a6f61` / 1.12.133）或 revert `a76d92bc`。