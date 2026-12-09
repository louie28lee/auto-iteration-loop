# 20261210-0540 · issue #28 · ZPP39A 干跑 write_called 一致闸

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（整理轮 `0223` 后第 3 工作轮；业务案例轮）。
- **意义**：核准 SAP 只读路由前，210 须在干跑响应内可观测登记「成功路径未触达写替身」（`write_called=false`），与冒烟直接断言同源，便于后续同会话 BOM 联调对账。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 `consume_dry_run_write_called_coherence` 干跑暴露与 210 冒烟。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #156 开→210 部署 1.12.132→ZPP39A 冒烟含 `consume_dry_run_write_called_coherence`→accept210→合并 |
| 最可能卡 | 与 `consume_dry_run_p_write_coherence` 重复校验导致实现遗漏接线（仅单测通过、API 未挂字段） |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、main @ PR #155 合并后 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/156（已合并）
- 分支：`feat/issue28-consume-dry-run-writable-coherence-20261210` · 运行 `source_sha=5385a568c59335cb3e08c8923aa837da45c3cf4a`
- 部署包：`deployment/packages/repbom-1.12.132-20261210-053435-5385a568.tgz` · `artifact_id=2569dc9f2ec99d1b1f8fce58601bd7f9`
- 离线：`PYTHONPATH=. pytest …::test_consume_dry_run_write_called_coherence_*` → **2 passed**

## 验证

- **C2 部署**：`SUDA_ACCEPT_HOST=172.17.15.210 node scripts/internal-deploy-210.js deploy1` → **pass**
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`version=1.12.132` `delivery_ready=true`；`line10/20_vornr=0010/0020`
- **C4 签收**：`accept210 --entry 210.5173 --accept-pr 156 --zpp39a-merge-smoke` → `deployment/receipts/210-accept-210-5173-2569dc9f2ec99d1b1f8fce58601bd7f9.json`
- **C5 合并**：`gh pr merge 156` → main 含 #156

## 偏差

无（API 接线一次完成；冒烟与签收一次通过）

## 下一步

- #28 SAP 腿仍等外部路由证据；速达腿可继续干跑顶层 `ok` 与嵌套 `consume.ok` 一致闸等可观测递进。
- 回退：槽上 `deploy1` 上一包（`artifact_id=e8bc235d8b370e59b54d8a30e0f79e91` / 1.12.131）或 revert `5385a568`。