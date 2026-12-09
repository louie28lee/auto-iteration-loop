# 20261209-1644 · issue #28 · SAP 消费闸行 preview_business_anomaly 与预览对齐

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（整理轮 `1120` 后第 5 工作轮；业务案例轮）。
- **意义**：核准 SAP 只读路由前，同会话消费候选须回显预览行的 `business_anomaly`（字段 `preview_business_anomaly`），`row_alignment` 暴露 `preview_business_anomaly_match`，210 冒烟可观测。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿消费行预览 business_anomaly 回显与 `row_alignment` 闸。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #146 开→210 部署 1.12.122→ZPP39A 冒烟含 `preview_business_anomaly_match`→accept210→合并 |
| 最可能卡 | 无（预览行本就有 `business_anomaly`；消费行此前未回显） |
| 存量 | `package-internal-deploy.js`、`internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、main @ PR #144 合并后 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/146（已合并）
- 分支：`feat/issue28-consume-row-preview-business-anomaly-20261209` · 运行 `source_sha=7c26ea34cfc73dd321d303ad965b0bf6e24414db`
- 部署包：`deployment/packages/repbom-1.12.122-20261209-164213-7c26ea34.tgz` · `artifact_id=0f4701608fe0333bd220a4044354e448`
- 离线：`cd backend && PYTHONPATH=. pytest tests/test_routing_fb_sap_consume_contract.py` → **48 passed**

## 验证

- **C2 部署**：`SUDA_ACCEPT_HOST=172.17.15.210 node scripts/internal-deploy-210.js deploy1 --package …` → **pass**
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`version=1.12.122` `delivery_ready=true`
- **C4 签收**：`accept210 --entry 210.5173 --accept-pr 146 --zpp39a-merge-smoke` → `deployment/receipts/210-accept-210-5173-0f4701608fe0333bd220a4044354e448.json`
- **C5 合并**：`gh pr merge 146` → main 含 #146

## 偏差

无

## 下一步

- #28 SAP 腿仍等外部路由证据；速达腿可继续消费闸可观测递进（如 `row_alignment` 显式核对 `material_match` / `final_vornr_match` 等已在 `all_aligned` 内但未单独冒烟断言的键）。
- 回退：槽上 `deploy1` 上一包（`artifact_id=be5e9e2676b5f786743d2a3dc5de50c2` / 1.12.121）或 revert `7c26ea34`。