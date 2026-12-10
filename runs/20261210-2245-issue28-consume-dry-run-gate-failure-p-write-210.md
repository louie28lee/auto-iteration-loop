# 20261210-2245 · issue #28 · ZPP39A 干跑闸失败路径 p_write 显式闸

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（整理轮 `1719` 后第 5 工作轮；业务案例轮）。
- **意义**：嵌套失败闸已含 `p_write`，但无独立可观测键；本轮新增 **`consume_dry_run_gate_failure_p_write_coherence`**，保证闸失败时顶层与 `consume.p_write` 均为 false，与 #23 零写约束可审计对齐。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿失败路径 p_write 显式闸与 210 冒烟。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #175 开→210 部署 2.0.2→ZPP39A 冒烟含新闸→accept210→合并 |
| 最可能卡 | deploy 打包 ~90s；version-gate 在 2.0.1 基线上放行 patch |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、main 已含 #174 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/175（已合并）
- 分支：`feat/issue28-consume-dry-run-gate-failure-p-write-20261210` · 运行 `source_sha=2027fdd3e7bda5cd09549c81a812ff5840818bab`
- 部署包：`deployment/packages/repbom-2.0.2-20261210-224119-2027fdd3.tgz` · `artifact_id=c02fd58a9d780ff13d34cdfe94e088ea`
- 离线：`cd backend && PYTHONPATH=. pytest tests/test_routing_fb_sap_consume_contract.py -k gate_failure_p_write` → **4 passed**

## 验证

- **C2 部署**：`SUDA_ACCEPT_HOST=172.17.15.210 node scripts/internal-deploy-210.js deploy1` → **pass**
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`version=2.0.2` `delivery_ready=true`；`sap_leg_blocked=true`
- **C4 签收**：`accept210 --entry 210.5173 --accept-pr 175 --zpp39a-merge-smoke` → `deployment/receipts/210-accept-210-5173-c02fd58a9d780ff13d34cdfe94e088ea.json`
- **C5 合并**：`gh pr merge 175` → main 含 #175

## 偏差

无。

## 下一步

- #28 SAP 腿仍等外部路由证据；速达腿可继续失败路径 `writable` 显式闸或成功路径下一道对齐闸。
- 回退：槽上上一包（`artifact_id=4ed9b3943bdcd7d462a8a501d817119a` / 2.0.1）或 revert `2027fdd3`。