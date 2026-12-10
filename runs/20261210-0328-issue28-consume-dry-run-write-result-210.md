# 20261210-0328 · issue #28 · ZPP39A 干跑 consume write_result 为 null 一致闸

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（整理轮 `0225` 后第 1 工作轮；业务案例轮）。
- **意义**：核准 SAP 只读路由前，210 须可观测干跑成功路径未调用写替身时 `consume.write_result` 恒为 null，与 `write_called=false` 一并登记，避免干跑响应夹带替身载荷。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 `consume_dry_run_write_result_coherence` 干跑暴露与 210 冒烟。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #154 开→210 部署 1.12.130→ZPP39A 冒烟含 `consume_dry_run_write_result_coherence`→accept210→合并 |
| 最可能卡 | 干跑响应漏挂新闸字段或与已有 `write_called` 内联断言重复误报 |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、main @ PR #153 合并后 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/154（已合并）
- 分支：`feat/issue28-consume-dry-run-write-result-20261210` · 运行 `source_sha=7940d1a6c5683531d2245eb20a83ab530ba2d422`
- 部署包：`deployment/packages/repbom-1.12.130-20261210-032652-7940d1a6.tgz` · `artifact_id=390daf7a6b686b0010a0d855d0cd803a`
- 离线：`PYTHONPATH=. pytest …::test_consume_dry_run_write_result_coherence_ok` 等 → **2 passed**

## 验证

- **C2 部署**：`SUDA_ACCEPT_HOST=172.17.15.210 node scripts/internal-deploy-210.js deploy1` → **pass**
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`version=1.12.130` `delivery_ready=true`；`line10/20_vornr=0010/0020`
- **C4 签收**：`accept210 --entry 210.5173 --accept-pr 154 --zpp39a-merge-smoke` → `deployment/receipts/210-accept-210-5173-390daf7a6b686b0010a0d855d0cd803a.json`
- **C5 合并**：`gh pr merge 154` → main 含 #154

## 偏差

无（干跑一次挂载成功；冒烟与签收一次通过）

## 下一步

- #28 SAP 腿仍等外部路由证据；速达腿可继续可观测递进（如干跑顶层 `dry_run=true` 与 consume 语义一致闸）。
- 回退：槽上 `deploy1` 上一包（`artifact_id=4604a1143d4dc727e5046562f6c545cd` / 1.12.129）或 revert `7940d1a6`。