# 20261208-0410 · issue #44 第二十四片 · 监控生产 Compose 公网 URL

## 选题与意义

- **选题**：#44 第二十三片（PR #116）已合并后，去掉 `suda-platform/monitoring/docker-compose.prod.yml` 中 Grafana/Alertmanager 的 `172.17.2.19` 活代码默认；聚合 `monitoring-compose-connect-defaults` 只读 API 与冒烟。
- **意义**：生产监控栈 `docker compose up` 缺 `MONITORING_PUBLIC_HOST` 时立刻失败，换节点只改 env；210 可核对与槽上 `CAD_KERNEL_BASE` 同源的监控公网 URL，源码不再静默回落 pmm19 IP。
- **队列**：#28 SAP 腿仍卡 `docs/receipts/20261204-zpp39a-sap-210-route-evidence.md`（获准 S4D/300→210 只读预览路由未入库）；本轮为已登记 #44 配置片（业务行为 = 210 只读核对 + ZPP39A 回归），非 12/04 纯签收门禁线。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #117 合并；210 `smoke_monitoring_compose_connect_boundary` + ZPP39A + accept210 |
| 最可能卡 | 未同步 `frontend/package.json` 升版导致打包闸失败 |
| 存量 | `internal-deploy-210.js`、`ie_kernel_connect`、`CAD_KERNEL_BASE` 推导主机 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/117（已 merge）
- 分支：`feat/issue44-monitoring-compose-connect-env-20261208` → `source_sha=ddfd8eb395f0e6aa880cf3869c537cec98baf33d`
- 包（签收绑定）：`repbom-1.12.95-20261208-040606-ddfd8eb3.tgz` · `artifact_id=9960e421c055e9187e563f00f562c61e`

## 验证

- deploy 前导出 `SUDA_ACCEPT_HOST=172.17.15.210` / `SUDA_PROD_HOST=172.17.15.253`
- `deploy1 --package` 同上包路径
- `GET /api/build-info` `version=1.12.95` · `source_sha=ddfd8eb395f0e6aa880cf3869c537cec98baf33d` · `delivery_ready=true`
- `smoke_monitoring_compose_connect_boundary.py`：OK · host 由 `CAD_KERNEL_BASE` 推导 `172.17.2.19`（WARN 提示须来自实例 env，非 compose 内嵌默认）
- `smoke_zpp39a_routing_preview.py`：exit 0 · rules 1.0.1
- accept210 PR **117** · 回执 `deployment/receipts/210-accept-210-5173-9960e421c055e9187e563f00f562c61e.json`

## 偏差

首轮打包使用未升版的 `frontend/package.json`（1.12.93），已补 `chore: 对齐 frontend 版本 1.12.95` 后重打同一功能 SHA 链终端提交 `ddfd8eb3`。

## 下一步

- #44 余下 `node-canonical-hosts.snippet` 示例 IP、`suda_md04` `les3` 默认、监控 `prometheus.yml` 注释散点等。#28 待外部路由证据后方可开 SAP 腿真实 BOM 对齐。