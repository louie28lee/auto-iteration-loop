# 20261210-1202 · issue #28 · ZPP39A 干跑 SAP 腿卡点与速达成功联合不变量闸

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（整理轮 `0952` 后第 2 工作轮；业务案例轮）。
- **意义**：核准 SAP 只读路由前，210 须在干跑响应内可观测 `sap_leg_blocked` 与路由核准互斥时，速达成功路径不得误标 `consume.blocked` 或关闭 `writable`（SAP 腿卡点不等于速达消费闸失败）。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 `consume_dry_run_sap_leg_suda_success_coherence` 干跑暴露与 210 冒烟。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #161 开→210 部署 1.12.137→ZPP39A 冒烟含 `consume_dry_run_sap_leg_suda_success_coherence`→accept210→合并 |
| 最可能卡 | deploy 无锁冲突；冒烟一次通过 |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、main @ PR #160 合并后 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/161（已合并）
- 分支：`feat/issue28-consume-dry-run-sap-leg-suda-success-20261210` · 运行 `source_sha=c8290fd7b53d499145df377ebeeefc9321b7e8a9`
- 部署包：`deployment/packages/repbom-1.12.137-20261210-115839-c8290fd7.tgz` · `artifact_id=f3b153deb6dfe978922a25b591818cfe`
- 离线：`cd backend && PYTHONPATH=. pytest tests/test_routing_fb_sap_consume_contract.py -k consume_dry_run_sap_leg_suda` → **4 passed**

## 验证

- **C2 部署**：`SUDA_ACCEPT_HOST=172.17.15.210 node scripts/internal-deploy-210.js deploy1` → **pass**
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`version=1.12.137` `delivery_ready=true`；`sap_leg_blocked=true`
- **C4 签收**：`accept210 --entry 210.5173 --accept-pr 161 --zpp39a-merge-smoke` → `deployment/receipts/210-accept-210-5173-f3b153deb6dfe978922a25b591818cfe.json`
- **C5 合并**：`gh pr merge 161` → main 含 #161

## 偏差

无。

## 下一步

- #28 SAP 腿仍等外部路由证据；速达腿可继续闸失败路径嵌套字段形貌或干跑元闸打包。
- 回退：槽上上一包（`artifact_id=a9eb6a7df09641420278e2a2684e235d` / 1.12.136）或 revert `c8290fd7`。