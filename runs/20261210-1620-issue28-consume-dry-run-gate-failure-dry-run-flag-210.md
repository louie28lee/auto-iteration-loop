# 20261210-1620 · issue #28 · ZPP39A 干跑闸失败路径 dry_run 显式同源闸

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（整理轮 `0952` 后第 6 工作轮；业务案例轮；距下轮整理轮仍差 0，下轮将触发整理轮）。
- **意义**：`consume_dry_run_flag_coherence` 在成功路径要求 `consume.dry_run=true`，失败路径仅校验顶层 `dry_run`；本轮新增 **`consume_dry_run_gate_failure_dry_run_flag_coherence`**，保证闸失败时仍显式干跑语义，避免误把失败响应当成可写路径。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿失败路径 dry_run 同源闸与 210 冒烟。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #166 开→210 部署 1.12.141→ZPP39A 冒烟含新闸→accept210→合并 |
| 最可能卡 | deploy 打包耗时；冒烟一次通过 |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、main @ PR #165 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/166（已合并）
- 分支：`feat/issue28-consume-dry-run-gate-failure-dry-run-flag-20261210` · 运行 `source_sha=10843d3c75c01cd11a8484f299e757435ba5d284`
- 部署包：`deployment/packages/repbom-1.12.141-20261210-161700-10843d3c.tgz` · `artifact_id=a29e98adf23ac975286112e5e45fc6fc`
- 离线：`cd backend && PYTHONPATH=. pytest tests/test_routing_fb_sap_consume_contract.py -k gate_failure_dry_run_flag` → **4 passed**

## 验证

- **C2 部署**：`SUDA_ACCEPT_HOST=172.17.15.210 node scripts/internal-deploy-210.js deploy1` → **pass**
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`version=1.12.141` `delivery_ready=true`；`sap_leg_blocked=true`
- **C4 签收**：`accept210 --entry 210.5173 --accept-pr 166 --zpp39a-merge-smoke` → `deployment/receipts/210-accept-210-5173-a29e98adf23ac975286112e5e45fc6fc.json`
- **C5 合并**：`gh pr merge 166` → main 含 #166

## 偏差

无。

## 下一步

- #28 SAP 腿仍等外部路由证据；速达腿可继续失败路径 write_eligible / sap_leg 不变量或行级对齐闸。
- 回退：槽上上一包（`artifact_id=5221063422175e9f300a0cfac88f437d` / 1.12.140）或 revert `10843d3c`。