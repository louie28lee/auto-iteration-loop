# 20261215-2248 · issue #28 · ZPP39A 干跑闸失败路径 writable 显式闸

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（整理轮 `1719` 后第 6 工作轮；业务案例轮）。
- **意义**：嵌套失败闸已含 `writable`，但无独立可观测键；本轮新增 **`consume_dry_run_gate_failure_writable_coherence`**，保证闸失败时 `consume.writable=false`，与成功路径可写资格闸可审计对齐。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿失败路径 writable 显式闸与 210 冒烟。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #184 开→210 部署 2.0.5→ZPP39A 冒烟含新闸→accept210→合并 |
| 最可能卡 | version-gate 在 main 2.0.4 基线上放行 patch；deploy ~90s |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、main 已含 #179 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/184（已合并）
- 分支：`feat/issue28-consume-dry-run-gate-failure-writable-20261215` · 运行 `source_sha=800ae14d908fe02c52a180af8bcb205a2c4f32a3`
- 部署包：`deployment/packages/repbom-2.0.5-20261215-224634-800ae14d.tgz` · `artifact_id=37fcd9f11f52e105f5764dd69e0acf76`
- 离线：`cd backend && PYTHONPATH=. pytest tests/test_routing_fb_sap_consume_contract.py -k gate_failure_writable` → **3 passed**

## 验证

- **C2 部署**：`SUDA_ACCEPT_HOST=172.17.15.210 node scripts/internal-deploy-210.js deploy1` → **pass**
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`version=2.0.5` `delivery_ready=true`；`sap_leg_blocked=true`
- **C4 签收**：`accept210 --entry 210.5173 --accept-pr 184 --zpp39a-merge-smoke` → `deployment/receipts/210-accept-210-5173-37fcd9f11f52e105f5764dd69e0acf76.json`
- **C5 合并**：`gh pr merge 184` → main 含 #184

## 偏差

无。

## 下一步

- #28 SAP 腿仍等外部路由证据；速达腿可继续失败路径 `blocked`/`ok` 顶层显式闸或成功路径下一道对齐闸。
- 回退：槽上上一包（`artifact_id=1701801dba209289fb1417e9b4598635` / 2.0.4）或 revert `800ae14d`。