# 20261208-0828 · issue #44 第二十七片 · P0 canonical hosts

## 选题与意义

- **选题**：#44 余下 `install-node-canonical-hosts` 仓库内嵌 IP 片段；删 `node-canonical-hosts.snippet`，改读本地 `node-canonical-hosts.env`；`canonical-hosts-connect-defaults` 只读 API + 210 冒烟。
- **意义**：P0 hosts 安装不再从 Git 拉活 IP；验收槽可核对规范名与部署节点 env 已配置，换节点只改 env 文件。
- **队列**：#28 SAP 腿仍卡 `docs/receipts/20261204-zpp39a-sap-210-route-evidence.md`（获准 S4D/300→210 只读预览路由未入库）；本轮为已登记 #44 配置片（业务行为 = 210 只读核对 + ZPP39A 回归）。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #120 合并；210 `smoke_canonical_hosts_connect_boundary` + ZPP39A + accept210 |
| 最可能卡 | 槽上 `SUDA_ACCEPT_HOST`/`SUDA_PROD_HOST` 未注入导致 canonical 冒烟 FAIL |
| 存量 | `internal-deploy-210.js`、210 既有 `prod.env` 地址补全、`suda210-address-env.defaults` |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/120（已 merge）
- 分支：`feat/issue44-canonical-hosts-connect-env-20261208` · `source_sha=fc80bcf6a6e1291846a36e5c86f4980e26b77921`
- 包：`repbom-1.12.98-20261208-082701-fc80bcf6.tgz` · `artifact_id=97bc068e83714bdf01342559f9ddd26a`

## 验证

- deploy 前 `SUDA_ACCEPT_HOST=172.17.15.210` / `SUDA_PROD_HOST=172.17.15.253`
- `GET /api/build-info` `version=1.12.98` · `source_sha=fc80bcf6…` · `delivery_ready=true`
- `smoke_canonical_hosts_connect_boundary.py`：OK · accept/prod 210/253 · snippet 已退场
- `smoke_zpp39a_routing_preview.py`：exit 0 · rules 1.0.1
- accept210 PR **120** · 回执 `deployment/receipts/210-accept-210-5173-97bc068e83714bdf01342559f9ddd26a.json`

## 偏差

无（槽上部署节点 env 已齐备，未触发预测卡点；包 manifest 与槽 identity 一致，无需重打签收包）。

## 下一步

- #44 余下监控 `prometheus.yml` 注释散点等。#28 待外部路由证据。
- #28 卡点复述：缺获准 S4D/300→210 只读预览路由证据；解除前不能做 SAP 腿真实 BOM 对齐。