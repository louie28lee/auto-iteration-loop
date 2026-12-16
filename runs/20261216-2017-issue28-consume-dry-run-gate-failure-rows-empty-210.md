# 20261216-2017 · issue #28 · ZPP39A 干跑闸失败路径 rows 空独立显式闸

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进 PR #195（承接 PR #194 merged）。
- **意义**：槽上验收 `consume_dry_run_gate_failure_rows_empty_coherence`，在 `api_ok=false` 时独立可观测 `consume.rows` 为空（与既有 `rows_coherence` 同源）；SAP 真实联调仍等外部路由证据。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 rows 空独立闸的 **210 槽** 部署/冒烟/签收/合并。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | 210 可达 → deploy1 `7fc72e44` v2.0.15 → ZPP39A 冒烟含新闸 → accept210 → merge #195 |
| 最可能卡 | 无（承接上轮 210 路由已通） |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py` |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/195（已合并）
- 分支：`feat/issue28-consume-dry-run-gate-failure-rows-empty-coherence-20261216` · `source_sha=7fc72e447492a2e661ebc87162377883660d9d20` · `artifact_id=1e7155fead4a05d5fa6b878e18a3ba55`
- 包：`deployment/packages/repbom-2.0.15-20261216-201458-7fc72e44.tgz`
- 执行器：`Mac-mini.local` · `SUDA_ACCEPT_HOST=172.17.15.210`

## 验证

- **C2 deploy1**：完成，槽 v2.0.15 `7fc72e44`
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`delivery_ready=true`；`sap_leg_blocked=true`
- **C4 accept210**：`--accept-pr 195 --zpp39a-merge-smoke` → 回执 `210-accept-210-5173-1e7155fead4a05d5fa6b878e18a3ba55.json`
- **C5 合并**：`gh pr merge 195` · merge commit `1a8efb3f`（非 `source_sha`）

## 偏差

无。

## 下一步

- issue #28 速达腿下一道干跑失败路径显式闸或预览/消费对齐闸
- 回退：槽上可凭回执与上一包 `repbom-2.0.14-20261216-191037-6450c17d.tgz`（`6450c17d`）备份链回退