# 20261208-2328 · issue #28 · SAP 消费闸预览行顺序与请求 id 一致

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28**（PR #131 已合后速达腿下一步；业务案例轮）。
- **意义**：同会话消费时预览响应行顺序须与请求 id 列表一致，否则 `preview_item_order_mismatch` 整批不写；可写候选按请求顺序输出，为后续 ASSINCOM 与 SAP BOM 请求序对齐。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿预览行序闸与冒烟。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #132 合并；210 冒烟含 `preview_item_order`；accept210 绑定 PR 132 |
| 最可能卡 | 乱序预览曾为正向用例，单测语义变更需全绿后再打包 |
| 存量 | `internal-deploy-210.js` + `SUDA_ACCEPT_HOST=172.17.15.210`、`smoke_zpp39a_routing_preview.py`、main @ PR #131 `5b5a9619` |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/132（已 squash merge）
- 分支：`feat/issue28-consume-row-request-order-20261208` · 运行 `source_sha=82b770f4679e2c1fe28f10b2a8e8c4ec38277fe3`
- 部署包：`deployment/packages/repbom-1.12.109-20261208-232824-82b770f4.tgz` · `artifact_id=5611d02a6bc1de676fd46bc1d4de70d9`

## 验证

- `GET /api/build-info` · v1.12.109 · `source_sha=82b770f4…` · `artifact_id=5611d02a…` · `delivery_ready=true` · `rules_version=1.0.1`
- `smoke_zpp39a_routing_preview.py`：exit 0 · 含 `preview_item_order` 及既有绑定闸 · `sap_leg_blocked=true`
- accept210 PR **132** · 回执 `deployment/receipts/210-accept-210-5173-5611d02a6bc1de676fd46bc1d4de70d9.json`
- 单测：`pytest tests/test_routing_fb_sap_consume_contract.py` 31 passed

## 偏差

无。

## 下一步

- #28：外部路由证据入库后真实 BOM 联调；此前勿造案例。
- 速达腿可继续在消费闸收紧 BOM 行语义（契约有据前提下）。