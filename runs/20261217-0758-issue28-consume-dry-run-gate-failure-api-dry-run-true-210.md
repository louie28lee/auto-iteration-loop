# 20261217-0758 · issue #28 · ZPP39A 干跑闸失败路径 api dry_run true 独立显式闸

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进 PR #204（承接 PR #203 已合并）。
- **意义**：槽上验收 `consume_dry_run_gate_failure_api_dry_run_true_coherence`，在 `api_ok=false` 时独立可观测顶层 `dry_run=true`（与 `dry_run_flag_coherence` 顶层部分同源）；SAP 真实联调仍等外部路由证据。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 api dry_run true 独立闸的 **210 槽** 部署/冒烟/签收/合并。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | 210 可达 → deploy1 `92f7b691` → ZPP39A 冒烟含新闸 → accept210 → merge #204 |
| 最可能卡 | 无（承接上轮 210 路由已通） |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py` |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/204（已合并）
- 分支：`feat/issue28-consume-dry-run-gate-failure-api-dry-run-true-coherence-20261217` · `source_sha=92f7b6911bad5ba8a9531dff93d7060916fc8fdb` · `artifact_id=9bfc3da67f0952176f2d804a7f448b43`
- 包：`deployment/packages/repbom-2.0.17-20261217-075634-92f7b691.tgz`
- 执行器：`Mac-mini.local` · `SUDA_ACCEPT_HOST=172.17.15.210`

## 验证

- **C2 deploy1**：完成，槽 `source_sha=92f7b691` · `artifact_id=9bfc3da67f0952176f2d804a7f448b43`
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`delivery_ready=true`；`sap_leg_blocked=true`
- **C4 accept210**：`--accept-pr 204 --zpp39a-merge-smoke` → 回执 `210-accept-210-5173-9bfc3da67f0952176f2d804a7f448b43.json`
- **C5 合并**：`gh pr merge 204`（merge commit 非 `source_sha`）

## 偏差

- 仓内 `backend/VERSION` 已记 2.0.18，本包 manifest / `build-info.version` 仍为 `2.0.17`；运行身份以 `source_sha=92f7b691` 为准，不影响本闸验收。

## 下一步

- issue #28 速达腿：`consume_dry_run_gate_failure_consume_dry_run_true_coherence`（嵌套 dry_run 独立闸）或下一道失败路径显式闸
- 回退：槽上可凭回执与上一包 `repbom-2.0.17-20261217-065237-25cd0059.tgz`（`25cd0059` / `56190d99…`）备份链回退