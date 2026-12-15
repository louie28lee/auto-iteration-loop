# 20261216-0202 · issue #28 · ZPP39A 干跑闸失败路径 blocked 显式闸（续验）

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（整理轮 `2349` 后第 2 工作轮；续上轮 `0056` 待验）；业务案例轮。
- **意义**：`consume_dry_run_gate_failure_blocked_coherence` 已在分支就绪；本轮补齐 **rebase main → push → PR #185**，并在内网可达时完成 210 部署/冒烟/签收/合并。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 blocked 失败路径显式闸的槽上验收。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #185 → 210 deploy1 v2.0.6 → ZPP39A 冒烟含新闸 → accept210 → merge |
| 最可能卡 | Mac-mini 至 `172.17.15.210` / `pmm19` / `it01-vpn` 内网路由（上轮同卡点） |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、分支已含 `gate_failure_blocked` 实现 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/185
- 分支：`feat/issue28-consume-dry-run-gate-failure-blocked-20261216` · rebase 后 `source_sha=d7463f08`（原 `3b7a3f4a`）
- 版本：`backend/VERSION` **2.0.6**
- 离线：`cd backend && PYTHONPATH=. pytest tests/test_routing_fb_sap_consume_contract.py -k gate_failure_blocked` → **3 passed**
- Git：`git push -u origin` 成功（上轮 GitHub 443 失败，本轮恢复）

## 验证

- **路由探针**（Mac-mini.local）：`ping 172.17.15.210` 100% loss；`ssh -p55122 suda@172.17.15.210` timeout；`ssh pmm19` / `it01-vpn` timeout；`curl :5173/api/build-info` 无响应
- **C2 部署**：未执行（无 suda210 路由）
- **C3 冒烟**：未执行
- **C4 签收 / C5 合并**：未执行

## 偏差

- 预测卡点发生：内网至验收槽仍不可达，**不记为包缺陷**（`PITFALLS.md` / `instances/cnld/PITFALLS.md` C3b）。
- 绕过：GitHub 推送与 PR 创建已完成；rebase `origin/main` 后用 `skip-worktree` 绕开 `zwcad-plugin/...ps1` 行尾噪声以免挡 rebase。

## 下一步

- 内网恢复：`export SUDA_ACCEPT_HOST=172.17.15.210 SUDA_PROD_HOST=172.17.15.253` → `node scripts/internal-deploy-210.js deploy1` → `REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → `accept210 --entry 210.5173 --package <deploy tgz> --accept-pr 185 --zpp39a-merge-smoke` → `gh pr merge 185`
- 合并后：`instances/cnld/ACCEPTANCE.md` 干跑闸列表补 `consume_dry_run_gate_failure_blocked_coherence`（冒烟脚本已断言，文档随 pass 同步）
- 回退：槽未动；PR 可关或保留待续验