# 20261216-0937 · issue #28 · ZPP39A 干跑闸失败路径 write_result 显式闸

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进 PR #186（整理轮 `0730` 后第 2 工作轮；承接 PR #185 merged）。
- **意义**：槽上验收 `consume_dry_run_gate_failure_write_result_coherence`，在 `api_ok=false` 时独立断言 `write_result=null`，与成功路径 `consume_dry_run_write_result_coherence` 对称、压缩失败路径误触写替身面；SAP 真实联调仍等外部路由证据。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 write_result 失败路径显式闸的 **210 槽** 部署/冒烟/签收/合并。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | 210 可达 → deploy1 `8c528181` v2.0.6 → ZPP39A 冒烟含新闸 → accept210 → merge #186 |
| 最可能卡 | 无（承接上轮 210 路由已通） |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py` |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/186（已合并）
- 分支：`feat/issue28-consume-dry-run-gate-failure-write-result-20261216` · `source_sha=8c5281815450d14d0be5d7c21539e8deda865009` · `artifact_id=5ffa4f6def80f132bc84aba62483f9fc`
- 包：`deployment/packages/repbom-2.0.6-20261216-093536-8c528181.tgz`
- 执行器：`Mac-mini.local` · `SUDA_ACCEPT_HOST=172.17.15.210`

## 验证

- **网络**：`curl http://172.17.15.210:5173/api/build-info` 通（部署前 `d7463f08` v2.0.5）
- **C2 deploy1**：完成，槽 v2.0.6 `8c528181`
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`delivery_ready=true`；`sap_leg_blocked=true`
- **C4 accept210**：`--accept-pr 186 --zpp39a-merge-smoke` → 回执 `210-accept-210-5173-5ffa4f6def80f132bc84aba62483f9fc.json`
- **C5 合并**：`gh pr merge 186` · mergedAt `2026-12-16T01:37:08Z` · merge commit `de09f532`（非 `source_sha`）

## 偏差

无。

## 下一步

- issue #28 速达腿下一道干跑失败路径显式闸（如 `consume.ok` 失败路径独立闸）或预览/消费对齐闸
- `instances/cnld/ACCEPTANCE.md` 已补 `consume_dry_run_gate_failure_write_result_coherence`
- 回退：槽上可凭回执与上一包 `f1685df82debcd76b812e95954dc8a66`（`d7463f08`）备份链回退