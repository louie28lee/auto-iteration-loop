# 20261210-1056 · issue #28 · ZPP39A 干跑 consume.writable 与 write_eligible 同源闸

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（整理轮 `0952` 后第 1 工作轮；业务案例轮）。
- **意义**：核准 SAP 只读路由前，210 须在干跑响应内可观测批级 `consume.writable` 与行级 `consume_write_eligible_coherence` 同源，避免成功路径「行可写但批不可写」或闸失败仍标 writable 的语义漂移。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 `consume_dry_run_writable_coherence` 干跑暴露与 210 冒烟。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #160 开→210 部署 1.12.136→ZPP39A 冒烟含 `consume_dry_run_writable_coherence`→accept210→合并 |
| 最可能卡 | 首次 deploy 遇陈旧 `deploy.lock`（上轮失败未释放） |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、main @ PR #159 合并后 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/160（已合并）
- 分支：`feat/issue28-consume-dry-run-writable-coherence-20261210` · 运行 `source_sha=cfcb31f027f1331ed83a06a423325148055af0bc`
- 部署包：`deployment/packages/repbom-1.12.136-20261210-105417-cfcb31f0.tgz` · `artifact_id=a9eb6a7df09641420278e2a2684e235d`
- 离线：`cd backend && PYTHONPATH=. pytest tests/test_routing_fb_sap_consume_contract.py -k consume_dry_run_writable` → **4 passed**

## 验证

- **C2 部署**：清除无进程持有的陈旧 `deploy.lock` 后 `SUDA_ACCEPT_HOST=172.17.15.210 node scripts/internal-deploy-210.js deploy1` → **pass**
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`version=1.12.136` `delivery_ready=true`；`sap_leg_blocked=true`
- **C4 签收**：`accept210 --entry 210.5173 --accept-pr 160 --zpp39a-merge-smoke` → `deployment/receipts/210-accept-210-5173-a9eb6a7df09641420278e2a2684e235d.json`
- **C5 合并**：`gh pr merge 160` → main 含 #160

## 偏差

首次 deploy 被 `deploy.lock`（`1796871212669-64233-suda210`）挡住；确认 210 无并发 deploy 进程后按 `instances/cnld/PITFALLS.md` 删除陈旧锁，二次 deploy 通过（非包缺陷）。

## 下一步

- #28 SAP 腿仍等外部路由证据；速达腿可继续 sap_leg 与 writable/blocked 联合不变量或失败路径嵌套字段递进。
- 回退：槽上上一包（`artifact_id=b9a14a44dca13a208dfc70bf727a97ba` / 1.12.135）或 revert `cfcb31f0`。