# 20261208-1140 · issue #28 · SAP 消费闸干跑 API

## 选题与意义

- **选题**：队列闸：整理轮后连续 3 轮 #44 配置片（0828/0933/1036），本轮回到 `CASES.md` 开放业务 **#28**。
- **意义**：SAP 腿仍缺获准 S4D/300→210 只读预览路由（见 `docs/receipts/20261204-zpp39a-sap-210-route-evidence.md`），不得造案例或开临时通道。在证据齐备前，于速达验收槽暴露 **同会话** 预览 + SAP 消费闸干跑（`P_WRITE=false`），让 210 可验收「id 集合闸 + `sap_context` 与实例配置一致」，为核准路由联调预置 HTTP 契约。
- **SAP 腿卡点（三件事）**  
  1. **卡在哪条证据**：`20261202` / `20261204` 回执均 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。  
  2. **缺什么解除**：主理人/Opus 已批准的 S4D/300→210 只读连接标识 + 一次真实 BOM 同会话对齐（规则版本、逐行 id/工序、零 SAP 写）。  
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅推进速达腿干跑契约。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #123 合并；210 `smoke_zpp39a_routing_preview` 含 `sap-consume-dry-run` 通过；accept210 绑定 PR 123 |
| 最可能卡 | 新路由未注册导致 404（需随候选包升版重启后端） |
| 存量 | `internal-deploy-210.js` deploy1/accept210、`smoke_zpp39a_routing_preview.py`、#32 已验预览契约 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/123（已 merge squash）
- 分支：`feat/issue28-sap-consume-dry-run-20261208` · `source_sha=7279e655a82ae9061751a2a65f50dddf1e7897c5`
- 包：`deployment/packages/repbom-test.tgz` · `artifact_id=7b92bd55e535e8e94b1ce9f96ea482ed`

## 验证

- `GET /api/build-info` · `source_sha=7279e655…` · `delivery_ready=true` · `rules_version=1.0.1`
- `smoke_zpp39a_routing_preview.py`：exit 0 · `sap_consume_dry_run=true` · `sap_context` 与 instance-boundary 一致
- accept210 PR **123** · 回执 `deployment/receipts/210-accept-210-5173-7b92bd55e535e8e94b1ce9f96ea482ed.json`

## 偏差

无（新端点随 deploy1 升版后首轮冒烟即过，未遇 404）。

## 下一步

- #28：待外部路由证据入库后，在核准连接上跑真实 BOM，对比同次预览规则版本与逐行结果。
- #44：第 2 节余下散点（非本轮）。