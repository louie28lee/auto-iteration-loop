# 20261207-1430 · issue #44 第十三片 · PLM 库端点只读验收

## 选题与意义

- **选题**：#44 第十二片（PR #104）已合并后，按审计表推进 PLM `PLM_DB_*` 的只读核对能力。
- **意义**：工程 BOM 等 PLM 通道本已只读 `.env`；补 `plm-connect-defaults` 让验收槽可核对主机/库名注入且回执不含口令，避免误以为代码仍写死 `192.168.27.35`。
- **队列**：进行中业务 #28 SAP 腿仍卡外部路由证据（`docs/receipts/*sap*route*` 未解除）；本轮为已登记结构优化 #44，非交付工具连修。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #105 合并；210.5173 `smoke_plm_connect_boundary` + ZPP39A 冒烟 + accept210 |
| 最可能卡 | 执行器 shell 未 export `SUDA_ACCEPT_HOST`，deploy1 门禁拒绝 |
| 存量 | `internal-deploy-210.js`、Mac→`suda210` SSH、`package-internal-deploy.js` |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/105
- 分支：`feat/issue44-plm-connect-env-20261207` → `156b65c0`
- 包：`repbom-1.12.82-20261207-142503-156b65c0.tgz` · `artifact_id=10b893ecba9d191fb961d8b47c10f2de`

## 验证

- `pytest backend/tests/test_plm_connect_defaults_route.py`：1 passed
- 210 deploy1（`SUDA_ACCEPT_HOST=172.17.15.210` `SUDA_PROD_HOST=172.17.15.253`）
- `GET /api/build-info` `source_sha=156b65c0…` · `version=1.12.82`
- `smoke_plm_connect_boundary.py`：OK `192.168.27.35` `LDPLM`（实例 env，冒烟 WARN _legacy literal_）
- `smoke_zpp39a_routing_preview.py`：exit 0 · rules 1.0.1
- accept210 PR **105** · 回执 `deployment/receipts/210-accept-210-5173-10b893ecba9d191fb961d8b47c10f2de.json`
- PR #105 已 merge

## 偏差

- **发生**：执行器进程未预置 `SUDA_ACCEPT_HOST`。
- **绕过**：本轮 deploy/accept 命令行显式 export `172.17.15.210`/`253`。

## 下一步

- #44 余下前端 OnlyOffice/ApiDevDebug 散点、`fetch_vault_backlog_note` 等；#28 待获准 SAP 只读路由后再做联调，不造案例。