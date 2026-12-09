# 20261209-0249 · issue #28 · SAP 消费闸预览行 rules_version 整批一致

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（业务案例轮）。
- **意义**：核准 SAP 只读路由前，同会话消费须确认预览每行显式携带与整批一致的 `rules_version`（不得用批头补齐缺行）；干跑暴露 `preview_rules_version_coherence`，210 冒烟可观测，避免混版规则写入 ASSINCOM。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 rules_version 闸与离线单测。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #134 开→210 部署 1.12.111→ZPP39A 冒烟含 `preview_rules_version_coherence`→accept210→合并 |
| 最可能卡 | 无（210 本机可达；离线闸逻辑与前序 #132/#133 同型） |
| 存量 | `package-internal-deploy.js`、`internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、main @ PR #133 `ac5e8342` |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/134（已合并）
- 分支：`feat/issue28-preview-rules-version-coherence-20261209` · 运行 `source_sha=3582dde20ee45adefa05d1ff1e410509e02ead86`
- 部署包：`deployment/packages/repbom-1.12.111-20261209-024713-3582dde2.tgz` · `artifact_id=440bbd627e73ea13be694890db9beab0`
- 离线：`pytest backend/tests/test_routing_fb_sap_consume_contract.py` → **35 passed**

## 验证

- **C2 部署**：`SUDA_ACCEPT_HOST=172.17.15.210 node scripts/internal-deploy-210.js deploy1 --package …` → **pass**
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`version=1.12.111` `delivery_ready=true`
- **C4 签收**：`accept210 --entry 210.5173 --accept-pr 134 --zpp39a-merge-smoke` → `deployment/receipts/210-accept-210-5173-440bbd627e73ea13be694890db9beab0.json`
- **C5 合并**：`gh pr merge 134` → main 含 #134

## 偏差

无

## 下一步

- #28 SAP 腿仍等外部路由证据；速达腿可继续消费闸可观测递进。
- 回退：槽上 `deploy1` 上一包或 revert `3582dde2`（已签收，一般不回退除非冒烟回归失败）。