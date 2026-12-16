# 20261216-1145 · issue #28 · ZPP39A 干跑闸失败路径顶层 ok 显式一致闸

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进 PR #188（整理轮 `0729` 后第 3 工作轮；承接 PR #187 merged）。
- **意义**：槽上验收 `consume_dry_run_gate_failure_top_ok_coherence`，在 `api_ok=false` 时显式断言顶层 `ok` 与 `consume.ok` 同为 false 且一致（补全 #187 文档「与顶层 ok 同源」的可观测面）；SAP 真实联调仍等外部路由证据。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿顶层 ok 失败路径一致闸的 **210 槽** 部署/冒烟/签收/合并。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | 210 可达 → deploy1 `c9663f80` v2.0.8 → ZPP39A 冒烟含新闸 → accept210 → merge #188 |
| 最可能卡 | 无（承接上轮 210 路由已通） |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py` |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/188（已合并）
- 分支：`feat/issue28-consume-dry-run-gate-failure-rows-20261216` · `source_sha=c9663f80bce5b926d7aa2f57dbe2671a439fafb3` · `artifact_id=d6949360902f2d5e73cce33e5254290d`
- 包：`deployment/packages/repbom-2.0.8-20261216-114318-c9663f80.tgz`
- 执行器：`Mac-mini.local` · `SUDA_ACCEPT_HOST=172.17.15.210`

## 验证

- **C2 deploy1**：完成，槽 v2.0.8 `c9663f80`
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`delivery_ready=true`；`sap_leg_blocked=true`
- **C4 accept210**：`--accept-pr 188 --zpp39a-merge-smoke` → 回执 `210-accept-210-5173-d6949360902f2d5e73cce33e5254290d.json`
- **C5 合并**：`gh pr merge 188` · merge commit `b5fbc119`（非 `source_sha`）

## 偏差

无。

## 下一步

- issue #28 速达腿下一道干跑失败路径显式闸或预览/消费对齐闸
- `instances/cnld/ACCEPTANCE.md` 可补 `consume_dry_run_gate_failure_top_ok_coherence`
- 回退：槽上可凭回执与上一包 `bac19a260919e0eaf6e6bcd12a5e8417`（`ff660aab` v2.0.7）备份链回退