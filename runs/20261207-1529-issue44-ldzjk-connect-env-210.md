# 20261207-1529 · issue #44 第十四片 · LDZJK 中间库只读验收

## 选题与意义

- **选题**：#44 第十三片（PR #105）已合并后，按审计表推进 LDZJK `DB_SERVER`/`DB_NAME` 的只读核对能力。
- **意义**：速达替代料内核依赖 SQL Server 中间库；补 `ldzjk-connect-defaults` 让验收槽可核对主机/库名注入且回执不含口令，并去掉 `probe_dev_db_pool_p0` 对 `.36`/`.31` 的静默默认。
- **队列**：进行中业务 #28 SAP 腿仍卡外部路由证据（`docs/receipts/*sap*route*` 未解除）；本轮为已登记结构优化 #44，非交付工具连修。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #107 合并；210.5173 `smoke_ldzjk_connect_boundary` + ZPP39A 冒烟 + accept210 |
| 最可能卡 | deploy1 备份 `.sap_password_key` 属主为 root（实例坑）或 shell 未 export `SUDA_ACCEPT_HOST` |
| 存量 | `internal-deploy-210.js`、Mac→`suda210` SSH、`package-internal-deploy.js` |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/107
- 分支：`feat/issue44-ldzjk-connect-env-20261207` → `32577e33`
- 包：`repbom-1.12.84-20261207-152809-32577e33.tgz` · `artifact_id=a9772da74aeebddeaebcf270b80937f2`

## 验证

- 本地 `ldzjk_connect_defaults_payload` 形状校验：ok
- 210 deploy1（`SUDA_ACCEPT_HOST=172.17.15.210` `SUDA_PROD_HOST=172.17.15.253`）；首次失败 root 拥有的 `.sap_password_key`，`sudo chown suda:suda` 后重试成功
- `GET /api/build-info` `source_sha=32577e33…` · `version=1.12.84`
- `smoke_ldzjk_connect_boundary.py`：OK `192.168.27.31` `LDZJK_DEV`（验收槽实例 env）
- `smoke_zpp39a_routing_preview.py`：exit 0 · rules 1.0.1
- accept210 PR **107** · 回执 `deployment/receipts/210-accept-210-5173-a9772da74aeebddeaebcf270b80937f2.json`
- PR #107 已 merge

## 偏差

- **发生**：deploy1 备份撞上 root 属主的 `backend/.sap_password_key`（与 `instances/cnld/PITFALLS.md` 一致）。
- **绕过**：SSH `sudo chown suda:suda` 后同包再次 deploy1；属主在后续 docker 步骤可能再次变 root，需同类案例关注。

## 下一步

- #44 余下 OA/语义种子主机、`SITE_LAN_HOST`、`fetch_vault_backlog_note` 等；#28 待获准 SAP 只读路由后再做联调，不造案例。