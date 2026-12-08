# 20261208-2016 · issue #28 · SAP 消费闸 BOM 组件号 idnrk 唯一性

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28**（PR #129 已合后速达腿下一步；业务案例轮）。
- **意义**：核准 S4D 路由前，绑定侧组件号须与预览物料一致且不得「一物两号/一号两物」混淆；物料不同时复用 idnrk 须在消费闸整批阻断，干跑暴露 `binding_idnrk_coherence`。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 idnrk 闸与冒烟。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #130 合并；210 冒烟含 `binding_idnrk_coherence`；accept210 绑定 PR 130 |
| 最可能卡 | `deploy1` 须显式 `SUDA_ACCEPT_HOST`；本机未设时门禁拒绝 |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、main @ PR #129 合入后 `b5c504ea` |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/130（已 squash merge）
- 分支：`feat/issue28-binding-idnrk-keys-20261208` · 运行 `source_sha=ca40ae57e0cbdc2e65da3cd33126f1957176cd6d`
- 部署包：`deployment/packages/repbom-1.12.107-20261208-201521-ca40ae57.tgz` · `artifact_id=5226a617a87a8b43899037423aab5c8b`

## 验证

- `GET /api/build-info` · v1.12.107 · `source_sha=ca40ae57…` · `artifact_id=5226a617…` · `delivery_ready=true` · `rules_version=1.0.1`
- `smoke_zpp39a_routing_preview.py`：exit 0 · 含 `binding_idnrk_coherence` 及既有行/绑定/序闸 · `sap_leg_blocked=true`
- accept210 PR **130** · 回执 `deployment/receipts/210-accept-210-5173-5226a617a87a8b43899037423aab5c8b.json`

## 偏差

预测卡点（`SUDA_ACCEPT_HOST` 未设）未在本轮单独复现；仍按惯例以 `SUDA_ACCEPT_HOST=172.17.15.210` 执行 `deploy1` 与 accept210。

## 下一步

- #28：外部路由证据入库后真实 BOM 联调；此前勿造案例。
- 速达腿可继续在消费闸对照 SAP BOM 行语义（须在契约/回执有据前提下收紧）。