# 20261209-0602 · issue #28 · SAP 消费闸预览 description 请求回显一致

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（业务案例轮）。
- **意义**：核准 SAP 只读路由前，二级规则依赖物料描述文本；同会话消费须确认请求 `description` 与预览回显按 id 非空且完全一致；干跑暴露 `preview_description_coherence`，消费候选行回显 `description`，210 冒烟可观测。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 description 闸与离线单测。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #136 开→210 部署 1.12.113→ZPP39A 冒烟含 `preview_description_coherence`→accept210→合并 |
| 最可能卡 | 无（210 本机可达；闸逻辑与 #135 material 同型） |
| 存量 | `package-internal-deploy.js`、`internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、main @ PR #135 合并后 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/136（已合并）
- 分支：`feat/issue28-preview-description-coherence-20261209` · 运行 `source_sha=58c19fd9b0f1ab783bddcf6c2b83376d8720e6d2`
- 部署包：`deployment/packages/repbom-1.12.113-20261209-060046-58c19fd9.tgz` · `artifact_id=1e52685649c250c66ed37f5f32d27c07`
- 离线：`PYTHONPATH=. pytest backend/tests/test_routing_fb_sap_consume_contract.py` → **39 passed**

## 验证

- **C2 部署**：`SUDA_ACCEPT_HOST=172.17.15.210 node scripts/internal-deploy-210.js deploy1 --package …` → **pass**
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`version=1.12.113` `delivery_ready=true`
- **C4 签收**：`accept210 --entry 210.5173 --accept-pr 136 --zpp39a-merge-smoke` → `deployment/receipts/210-accept-210-5173-1e52685649c250c66ed37f5f32d27c07.json`
- **C5 合并**：`gh pr merge 136` → main 含 #136

## 偏差

无

## 下一步

- #28 SAP 腿仍等外部路由证据；速达腿可继续消费闸可观测递进。
- 回退：槽上 `deploy1` 上一包（`artifact_id=1a1494ea40eec285197b84db14b6f926` / 1.12.112）或 revert `58c19fd9`。