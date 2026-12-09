# 20261209-1748 · issue #28 · ZPP39A 冒烟显式断言 row_alignment 核心匹配键

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（整理轮 `1120` 后第 6 工作轮；业务案例轮）。
- **意义**：核准 SAP 只读路由前，210 验收须可单独观测 `row_alignment` 上 id/物料/描述/工序/规则版本与预览对齐，不只看 `all_aligned` 聚合。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅强化速达腿 `row_alignment` 核心键的 210 冒烟与契约单测。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #147 开→210 部署 1.12.123→ZPP39A 冒烟含五项 `*_match`→accept210→合并 |
| 最可能卡 | 无（键已由 `align_consume_rows_with_preview` 产出，此前未逐键断言） |
| 存量 | `package-internal-deploy.js`、`internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、main @ PR #146 合并后 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/147（已合并）
- 分支：`feat/issue28-row-alignment-core-match-smoke-20261209` · 运行 `source_sha=3f9a779e1a97b1749dbe4425d113daf655b30090`
- 部署包：`deployment/packages/repbom-1.12.123-20261209-174603-3f9a779e.tgz` · `artifact_id=12587b60e3b53e096f98ee6f7e03b673`
- 离线：`cd backend && PYTHONPATH=. pytest tests/test_routing_fb_sap_consume_contract.py` → **48 passed**

## 验证

- **C2 部署**：`SUDA_ACCEPT_HOST=172.17.15.210 node scripts/internal-deploy-210.js deploy1 --package …` → **pass**
- **C3 冒烟**：`REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → exit 0；`version=1.12.123` `delivery_ready=true`
- **C4 签收**：`accept210 --entry 210.5173 --accept-pr 147 --zpp39a-merge-smoke` → `deployment/receipts/210-accept-210-5173-12587b60e3b53e096f98ee6f7e03b673.json`
- **C5 合并**：`gh pr merge 147` → main 含 #147

## 偏差

无

## 下一步

- #28 SAP 腿仍等外部路由证据；速达腿可继续可观测递进（如干跑响应暴露 `aligned` 逐行汇总或 `write_eligible` 闸）。
- 回退：槽上 `deploy1` 上一包（`artifact_id=0f4701608fe0333bd220a4044354e448` / 1.12.122）或 revert `3f9a779e`。