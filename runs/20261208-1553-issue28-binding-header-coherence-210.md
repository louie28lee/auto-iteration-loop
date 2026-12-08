# 20261208-1553 · issue #28 · SAP 消费闸 BOM 绑定头整批一致

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28**（PR #125 已合后的速达腿下一步；非交付工具）。
- **意义**：核准 S4D/300→210 只读路由前，真实 BOM 多行应共享同一父件/工艺路线头。消费闸新增整批 `binding_header_coherence`（`parent_matnr`/`plnnr`/`plnal`/`stlnr`/`werks` 非空且一致），错误绑头时 `binding_header_inconsistent` 阻断。
- **SAP 腿卡点（三件事）**  
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。  
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。  
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿绑定头闸与冒烟。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #126 合并；210 冒烟含 `binding_header_coherence=true`；accept210 绑定 PR 126 |
| 最可能卡 | `deploy1` 会重打包导致 `artifact_id` 与预包不一致；accept 须用 deploy 产出的 tgz |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、PR #125 绑定对齐基线 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/126（已 squash merge）
- 分支：`feat/issue28-binding-header-coherence-20261208` · 运行 `source_sha=5a87c7c29eb8fe8d93bcfdc6da087b56baa1df44`
- 部署包：`deployment/packages/repbom-1.12.103-20261208-155532-5a87c7c2.tgz` · `artifact_id=799fedd6bae11554c2e8dda0df293a22`

## 验证

- `GET /api/build-info` · v1.12.103 · `source_sha=5a87c7c29…` · `artifact_id=799fedd6…` · `delivery_ready=true` · `rules_version=1.0.1`
- `smoke_zpp39a_routing_preview.py`：exit 0 · `row_alignment` / `binding_alignment` / 绑定头闸通过 · `sap_leg_blocked=true`
- accept210 PR **126** · 回执 `deployment/receipts/210-accept-210-5173-799fedd6bae11554c2e8dda0df293a22.json`

## 偏差

预测卡点发生：`deploy1` 传入自定义 tgz 仍会本地重打包（`repbom-1.12.103-20261208-155532-5a87c7c2.tgz`），`artifact_id` 与先制的 `repbom-issue28-header-coherence-20261208.tgz`（`5b443b1c…`）不同；accept210 须使用 deploy 日志中的同包，不能用预包路径。

## 下一步

- #28：外部路由证据入库后真实 BOM 联调；此前勿造案例。
- 可选机制：`deploy1` 与 accept 共用包路径写入 deploy 回执，减少 artifact_id 二次混淆（非本轮 scope）。