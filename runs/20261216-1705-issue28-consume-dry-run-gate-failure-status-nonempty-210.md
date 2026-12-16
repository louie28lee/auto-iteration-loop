# 20261216-1705 · issue #28 · ZPP39A 干跑闸失败路径 status 非空显式闸

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进 PR #192（整理轮 `1453` 后第 2 工作轮；承接 PR #191 merged）。
- **意义**：槽上验收 `consume_dry_run_gate_failure_status_nonempty_coherence`，在 `api_ok=false` 时显式断言 `consume.status` 非空（与 `status_coherence` 内嵌检查同源、独立可观测）；SAP 真实联调仍等外部路由证据。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 status 非空失败路径显式闸的 **210 槽** 部署/冒烟/签收/合并。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | 210 可达 → deploy1 `03bfea3f` v2.0.12 → ZPP39A 冒烟含新闸 → accept210 → merge #192 |
| 最可能卡 | 无（承接上轮 210 路由已通） |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py` |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/192（已合并）
- 分支：`feat/issue28-consume-dry-run-gate-failure-status-nonempty-coherence-20261216` · `source_sha=03bfea3f4e28b8793a8747ca59593cfabe7ee98c` · `artifact_id=c78b6446cb099704d09fdbcb99dde176`
- 包：`deployment/packages/repbom-2.0.12-20261216-170133-03bfea3f.tgz`
- 执行器：`Mac-mini.local` · `SUDA_ACCEPT_HOST=172.17.15.210`

## 验证

- **C2 deploy1**：完成，槽 v2.0.12 `03bfea3f`
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`delivery_ready=true`；`sap_leg_blocked=true`
- **C4 accept210**：`--accept-pr 192 --zpp39a-merge-smoke` → 回执 `210-accept-210-5173-c78b6446cb099704d09fdbcb99dde176.json`
- **C5 合并**：`gh pr merge 192` · merge commit `ab4e856c`（非 `source_sha`）

## 偏差

无。

## 下一步

- issue #28 速达腿下一道干跑失败路径显式闸（如 `status` 不得为批 `ok` 的独立闸）或预览/消费对齐闸
- 回退：槽上可凭回执与上一包 `a3d2b0cf4ee555d79a2a206be3199300`（`69d00c26` v2.0.11）备份链回退