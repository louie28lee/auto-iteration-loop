# 20261216-0628 · issue #28 · ZPP39A 干跑闸失败路径 blocked 显式闸（续验）

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（整理轮 `2349` 后第 6 工作轮；续 PR #185 / `runs/20261216-0524`）；业务案例轮。
- **意义**：槽上验收 `consume_dry_run_gate_failure_blocked_coherence`，在 `api_ok=false` 时独立断言 `consume.blocked=true`，压缩干跑失败路径误报面；SAP 真实联调仍等外部路由证据。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 blocked 失败路径显式闸的 **210 槽** 部署/冒烟/签收。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | 内网可达 → deploy1 `d7463f08` → ZPP39A 冒烟含新闸 → accept210 → merge #185 |
| 最可能卡 | **DK WAN** 系统服务 `(Invalid)`；无 `~/ShudaCore/vpn/auth.txt`；Ruijie SSLVPN 连通但 **不承载** 172.17/11.10 路由 |
| 存量 | `vpn-ctl.sh`、`internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、PR #185 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/185
- 分支：`feat/issue28-consume-dry-run-gate-failure-blocked-20261216` · `source_sha=d7463f08` · `backend/VERSION=2.0.6`
- 执行器：`Mac-mini.local`
- 离线：`cd backend && . .venv/bin/activate && PYTHONPATH=. pytest tests/test_routing_fb_sap_consume_contract.py -q` → **123 passed**
- VPN 探测：
  - `vpn-ctl.sh dkwan-up` → **No service**（`DKGAN-ldh04` / `DK WAN` Invalid）
  - `scutil --nc start "Ruijie SSLVPN"` → **Connected**，但 `route -n get 172.17.15.210` 仍走 `192.168.1.1`，`curl :5173` 15s 空响应
  - `~/ShudaCore/vpn/auth.txt` 仍 **不存在**
- 执行器存量修补（不进 Git）：`vpn-ctl.sh` 在无 `auth.txt` 时 `set -u` 展开空 `AUTH_OPT[@]` 会崩溃；改为分支启动命令并提示缺凭据（Obsidian `30-运行层/scripts/shuda-vpn-ondemand/vpn-ctl.sh`）

## 验证

- **网络探针**：`ping 172.17.15.210` 100% loss；`curl :5173/api/build-info` 超时；`11.10.0.70` / `it01-vpn` SSH 超时；`pmm19` 超时
- **C2 部署**：未执行
- **C3 冒烟**：未执行
- **C4 签收 / C5 合并**：未执行

## 偏差

- 预测卡点发生：内网路由仍不可用，**不记为包缺陷**（`instances/cnld/PITFALLS.md` · PLAYBOOK C3b）。
- 附带：`scutil --nc start Ruijie` 可连，但不足以到达 CNLD 验收槽；此前轮次假设的 DKWAN/OpenVPN 仍是唯一可行坐标。
- 执行器修补：`vpn-ctl up` 在无 auth 时先前直接 abort，本轮改为可尝试仅 `--config` 启动（仍可能因无凭据在 openvpn 日志失败，但 Agent 可观测）。

## 下一步

- 主理人侧一次性（不进 Git）：修复 **DK WAN** `(Invalid)` 或在 `~/ShudaCore/vpn/auth.txt` 落盘两行凭据（chmod 600），确认 `ifconfig` 有 `11.10.*` 且 `curl http://172.17.15.210:5173/api/build-info` 通
- 续验：`export SUDA_ACCEPT_HOST=172.17.15.210 SUDA_PROD_HOST=172.17.15.253` → `node scripts/internal-deploy-210.js deploy1` → `REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → `accept210 --accept-pr 185 --zpp39a-merge-smoke` → `gh pr merge 185`
- pass 后：`instances/cnld/ACCEPTANCE.md` 干跑闸列表补 `consume_dry_run_gate_failure_blocked_coherence`
- 回退：槽未动；PR #185 保留开放