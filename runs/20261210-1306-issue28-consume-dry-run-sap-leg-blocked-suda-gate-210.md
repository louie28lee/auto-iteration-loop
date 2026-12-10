# 20261210-1306 · issue #28 · ZPP39A 干跑 SAP 腿卡点下本地闸全过时速达须通过

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（整理轮 `0952` 后第 3 工作轮；业务案例轮）。
- **意义**：外部 SAP 只读路由未准时，`sap_leg_blocked` 仅标示 SAP 腿不可联调；行/绑定本地闸全过时速达消费干跑须仍 `ok` 且 `consume.blocked=false`，避免把路由卡点误当成速达闸失败。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 `consume_dry_run_sap_leg_blocked_suda_gate_coherence` 干跑暴露与 210 冒烟。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #162 开→210 部署 1.12.138→ZPP39A 冒烟含新闸→accept210→合并 |
| 最可能卡 | deploy 无锁；冒烟一次通过 |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、main @ PR #161 合并后 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/162（已合并）
- 分支：`feat/issue28-consume-dry-run-sap-leg-blocked-suda-gate-20261210` · 运行 `source_sha=aab5e68d9ebd69c232601562c3f5cb257857a3d2`
- 部署包：`deployment/packages/repbom-1.12.138-20261210-130352-aab5e68d.tgz` · `artifact_id=6dff2ebc094ab4a3ab7598a3c8ef357a`
- 离线：`cd backend && PYTHONPATH=. pytest tests/test_routing_fb_sap_consume_contract.py -k sap_leg_blocked_suda_gate` → **4 passed**

## 验证

- **C2 部署**：`SUDA_ACCEPT_HOST=172.17.15.210 node scripts/internal-deploy-210.js deploy1` → **pass**
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`version=1.12.138` `delivery_ready=true`；`sap_leg_blocked=true`
- **C4 签收**：`accept210 --entry 210.5173 --accept-pr 162 --zpp39a-merge-smoke` → `deployment/receipts/210-accept-210-5173-6dff2ebc094ab4a3ab7598a3c8ef357a.json`
- **C5 合并**：`gh pr merge 162` → main 含 #162

## 偏差

无。

## 下一步

- #28 SAP 腿仍等外部路由证据；速达腿可继续闸失败路径嵌套字段或写闸元打包。
- 回退：槽上上一包（`artifact_id=f3b153deb6dfe978922a25b591818cfe` / 1.12.137）或 revert `aab5e68d`。