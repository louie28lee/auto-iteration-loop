# 20261209-2204 · issue #28 · ZPP39A 干跑 preview_final_vornr 核准工序集闸

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（整理轮 `1852` 后第 3 工作轮；业务案例轮）。
- **意义**：核准 SAP 只读路由前，210 验收须可观测预览行 `final_vornr` 落在 ZPP39A 核准工序集 `{0010, 0020}`，与消费闸内 `bad_vornr` 阻断语义同源、干跑层可断言。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 `preview_final_vornr_allowed_coherence` 干跑暴露与 210 冒烟。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #150 开→210 部署 1.12.126→ZPP39A 冒烟含 `preview_final_vornr_allowed_coherence`→accept210→合并 |
| 最可能卡 | 干跑响应漏挂新闸字段或冒烟断言顺序在既有闸之前误报 |
| 存量 | `package-internal-deploy.js`、`internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、main @ PR #149 合并后 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/150（已合并）
- 分支：`feat/issue28-preview-final-vornr-allowed-20261209` · 运行 `source_sha=259124648ce604d84282800dbafaf4239f38204e`
- 部署包：`deployment/packages/repbom-1.12.126-20261209-220359-25912464.tgz` · `artifact_id=6d230463ff28676ed2e38a1972572a56`
- 离线：`pytest tests/test_routing_fb_sap_consume_contract.py::test_preview_final_vornr_allowed_coherence_ok` 等 → **2 passed**

## 验证

- **C2 部署**：`SUDA_ACCEPT_HOST=172.17.15.210 node scripts/internal-deploy-210.js deploy1` → **pass**
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`version=1.12.126` `delivery_ready=true`；`line10/20_vornr=0010/0020`
- **C4 签收**：`accept210 --entry 210.5173 --accept-pr 150 --zpp39a-merge-smoke` → `deployment/receipts/210-accept-210-5173-6d230463ff28676ed2e38a1972572a56.json`
- **C5 合并**：`gh pr merge 150` → main 含 #150

## 偏差

无（干跑一次挂载成功；冒烟与签收一次通过）

## 下一步

- #28 SAP 腿仍等外部路由证据；速达腿可继续可观测递进（如消费行 `status=suggest` 整批闸）。
- 回退：槽上 `deploy1` 上一包（`artifact_id=975c50bcd3bddf3865d481a8e8777c92` / 1.12.125）或 revert `25912464`。