# 20261209-2105 · issue #28 · ZPP39A 干跑 consume_write_eligible 可观测闸

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（整理轮 `1852` 后第 1 工作轮；业务案例轮）。
- **意义**：核准 SAP 只读路由前，210 验收须可观测成功消费路径上每行 `write_eligible` 与请求 id 一一对应，避免干跑通过但写资格不可解释。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 `consume_write_eligible_coherence` 干跑暴露与 210 冒烟。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #149 开→210 部署 1.12.125→ZPP39A 冒烟含 `consume_write_eligible_coherence`→accept210→合并 |
| 最可能卡 | 干跑响应字段漏挂或冒烟顺序在 `consume.ok=false` 路径误断言 |
| 存量 | `package-internal-deploy.js`、`internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、main @ PR #148 合并后 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/149（已合并）
- 分支：`feat/issue28-consume-write-eligible-coherence-20261209` · 运行 `source_sha=18c59cc1d1abe8205ce619d93c78db0e65cc104c`
- 部署包：`deployment/packages/repbom-1.12.125-20261209-210001-18c59cc1.tgz` · `artifact_id=975c50bcd3bddf3865d481a8e8777c92`
- 离线：`cd backend && PYTHONPATH=. pytest tests/test_routing_fb_sap_consume_contract.py::test_consume_write_eligible_coherence_ok` → **1 passed**

## 验证

- **C2 部署**：`SUDA_ACCEPT_HOST=172.17.15.210 node scripts/internal-deploy-210.js deploy1 --package …` → **pass**
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`version=1.12.125` `delivery_ready=true`
- **C4 签收**：`accept210 --entry 210.5173 --accept-pr 149 --zpp39a-merge-smoke` → `deployment/receipts/210-accept-210-5173-975c50bcd3bddf3865d481a8e8777c92.json`
- **C5 合并**：`gh pr merge 149` → main 含 #149

## 偏差

无（干跑一次挂载成功；冒烟与签收一次通过）

## 下一步

- #28 SAP 腿仍等外部路由证据；速达腿可继续可观测递进（如 `preview_final_vornr` 合法值闸或消费行 `status` 与预览对齐）。
- 回退：槽上 `deploy1` 上一包（`artifact_id=facddca0701ccbb0702838511bdaf3fc` / 1.12.124）或 revert `18c59cc1`。