# 20261209-0038 · issue #28 · SAP 消费闸预览 final_vornr 请求序单调

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28**（PR #132 已合后速达腿下一步；业务案例轮）。
- **意义**：同会话消费时预览 `final_vornr` 须随请求 id 严格递增，避免工序号与请求序错位写入 ASSINCOM；干跑暴露 `preview_vornr_order`，为核准 SAP 路由后的真实 BOM 对齐增加一道可观测闸。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 `preview_vornr_order` 闸与离线单测。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #133 合并；210 冒烟含 `preview_vornr_order`；accept210 绑定 PR 133 |
| 最可能卡 | 无（连续多轮 210 技术验收已稳） |
| 存量 | `internal-deploy-210.js` + `SUDA_ACCEPT_HOST=172.17.15.210`、`smoke_zpp39a_routing_preview.py`、main @ PR #132 `defa8ab0` |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/133（**未合并**，待 210 验收）
- 分支：`feat/issue28-preview-vornr-order-20261209` · 运行 `source_sha=74b7d761a…`（包 manifest 与 commit 一致）
- 部署包：`deployment/packages/repbom-1.12.110-20261209-003731-74b7d761.tgz` · `artifact_id=345fb8a885c3467a5a74e2846c5ca2ae`
- 离线：`pytest backend/tests/test_routing_fb_sap_consume_contract.py` → **33 passed**

## 验证

- **C2 部署**：`SUDA_ACCEPT_HOST=172.17.15.210 node scripts/internal-deploy-210.js deploy1 --package …` → **失败**（ssh:55122 与 `curl :5173` 均超时；ping 100% 丢包）
- C3 冒烟 / C4 签收 / C5 合并：**未执行**（无验收槽可达）

## 偏差

- 预测「最可能卡：无」不成立：本执行端到 `172.17.15.210` 无内网路由，与 `instances/cnld/NODES.md` 要求「内网验证在可达节点」不一致；上轮 12-08 同路径曾 pass，属**环境路由瞬时不可达**，不是制品或闸门逻辑失败。

## 下一步

- 在可达 `suda210` 的节点（Mac mini 执行器）重跑：`deploy1` → `smoke_zpp39a_routing_preview.py` → `accept210 --accept-pr 133` → 再 `gh pr merge`。
- #28 SAP 腿仍等外部路由证据；不造案例。
- 回退：210 未部署本包，无需槽回滚；若误合 PR 可 revert `74b7d761`。