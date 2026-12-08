# 20261208-2120 · issue #28 · SAP 消费闸绑定键与请求 id 精确匹配

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28**（PR #130 已合后速达腿下一步；业务案例轮）。
- **意义**：同会话消费时 bindings 不得夹带未请求行的 BOM 绑定；多余键整批阻断（`binding_keys_extra`），干跑暴露 `binding_keys_coherence`，避免误消费幽灵行。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿绑定键闸与冒烟。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #131 合并；210 冒烟含 `binding_keys_coherence`；accept210 绑定 PR 131 |
| 最可能卡 | 本机 `zwcad-plugin` 等脏文件干扰打包；已 `git add` 限定路径提交 |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、main @ PR #130 合入后 `a4532e17` |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/131（已 squash merge）
- 分支：`feat/issue28-binding-keys-exact-20261208` · 运行 `source_sha=6791533e4fd29185b2fc500a2ba3c592307452ca`
- 部署包：`deployment/packages/repbom-1.12.108-20261208-211907-6791533e.tgz` · `artifact_id=105ef8e8fde9b79cf57bfd440c40f114`

## 验证

- `GET /api/build-info` · v1.12.108 · `source_sha=6791533e…` · `artifact_id=105ef8e8…` · `delivery_ready=true` · `rules_version=1.0.1`
- `smoke_zpp39a_routing_preview.py`：exit 0 · 含 `binding_keys_coherence` 及既有 idnrk/行键/序闸 · `sap_leg_blocked=true`
- accept210 PR **131** · 回执 `deployment/receipts/210-accept-210-5173-105ef8e8fde9b79cf57bfd440c40f114.json`

## 偏差

无。

## 下一步

- #28：外部路由证据入库后真实 BOM 联调；此前勿造案例。
- 速达腿可继续在消费闸对照 SAP BOM 行语义（须在契约/回执有据前提下收紧）。