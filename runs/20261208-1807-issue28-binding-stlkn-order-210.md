# 20261208-1807 · issue #28 · SAP 消费闸 BOM 行 stlkn 请求序单调递增

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28**（PR #127 已合后速达腿下一步；业务案例轮）。
- **意义**：核准 S4D 路由前，除行键唯一与 posnr 对齐外，`stlkn` 须为数字且随请求 id 顺序严格递增，避免 SAP BOM 行节点错序被消费；干跑暴露 `binding_stlkn_order`。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 stlkn 顺序闸与冒烟。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #128 合并；210 冒烟含 `binding_stlkn_order`；accept210 绑定 PR 128 |
| 最可能卡 | `deploy1` 本地打包与制品身份；accept 须与 deploy 同包 `artifact_id` |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、main @ PR #127 `108e08f9` |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/128（已 squash merge）
- 分支：`feat/issue28-binding-stlkn-order-20261208` · 运行 `source_sha=1f8f488d96bf5e4f871718e3d6793880d93f8297`
- 部署包：`deployment/packages/repbom-1.12.105-20261208-180539-1f8f488d.tgz` · `artifact_id=d48b2db5fd76345346702adcad3118ff`

## 验证

- `GET /api/build-info` · v1.12.105 · `source_sha=1f8f488d…` · `artifact_id=d48b2db5…` · `delivery_ready=true` · `rules_version=1.0.1`
- `smoke_zpp39a_routing_preview.py`：exit 0 · 行/绑定/头闸 + `binding_line_keys` + `binding_stlkn_order` + `binding_posnr_alignment` · `sap_leg_blocked=true`
- accept210 PR **128** · 回执 `deployment/receipts/210-accept-210-5173-d48b2db5fd76345346702adcad3118ff.json`

## 偏差

无（单次 `deploy1` 打包与 accept 共用同一 `artifact_id`）。

## 下一步

- #28：外部路由证据入库后真实 BOM 联调；此前勿造案例。
- 速达腿可继续在消费闸对照 SAP 行节点语义（须在契约/回执有据前提下收紧）。