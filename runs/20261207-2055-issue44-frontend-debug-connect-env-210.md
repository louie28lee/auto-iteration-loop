# 20261207-2055 · issue #44 第十九片 · 前端调试页连接默认

## 选题与意义

- **选题**：#44 第十八片（PR #111）已合并后，去掉 `ApiDevDebug` / `OfficeDebugViewer` 与 `probe_dev_db_pool_p0` 中 `172.17.15.253`/`210` 活代码默认；聚合 `frontend-debug-connect-defaults` 只读 API。
- **意义**：调试页与 LDZJK 容器探针在换验收/生产节点时只改环境变量，210 可核对 OnlyOffice 与部署节点配置与槽 env 一致。
- **队列**：#28 SAP 腿仍卡 `docs/receipts` 获准 S4D/300→210 只读预览路由证据；本轮为已登记 #44 配置片。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #112 合并；210 `smoke_frontend_debug_connect_boundary` + ZPP39A + accept210 |
| 最可能卡 | 连续打包导致 artifact_id 与 deploy 槽清单不一致，accept210 PACKAGE_IDENTITY_MISMATCH |
| 存量 | `internal-deploy-210.js`、deploy-node / onlyoffice 既有只读 API、210 槽 env |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/112
- 分支：`feat/issue44-frontend-debug-connect-env-20261207` → 运行制品 `source_sha=70406aa3…`
- 包（签收绑定）：`repbom-1.12.90-20261207-205247-70406aa3.tgz` · `artifact_id=21ebcec7c286611d938db085eae97553`

## 验证

- deploy 前导出 `SUDA_ACCEPT_HOST=172.17.15.210` / `SUDA_PROD_HOST=172.17.15.253`
- `GET /api/build-info` `version=1.12.90` · `source_sha=70406aa358cac062a92f6a36a1b5657656e1fdd7`
- `smoke_frontend_debug_connect_boundary.py`：OK accept=172.17.15.210 · onlyoffice 来自槽 env（WARN 若 URL 仍与历史字面量相同）
- `smoke_zpp39a_routing_preview.py`：exit 0 · rules 1.0.1
- accept210 PR **112** · 回执 `deployment/receipts/210-accept-210-5173-21ebcec7c286611d938db085eae97553.json`
- PR #112 已 merge

## 偏差

预测的 PACKAGE_IDENTITY_MISMATCH 发生：同轮多次 `package-internal-deploy` 产生不同 `artifact_id`（`built_at` 参与指纹），须用与槽上 `artifact-manifest.json` 一致的包签收，不能只用首次打包路径。

## 下一步

- #44 余下 `StatusPage` 文案、`install-node-canonical-hosts.snippet`、`backend-vben` 等散点；#28 待外部路由证据。