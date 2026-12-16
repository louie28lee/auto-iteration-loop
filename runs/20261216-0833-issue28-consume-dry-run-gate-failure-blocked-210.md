# 20261216-0833 · issue #28 · ZPP39A 干跑闸失败路径 blocked 显式闸

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进 PR #185（整理轮 `0730` 后第 1 工作轮；续六轮 `runs/20261216-0056`–`0628` 网络 fail）。
- **意义**：槽上验收 `consume_dry_run_gate_failure_blocked_coherence`，在 `api_ok=false` 时独立断言 `consume.blocked=true`，压缩干跑失败路径误报面；SAP 真实联调仍等外部路由证据。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 blocked 失败路径显式闸的 **210 槽** 部署/冒烟/签收/合并。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | 内网可达 → deploy1 `d7463f08` → ZPP39A 冒烟含新闸 → accept210 → merge #185 |
| 最可能卡 | 前五轮 DKWAN/172.17 不可达；本轮若路由恢复则全流程通过 |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、PR #185 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/185（已合并）
- 分支：`feat/issue28-consume-dry-run-gate-failure-blocked-20261216` · `source_sha=d7463f0880b8d3f0e1ac67124c5eb386377495b3` · `artifact_id=f1685df82debcd76b812e95954dc8a66`
- 包：`deployment/packages/repbom-2.0.5-20261216-083159-d7463f08.tgz`
- 执行器：`Mac-mini.local` · `SUDA_ACCEPT_HOST=172.17.15.210`

## 验证

- **网络**：`curl http://172.17.15.210:5173/api/build-info` 通（槽切换前 `source_sha=a9be7a84` v2.0.4）
- **C2 deploy1**：完成，槽 v2.0.5 `d7463f08`
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`delivery_ready=true`；`sap_leg_blocked=true`
- **C4 accept210**：`--accept-pr 185 --zpp39a-merge-smoke` → 回执 `210-accept-210-5173-f1685df82debcd76b812e95954dc8a66.json`
- **C5 合并**：`gh pr merge 185` · mergedAt `2026-12-16T00:33:33Z`

## 偏差

- 前五轮预测卡点（172.17 不可达）本轮 **未发生**：执行器本轮可直接 curl 210，未再拉起 VPN。
- 槽上版本号为 **2.0.5**（非分支提交里写的 2.0.6 字面值）；运行身份以 manifest `d7463f08` 为准。

## 下一步

- issue #28 速达腿下一道干跑失败路径显式闸或预览/消费对齐闸（依 issue 队列）
- `instances/cnld/ACCEPTANCE.md` 已补 `consume_dry_run_gate_failure_blocked_coherence`
- 回退：已合并 main；槽上制品可凭回执与上一包 `a9be7a84` 备份链回退