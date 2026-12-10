# 20261210-0852 · issue #28 · ZPP39A 干跑 sap_leg 与 instance-boundary 同源闸

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（整理轮 `0225` 后第 6 工作轮；业务案例轮）。
- **意义**：核准 SAP 只读路由前，210 须在干跑响应内可观测嵌入 `sap_leg` 与 `GET /api/build-info/instance-boundary` 的 `zpp39a_sap_leg` 同源，避免同会话一边显示阻断、一边干跑 payload 漂移。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 `consume_dry_run_sap_leg_coherence` 干跑暴露与 210 冒烟。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #159 开→210 部署 1.12.135→ZPP39A 冒烟含 `consume_dry_run_sap_leg_coherence`→accept210→合并 |
| 最可能卡 | router 未 import `collect_instance_boundary` 或干跑 `sap_leg` 与 boundary 双调不一致 |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、main @ PR #158 合并后 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/159（已合并）
- 分支：`feat/issue28-consume-dry-run-sap-leg-coherence-20261210` · 运行 `source_sha=b3966abcbab88f973b6f3e66899202b148259d38`
- 部署包：`deployment/packages/repbom-1.12.135-20261210-084731-b3966abc.tgz` · `artifact_id=b9a14a44dca13a208dfc70bf727a97ba`
- 离线：`cd backend && PYTHONPATH=. pytest tests/test_routing_fb_sap_consume_contract.py -k sap_leg_coherence` → **3 passed**

## 验证

- **C2 部署**：`SUDA_ACCEPT_HOST=172.17.15.210 node scripts/internal-deploy-210.js deploy1` → **pass**
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`version=1.12.135` `delivery_ready=true`；`sap_leg_blocked=true`
- **C4 签收**：`accept210 --entry 210.5173 --accept-pr 159 --zpp39a-merge-smoke` → `deployment/receipts/210-accept-210-5173-b9a14a44dca13a208dfc70bf727a97ba.json`
- **C5 合并**：`gh pr merge 159` → main 含 #159

## 偏差

无（部署、冒烟、签收一次通过）

## 下一步

- #28 SAP 腿仍等外部路由证据；速达腿可继续失败路径嵌套字段递进或 consume 与 sap_leg 联合不变量。
- 回退：槽上上一包（`artifact_id=6d4bf64c95e79d4eef5d5514a6cdbce5` / 1.12.134）或 revert `b3966abc`。