# 20261208-0308 · issue #44 第二十三片 · 平台 Compose Postgres 主机

## 选题与意义

- **选题**：#44 第二十二片（PR #115）已合并后，去掉 `suda-platform/supabase` / `monitoring` / `directus` compose 与 `postgrest.conf` 中 `172.17.15.253` Postgres 默认；聚合 `platform-compose-connect-defaults` 只读 API 与冒烟。
- **意义**：平台栈 `docker compose up` 缺 `POSTGRES_HOST` 时立刻失败，换实例只改 env；210 可核对与槽上 Postgres 配置一致，源码不再静默回落生产内网 IP。
- **队列**：#28 SAP 腿仍卡 `docs/receipts` 获准 S4D/300→210 只读预览路由证据；本轮为已登记 #44 配置片（业务行为 = 210 只读核对 + ZPP39A 回归）。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #116 合并；210 `smoke_platform_compose_connect_boundary` + ZPP39A + accept210 |
| 最可能卡 | 打包/部署未显式 `--package` 导致 accept210 制品身份不一致 |
| 存量 | `internal-deploy-210.js`、`aux_postgres_connect`、`deploy-node-connect-defaults` |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/116（已 merge）
- 分支：`feat/issue44-platform-compose-connect-env-20261208` → `source_sha=3b585c7727aa43a6a53a41adca958b9845d9b2fb`
- 包（签收绑定）：`repbom-1.12.93-20261208-030234-3b585c77.tgz` · `artifact_id=abd60daaef96d0109c4b8b11306d9944`

## 验证

- deploy 前导出 `SUDA_ACCEPT_HOST=172.17.15.210` / `SUDA_PROD_HOST=172.17.15.253`
- `deploy1 --package` 同上包路径
- `GET /api/build-info` `version=1.12.93` · `source_sha=3b585c7727aa43a6a53a41adca958b9845d9b2fb` · `delivery_ready=true`
- `smoke_platform_compose_connect_boundary.py`：OK · `postgres_host=127.0.0.1` `postgrest_url=http://127.0.0.1:3000`（槽 `POSTGRES_HOST`，非 compose 活代码默认）
- `smoke_zpp39a_routing_preview.py`：exit 0 · rules 1.0.1
- accept210 PR **116** · 回执 `deployment/receipts/210-accept-210-5173-abd60daaef96d0109c4b8b11306d9944.json`

## 偏差

无（显式 `--package` 一次打包一次签收；预测的身份卡点未发生）。

## 下一步

- #44 余下 `node-canonical-hosts.snippet` 示例 IP、`suda_md04` `les3` 默认、监控栈 Grafana `172.17.2.19` 等散点。#28 待外部路由证据。