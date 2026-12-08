# 20261208-1345 · issue #28 · SAP 消费闸 BOM 绑定对齐

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28**（连续第三轮的速达腿推进；非交付工具）。
- **意义**：SAP 腿仍缺获准 S4D/300→210 只读预览路由。在证据齐备前，消费闸除 id 集合闸与 `row_alignment` 外，再验收 **本地 BOM 绑定**（`bindings.idnrk`↔预览 `material`、`werks`↔实例 `default_werks`），避免错误绑定时误过干跑。
- **SAP 腿卡点（三件事）**  
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md` 与 `20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。  
  2. **缺什么解除**：已批准的 S4D/300→210 只读连接标识 + 真实 BOM 同会话对齐；仓库侧 `ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。  
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 `binding_alignment` 与消费闸 `binding_*_mismatch` 阻断。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #125 合并；210 冒烟含 `binding_alignment=true`；accept210 绑定 PR 125 |
| 最可能卡 | `deploy1` 须显式 `SUDA_ACCEPT_HOST`（#44 延续） |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、PR #124 干跑 + `row_alignment` |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/125（已 merge squash）
- 分支：`feat/issue28-binding-alignment-20261208` · 运行 `source_sha=b4e1c0c3f4dbfe67af0ee37cac1aaec756fcc93f`
- 包：`deployment/packages/repbom-issue28-binding-20261208.tgz` · `artifact_id=ada6a9fe8057ba800958365ab1fc2bf2`

## 验证

- `GET /api/build-info` · v1.12.102 · `source_sha=b4e1c0c3…` · `delivery_ready=true` · `rules_version=1.0.1`
- `smoke_zpp39a_routing_preview.py`：exit 0 · `row_alignment=true` · `binding_alignment=true` · `sap_leg_blocked=true`
- accept210 PR **125** · 回执 `deployment/receipts/210-accept-210-5173-ada6a9fe8057ba800958365ab1fc2bf2.json`

## 偏差

预测卡点发生：`deploy1` 依赖 `SUDA_ACCEPT_HOST`；本轮部署与 accept210 均显式 `SUDA_ACCEPT_HOST=172.17.15.210`，否则 gate 拒绝。

## 下一步

- #28：外部路由证据入库后，在核准连接上跑真实 BOM 对齐；此前勿造案例。
- #44：审计表「待处理」第 2 节余量（非本轮）。