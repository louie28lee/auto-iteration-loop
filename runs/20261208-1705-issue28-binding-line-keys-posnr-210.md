# 20261208-1705 · issue #28 · SAP 消费闸 BOM 行键与 posnr 工序对齐

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28**（PR #126 已合后速达腿下一步；业务案例轮）。
- **意义**：核准 S4D 路由前，除绑定头一致外，各行 `stlkn`/`posnr` 须非空且整批唯一，且 `posnr` 须与同 id 预览 `final_vornr` 对齐，避免错行消费。干跑暴露 `binding_line_keys`、`binding_posnr_alignment`；成功消费回显 `binding_header`。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿行键/工序对齐闸与冒烟。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #127 合并；210 冒烟含 `binding_line_keys` / `binding_posnr_alignment`；accept210 绑定 PR 127 |
| 最可能卡 | `deploy1` 本地重打包；accept 须用 deploy 日志中的 tgz 与 `artifact_id` |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、main @ PR #126 `7198b9ca` |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/127（已 squash merge）
- 分支：`feat/issue28-binding-line-keys-posnr-20261208` · 运行 `source_sha=d64507ac9d9b8f29fb1816ed91cc80499e34fc2e`
- 部署包：`deployment/packages/repbom-1.12.104-20261208-170032-d64507ac.tgz` · `artifact_id=953d2352d2b36c57f8a2628186c12594`

## 验证

- `GET /api/build-info` · v1.12.104 · `source_sha=d64507ac…` · `artifact_id=953d2352…` · `delivery_ready=true` · `rules_version=1.0.1`
- `smoke_zpp39a_routing_preview.py`：exit 0 · 行/绑定/头闸 + `binding_line_keys` + `binding_posnr_alignment` · `sap_leg_blocked=true`
- accept210 PR **127** · 回执 `deployment/receipts/210-accept-210-5173-953d2352d2b36c57f8a2628186c12594.json`

## 偏差

无（`deploy1` 未传自定义预包，单次打包 `artifact_id` 与 accept 一致）。

## 下一步

- #28：外部路由证据入库后真实 BOM 联调；此前勿造案例。
- 速达腿后续可继续收紧消费闸（如 `stlkn` 与 SAP 行节点对照），须仍有真实契约依据。