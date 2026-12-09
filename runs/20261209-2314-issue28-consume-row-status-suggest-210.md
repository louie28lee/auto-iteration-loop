# 20261209-2314 · issue #28 · ZPP39A 干跑 consume_row status=suggest 可观测闸

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（整理轮 `1852` 后第 4 工作轮；业务案例轮）。
- **意义**：核准 SAP 只读路由前，210 验收须可观测成功消费路径每行 `status=suggest`，与 ASSINCOM 建议写入语义同源、干跑层可断言。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 `consume_row_status_suggest_coherence` 干跑暴露与 210 冒烟。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #151 开→210 部署 1.12.127→ZPP39A 冒烟含 `consume_row_status_suggest_coherence`→accept210→合并 |
| 最可能卡 | 干跑响应漏挂新闸字段或冒烟断言顺序误报 |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、main @ PR #150 合并后 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/151（已合并）
- 分支：`feat/issue28-consume-row-status-suggest-20261209` · 运行 `source_sha=f79b4c2002a6a14bcdfcafb9a4e0086095fe60a7`
- 部署包：`deployment/packages/repbom-1.12.127-20261209-231255-f79b4c20.tgz` · `artifact_id=067672aded5c18549803ae40ef9e3b33`
- 离线：`pytest tests/test_routing_fb_sap_consume_contract.py::test_consume_row_status_suggest_coherence_ok` 等 → **2 passed**

## 验证

- **C2 部署**：`SUDA_ACCEPT_HOST=172.17.15.210 node scripts/internal-deploy-210.js deploy1` → **pass**
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`version=1.12.127` `delivery_ready=true`；`line10/20_vornr=0010/0020`
- **C4 签收**：`accept210 --entry 210.5173 --accept-pr 151 --zpp39a-merge-smoke` → `deployment/receipts/210-accept-210-5173-067672aded5c18549803ae40ef9e3b33.json`
- **C5 合并**：`gh pr merge 151` → main 含 #151

## 偏差

无（干跑一次挂载成功；冒烟与签收一次通过）

## 下一步

- #28 SAP 腿仍等外部路由证据；速达腿可继续可观测递进（如消费批 `status=ok` 与行级一致闸）。
- 回退：槽上 `deploy1` 上一包（`artifact_id=6d230463ff28676ed2e38a1972572a56` / 1.12.126）或 revert `f79b4c20`。