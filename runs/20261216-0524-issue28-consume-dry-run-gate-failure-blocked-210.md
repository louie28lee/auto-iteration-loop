# 20261216-0524 · issue #28 · ZPP39A 干跑闸失败路径 blocked 显式闸（续验）

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（整理轮 `2352` 后第 5 工作轮；续 PR #185 / `runs/20261216-0413`）；业务案例轮。
- **意义**：槽上验收 `consume_dry_run_gate_failure_blocked_coherence`，在 `api_ok=false` 时独立断言 `consume.blocked=true`，压缩干跑失败路径误报面；SAP 真实联调仍等外部路由证据。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 blocked 失败路径显式闸的 **210 槽** 部署/冒烟/签收。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | DKWAN 或 OpenVPN 恢复内网 → deploy1 v2.0.6 `d7463f08` → ZPP39A 冒烟含新闸 → accept210 → merge #185 |
| 最可能卡 | Mac-mini **DK WAN** `scutil` 为 `(Invalid)`，`DKGAN-ldh04` → `No service`；无 `auth.txt` 则 OpenVPN 不能非交互拉起 |
| 存量 | `vpn-ctl.sh`、`internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、PR #185 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/185
- 分支：`feat/issue28-consume-dry-run-gate-failure-blocked-20261216` · `source_sha=d7463f08` · `backend/VERSION=2.0.6`
- 执行器：`Mac-mini.local`
- 离线：`cd backend && . .venv/bin/activate && PYTHONPATH=. pytest tests/test_routing_fb_sap_consume_contract.py -q` → **123 passed**
- VPN：`vpn-ctl.sh dkwan-up` → **No service**；`DK WAN` UUID `59D8E18F-…` 仍为 `(Invalid)`；`dkwan.app` 进程在，无 `11.10.*`；`~/ShudaCore/vpn/auth.txt` **不存在**
- PR 评论：https://github.com/louie28lee/REPBOM/pull/185#issuecomment-7750293707

## 验证

- **网络探针**：`ping 172.17.15.210` 100% loss；`curl :5173/api/build-info` 5s 超时；`ssh it01-lan`（`172.16.53.10:55122`）超时；`ssh -p55122 172.17.15.210` 超时
- **C2 部署**：未执行
- **C3 冒烟**：未执行（脚本在超时前未能读到 `build-info`）
- **C4 签收 / C5 合并**：未执行

## 偏差

- 预测卡点发生：内网路由仍不可用，**不记为包缺陷**（`instances/cnld/PITFALLS.md` · PLAYBOOK C3b）。
- 附带：`it01-lan` 与上轮假设的「LAN 可达 IT01 跳板」在本轮亦超时，说明当前仅 Wi‑Fi 出网、无 CNLD 内网坐标。

## 下一步

- 主理人侧一次性动作（不进 Git）：修复 **DK WAN** 系统服务 `(Invalid)`（GUI 连一次存凭据），或按 `~/ShudaCore/vpn/` 落盘 `auth.txt`（chmod 600）后 `vpn-ctl.sh up`，确认 `ifconfig` 有 `11.10.*` 且 `curl http://172.17.15.210:5173/api/build-info` 通
- 续验：`export SUDA_ACCEPT_HOST=172.17.15.210 SUDA_PROD_HOST=172.17.15.253` → `node scripts/internal-deploy-210.js deploy1` → `REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → `accept210 --entry 210.5173 --package <deploy tgz> --accept-pr 185 --zpp39a-merge-smoke` → `gh pr merge 185`
- pass 后：更新 `instances/cnld/ACCEPTANCE.md` 干跑闸列表补 `consume_dry_run_gate_failure_blocked_coherence`
- 回退：槽未动；PR #185 保留开放