# 20261209-0707 · issue #28 · SAP 消费闸行 level2_hit 与预览对齐

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（业务案例轮）。
- **意义**：核准 SAP 只读路由前，同会话消费须确认消费候选行 `level2_hit` 与同 id 预览一致；`row_alignment` 暴露 `level2_hit_match`，210 冒烟可观测。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 `row_alignment` level2 闸与离线单测。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #137 开→210 部署 1.12.114→ZPP39A 冒烟含 `level2_hit_match`→accept210→合并 |
| 最可能卡 | 无（210 本机可达；消费行本就回显预览 level2_hit） |
| 存量 | `package-internal-deploy.js`、`internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、main @ PR #136 合并后 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/137（已合并）
- 分支：`feat/issue28-consume-row-level2-hit-20261209` · 运行 `source_sha=180744dcb24194730e28b0da1b1f472a33eabf55`
- 部署包：`deployment/packages/repbom-1.12.114-20261209-070615-180744dc.tgz` · `artifact_id=8872c8f375ae8eb06ef4e27902875b1b`
- 离线：`cd backend && PYTHONPATH=. pytest tests/test_routing_fb_sap_consume_contract.py` → **40 passed**

## 验证

- **C2 部署**：`SUDA_ACCEPT_HOST=172.17.15.210 node scripts/internal-deploy-210.js deploy1 --package …` → **pass**
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`version=1.12.114` `delivery_ready=true`
- **C4 签收**：`accept210 --entry 210.5173 --accept-pr 137 --zpp39a-merge-smoke` → `deployment/receipts/210-accept-210-5173-8872c8f375ae8eb06ef4e27902875b1b.json`
- **C5 合并**：`gh pr merge 137` → main 含 #137

## 偏差

无

## 下一步

- #28 SAP 腿仍等外部路由证据；速达腿可继续消费闸可观测递进。
- 回退：槽上 `deploy1` 上一包（`artifact_id=1e52685649c250c66ed37f5f32d27c07` / 1.12.113）或 revert `180744dc`。