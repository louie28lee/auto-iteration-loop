# 20261208-0933 · issue #44 第二十八片 · Prometheus scrape

## 选题与意义

- **选题**：#44 第二十七片（PR #120）已合并后，去掉 `prometheus.yml` 内网 scrape/blackbox 活代码字面量，改 template + 容器 entrypoint 渲染；`prometheus-scrape-connect-defaults` 只读 API 与冒烟。
- **意义**：监控栈换节点时 Prometheus 探测目标须显式 `MONITORING_PUBLIC_HOST` / `SUDA_PROD_HOST`，仓库不再跟踪含 253/pmm19 的配置文件；210 可核对与 #28 速达腿回归。
- **队列**：#28 SAP 腿仍卡 `docs/receipts/20261204-zpp39a-sap-210-route-evidence.md`（获准 S4D/300→210 只读预览路由未入库）；本轮为已登记 #44 配置片（业务行为 = 210 只读核对 + ZPP39A 回归）。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #121 合并；210 `smoke_prometheus_scrape_connect_boundary` + ZPP39A + accept210 |
| 最可能卡 | 槽未配 `MONITORING_PUBLIC_HOST`/`SUDA_PROD_HOST` 导致新业务冒烟 FAIL |
| 存量 | `internal-deploy-210.js`、210 `prod.env` 既有 `CAD_KERNEL_BASE` 派生监控主机、`suda210-address-env.defaults` |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/121（已 merge `4901e2f3`）
- 分支：`feat/issue44-prometheus-scrape-connect-env-20261208` · `source_sha=abb488aff07fad1d6314f73f6a067fffd0b86484`
- 包：`repbom-1.12.99-20261208-093148-abb488af.tgz` · `artifact_id=f715715eb2b36d6fe6d7657a5bebf7eb`

## 验证

- deploy 前 `SUDA_ACCEPT_HOST=172.17.15.210` / `SUDA_PROD_HOST=172.17.15.253`
- `GET /api/build-info` `version=1.12.99` · `source_sha=abb488af…` · `delivery_ready=true`
- `smoke_prometheus_scrape_connect_boundary.py`：OK · monitoring `172.17.2.19`（WARN 与历史标记同值，来自 `CAD_KERNEL_BASE`）· postgres probe host `127.0.0.1`（槽内 `POSTGRES_HOST`）· 4 blackbox targets
- `smoke_zpp39a_routing_preview.py`：exit 0 · rules 1.0.1
- accept210 PR **121** · 回执 `deployment/receipts/210-accept-210-5173-f715715eb2b36d6fe6d7657a5bebf7eb.json`

## 偏差

无（预测卡点未发生；槽上监控/平台主机已由既有 env 覆盖，无需本轮回写 `prod.env`）。

## 下一步

- #44 余下第 2 节地址散点（如 `sap_bom_rfc` 的 `SAP_ASHOST` 回退等）。#28 待外部路由证据。