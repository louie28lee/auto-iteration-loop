# 20261217-0449 · issue #28 · ZPP39A 干跑闸失败路径 write_result null 独立显式闸

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进 PR #202（承接 PR #201 merged）。
- **意义**：槽上验收 `consume_dry_run_gate_failure_write_result_null_coherence`，在 `api_ok=false` 时独立可观测 `write_result=null`（与 `write_result_coherence` 同源）；SAP 真实联调仍等外部路由证据。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 write_result null 独立闸的 **210 槽** 部署/冒烟/签收/合并。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | 210 可达 → deploy1 `8b2846ed` v2.0.17 → ZPP39A 冒烟含新闸 → accept210 → merge #202 |
| 最可能卡 | 无（承接上轮 210 路由已通） |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py` |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/202（已合并）
- 分支：`feat/issue28-consume-dry-run-gate-failure-write-result-null-coherence-20261217` · `source_sha=8b2846edb1a8b8191b0f3c404e0f96f2834d1c8b` · `artifact_id=062c538b432f7cb7b6f0f91aee3b791b`
- 包：`deployment/packages/repbom-2.0.17-20261217-044700-8b2846ed.tgz`
- 执行器：`Mac-mini.local` · `SUDA_ACCEPT_HOST=172.17.15.210`

## 验证

- **C2 deploy1**：完成，槽 v2.0.17 `8b2846ed`
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`delivery_ready=true`；`sap_leg_blocked=true`
- **C4 accept210**：`--accept-pr 202 --zpp39a-merge-smoke` → 回执 `210-accept-210-5173-062c538b432f7cb7b6f0f91aee3b791b.json`
- **C5 合并**：`gh pr merge 202`（merge commit 非 `source_sha`）

## 偏差

无。

## 下一步

- issue #28 速达腿下一道干跑失败路径显式闸或预览/消费对齐闸
- 回退：槽上可凭回执与上一包 `repbom-2.0.17-20261217-034239-0c4ed685.tgz`（`0c4ed685` / `3921f634…`）备份链回退