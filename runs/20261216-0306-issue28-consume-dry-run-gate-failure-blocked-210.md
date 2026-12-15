# 20261216-0306 · issue #28 · ZPP39A 干跑闸失败路径 blocked 显式闸（续验）

## 选题与意义

- **选题**：`CASES.md` 开放业务 **#28** 速达腿递进（整理轮 `2352` 后第 3 工作轮；续 PR #185 / `runs/20261216-0202`）；业务案例轮。
- **意义**：`consume_dry_run_gate_failure_blocked_coherence` 在闸失败路径独立可观测，保证 `api_ok=false` 时 `consume.blocked=true`，与 `consume_dry_run_blocked_coherence` 可审计对齐；速达腿为 SAP 联调前压缩误报面。
- **SAP 腿卡点（三件事）**
  1. **卡在哪条证据**：`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`、`docs/receipts/20261204-zpp39a-sap-210-route-evidence.md` 仍 **未证实** 获准 SM59/HTTP→`POST /api/routing-fb-rules/preview`。
  2. **缺什么解除**：已批准连接标识 + 真实 BOM 同会话对齐；`ZPP39A_S4D_TO_210_PREVIEW_ROUTE_APPROVED=1`。
  3. **本轮做不了哪一步**：无法在核准路由上做真实 BOM 只读联调；本轮仅速达腿 blocked 失败路径显式闸的槽上验收。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | Mac-mini 执行器拉通 DKWAN/内网 → PR #185 210 deploy1 v2.0.6 → ZPP39A 冒烟含新闸 → accept210 → merge |
| 最可能卡 | Mac-mini 无 `11.10.*` VPN 坐标时 `172.17.15.210` 不可达（`runs/20261216-0202` 同型） |
| 存量 | `internal-deploy-210.js`、`smoke_zpp39a_routing_preview.py`、PR #185 分支 `d7463f08` |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/185
- 分支：`feat/issue28-consume-dry-run-gate-failure-blocked-20261216` · `source_sha=d7463f08` · `backend/VERSION=2.0.6`
- 离线：`cd backend && PYTHONPATH=. pytest tests/test_routing_fb_sap_consume_contract.py -k gate_failure_blocked` → **3 passed**
- 代码侧无新增提交（相对 `0202`）；执行器在 `Mac-mini.local`

## 验证

- **网络探针**
  - 无 VPN：`ping 172.17.15.210` 100% loss；`curl :5173/api/build-info` 超时；`ssh pmm19` 超时
  - `ShudaCore/vpn/vpn-status.sh`：`SHUDA_VPN=DOWN`；`DKWAN=UNKNOWN`（`scutil --nc list` 中 **DK WAN** 为 `(Invalid)`）；`dkwan-up` → `No service`
  - 启用 **Ruijie SSLVPN 2** 后 VPN 显示 Connected（`utun10` / `100.1.1.59`），仍 **无** `172.17.*` 路由，`172.17.15.210:5173` 与 `pmm19:55122` 超时（该通道不满足 suda210 验收，**不记为包缺陷**）
  - 尝试从 iCloud 复制 `pzwj.ovpn` → `ShudaCore/vpn/shuda.ovpn` 失败（`fcopyfile` deadlock）；无本机 `auth.txt`，OpenVPN 按需通道未启用
- **C2 部署**：未执行
- **C3 冒烟**：未执行
- **C4 签收 / C5 合并**：未执行

## 偏差

- 预测卡点发生：Mac-mini 仍缺可达 `172.17.15.210` 的 **DKWAN（11.10.*）** 或等价内网坐标；Ruijie 连通不能替代。
- 附带：误启 Ruijie 后系统 DNS 曾挂住 VPN 补充解析器 `172.17.0.21` 导致 GitHub 解析失败；`scutil --nc stop "Ruijie SSLVPN 2"` 后 `dig github.com @192.168.1.1` 恢复（执行器尾段写回用）。

## 下一步

- 恢复 Mac-mini **DK WAN** 服务有效性（修 `(Invalid)` 或按 `~/ShudaCore/vpn/` 落盘 `shuda.ovpn` + `auth.txt` 后 `vpn-ctl.sh up`），确认 `ifconfig` 出现 `11.10.*` 且 `curl http://172.17.15.210:5173/api/build-info` 通
- 续验：`export SUDA_ACCEPT_HOST=172.17.15.210 SUDA_PROD_HOST=172.17.15.253` → `node scripts/internal-deploy-210.js deploy1` → `REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py` → `accept210 --entry 210.5173 --package <deploy tgz> --accept-pr 185 --zpp39a-merge-smoke` → `gh pr merge 185`
- pass 后：更新 `instances/cnld/ACCEPTANCE.md` 干跑闸列表补 `consume_dry_run_gate_failure_blocked_coherence`
- 回退：槽未动；PR #185 保留开放