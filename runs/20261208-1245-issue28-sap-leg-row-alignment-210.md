# 20261208-1245 · issue #28 · 预览消费行对齐与 SAP 腿只读状态

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28**（整理轮后距上次 #28 已一轮；本轮继续速达腿，不叠交付工具）。
- **意义**：SAP 腿仍缺获准 S4D/300→210 只读预览路由。在证据齐备前，于 210 验收「同会话预览 → 消费闸干跑」的 **逐行字段对齐**（id/material/final_vornr/rules_version），并在 `instance-boundary` 显式登记 `zpp39a_sap_leg` 卡点，避免误以为 SAP 联调已可开始。
- **SAP 腿卡点（三件事）**  
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md` 与 `20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。  
  2. **缺什么解除**：已批准的 S4D/300→210 只读连接标识 + 真实 BOM 同会话对齐（规则版本、逐行 id/工序、零 SAP 写）；仓库侧以 `ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1` 显式开关。  
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 `row_alignment` 与 `sap_leg_blocked=true` 业务冒烟。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #124 合并；210 冒烟含 `row_alignment=true`、`sap_leg_blocked=true`；accept210 绑定 PR 124 |
| 最可能卡 | `deploy1` 因去默认主机须 `SUDA_ACCEPT_HOST`（#44 第十二片） |
| 存量 | `internal-deploy-210.js`、`package-internal-deploy.js`、`smoke_zpp39a_routing_preview.py`、PR #123 干跑端点 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/124（已 merge squash）
- 分支：`feat/issue28-sap-leg-alignment-20261208` · 运行 `source_sha=4687c7695b4f7337ec894ecf837bd3c5be8dd782`
- 包：`deployment/packages/repbom-issue28-align-20261208-124314-4687c769.tgz` · `artifact_id=67be15ab35f96198bd1fc4fa8620321e`

## 验证

- `GET /api/build-info` · v1.12.101 · `source_sha=4687c769…` · `delivery_ready=true` · `rules_version=1.0.1`
- `smoke_zpp39a_routing_preview.py`：exit 0 · `row_alignment=true` · `sap_leg_blocked=true` · 消费闸 `write_called=false`
- accept210 PR **124** · 回执 `deployment/receipts/210-accept-210-5173-67be15ab35f96198bd1fc4fa8620321e.json`

## 偏差

预测卡点发生：首轮 `deploy1` 无 `SUDA_ACCEPT_HOST` 报 `DEPLOY_NODE_HOST_REQUIRED`。绕过：部署时显式 `SUDA_ACCEPT_HOST=172.17.15.210`（实例验收槽地址，非仓库活代码默认）。

## 下一步

- #28：外部路由证据入库并置 `ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1` 后，在核准连接上跑真实 BOM 对齐。
- 实例 `CASES.md` 卡点描述仍有效，无需改交付工具线。