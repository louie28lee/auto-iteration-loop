# 20261209-1956 · issue #28 · ZPP39A 预览 prefix 与 material 推导一致闸

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（整理轮 `1852` 后第 1 工作轮；业务案例轮）。
- **意义**：同会话消费前除 material/description 回显一致外，须保证预览 `prefix` 由请求 `material` 确定性推导，避免一级规则键漂移导致 SAP 批量对齐假通过。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 `preview_prefix_coherence` 闸与 210 冒烟。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #148 开→210 部署 1.12.124→ZPP39A 冒烟含 `preview_prefix_coherence`→accept210→合并 |
| 最可能卡 | 消费闸新增阻塞逻辑误伤正常冒烟（与 material 闸叠放） |
| 存量 | `package-internal-deploy.js`、`internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、main @ PR #147 合并后 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/148（已合并）
- 分支：`feat/issue28-preview-prefix-coherence-20261209` · 运行 `source_sha=9e997b6867a1156d3cc235e4d0cb9000c3aaadc8`
- 部署包：`deployment/packages/repbom-1.12.124-20261209-195341-9e997b68.tgz` · `artifact_id=facddca0701ccbb0702838511bdaf3fc`
- 离线：`cd backend && PYTHONPATH=. pytest tests/test_routing_fb_sap_consume_contract.py::test_preview_prefix_coherence_ok` → **1 passed**

## 验证

- **C2 部署**：`SUDA_ACCEPT_HOST=172.17.15.210 node scripts/internal-deploy-210.js deploy1 --package …` → **pass**
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`version=1.12.124` `delivery_ready=true`
- **C4 签收**：`accept210 --entry 210.5173 --accept-pr 148 --zpp39a-merge-smoke` → `deployment/receipts/210-accept-210-5173-facddca0701ccbb0702838511bdaf3fc.json`
- **C5 合并**：`gh pr merge 148` → main 含 #148

## 偏差

无（消费闸未误伤；冒烟一次通过）

## 下一步

- #28 SAP 腿仍等外部路由证据；速达腿可继续 request/response 一致闸递进（如 `consume_row_order` 或 `write_eligible` 可观测闸）。
- 回退：槽上 `deploy1` 上一包（`artifact_id=12587b60e3b53e096f98ee6f7e03b673` / 1.12.123）或 revert `9e997b68`。