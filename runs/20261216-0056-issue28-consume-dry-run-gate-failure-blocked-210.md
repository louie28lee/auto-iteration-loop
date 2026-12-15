# 20261216-0056 · issue #28 · ZPP39A 干跑闸失败路径 blocked 显式闸

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（整理轮 `2352` 后第 1 工作轮；业务案例轮）。
- **意义**：嵌套失败闸已含 `blocked`，但无独立可观测键；本轮新增 **`consume_dry_run_gate_failure_blocked_coherence`**，保证闸失败时 `consume.blocked=true`，与成功路径 `consume_dry_run_blocked_coherence` 可审计对齐。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿失败路径 blocked 显式闸（代码已就绪，210/GitHub 验收待网络恢复）。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | 开 PR→210 部署 2.0.6→ZPP39A 冒烟含新闸→accept210→合并 |
| 最可能卡 | `git fetch`/`push` 与 210 路由（上轮 writable 曾 pass，本机外网与 210 可能同时不可达） |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、基线 commit `800ae14d`（#184 writable） |

## 实施

- PR：**none**（`git push` 两次均 `Could not connect to github.com:443`；`ssh git@github.com` 超时）
- 分支：`feat/issue28-consume-dry-run-gate-failure-blocked-20261216` · 本地 `source_sha=3b7a3f4ac6fd77c859d0f39db18ef5417324b5a6`
- 版本：`backend/VERSION` → **2.0.6**
- 离线：`cd backend && PYTHONPATH=. pytest tests/test_routing_fb_sap_consume_contract.py -k gate_failure_blocked` → **3 passed**

## 验证

- **C2 部署**：未执行（`nc -z 172.17.15.210 5173` → closed；`curl` build-info 空响应）
- **C3 冒烟**：未执行（无验收槽可达）
- **C4 签收 / C5 合并**：未执行

## 偏差

- 预测卡点发生：本执行周期 **GitHub 443 与 210:5173 均不可达**；与 `PITFALLS.md`「无 suda210 路由不得把超时记成包缺陷」一致，本轮为**节点路由/外网中断**，非闸门逻辑失败。离线单测已通过。

## 下一步

- 网络恢复后：`git push -u origin feat/issue28-consume-dry-run-gate-failure-blocked-20261216` → `gh pr create` → `SUDA_ACCEPT_HOST=172.17.15.210 node scripts/internal-deploy-210.js deploy1` → `REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → `accept210 --accept-pr <N> --zpp39a-merge-smoke` → 合并；并更新 `instances/cnld/ACCEPTANCE.md` 干跑闸列表加入 `consume_dry_run_gate_failure_blocked_coherence`。
- #28 SAP 腿仍等外部路由证据；不造案例。
- 回退：槽未动；本地分支可 `git reset` 或保留待推。