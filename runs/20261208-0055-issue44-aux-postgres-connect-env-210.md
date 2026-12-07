# 20261208-0055 · issue #44 第二十一片 · 辅助 Postgres 主机

## 选题与意义

- **选题**：#44 第二十片（PR #113）已合并后，去掉 `backend-vben` 与 `performance-ui` 活代码中的 `172.17.15.253` Postgres 默认；聚合 `aux-postgres-connect-defaults` 只读 API 与冒烟。
- **意义**：辅助后端与主仓换验收/生产节点时只改 `POSTGRES_HOST` 或 `SUDA_PROD_HOST`，210 可核对槽 env 与 API 一致，不再依赖源码字面量。
- **队列**：#28 SAP 腿仍卡 `docs/receipts` 获准 S4D/300→210 只读预览路由证据；本轮为已登记 #44 配置片（业务行为 = 210 只读核对 + ZPP39A 回归）。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #114 合并；210 `smoke_aux_postgres_connect_boundary` + ZPP39A + accept210 |
| 最可能卡 | 同轮重复打包导致 `artifact_id` 与槽清单不一致，accept210 拒签 |
| 存量 | `internal-deploy-210.js`、`deploy-node-connect-defaults`、210 槽 env |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/114
- 分支：`feat/issue44-aux-postgres-connect-env-20261208` → 运行制品 `source_sha=763a7debf4b5c3d2ac7d59701b332159f45e66f2`
- 包（签收绑定）：`repbom-1.12.92-20261208-005240-763a7deb.tgz` · `artifact_id=82ac39cc2e800863bcd5f97b56f2c8f1`

## 验证

- deploy 前导出 `SUDA_ACCEPT_HOST=172.17.15.210` / `SUDA_PROD_HOST=172.17.15.253`
- `GET /api/build-info` `version=1.12.92` · `source_sha=763a7debf4b5c3d2ac7d59701b332159f45e66f2`
- `smoke_aux_postgres_connect_boundary.py`：OK host=`127.0.0.1`（槽 `POSTGRES_HOST`，非活代码默认）
- `smoke_zpp39a_routing_preview.py`：exit 0 · rules 1.0.1
- accept210 PR **114** · 回执 `deployment/receipts/210-accept-210-5173-82ac39cc2e800863bcd5f97b56f2c8f1.json`
- PR #114 已 merge

## 偏差

无（单次打包与 deploy 同包签收，未触发 PACKAGE_IDENTITY_MISMATCH）。

## 下一步

- #44 余下 `install-node-canonical-hosts.sh` 片段、`accept-routing-fb-rules-isolated-pg.py` 等 `172.17.15.253` 散点；#28 待外部路由证据。