# 20261207-1634 · issue #44 第十五片 · OA / 语义种子跳板只读验收

## 选题与意义

- **选题**：#44 第十四片（PR #107）已合并后，推进 OA `OA_DB_*` 只读核对与语义种子 `SEMANTIC_SEED_HOST`（去掉四支 `semantic_seed_*_v0` 对 `192.168.27.33` 的 SSH 默认）。
- **意义**：项目进度与 OA 表单语义灌入依赖可配置的 OA 与 dba33 跳板；验收槽可核对注入且脚本缺 env 时显式失败，不静默回退内网 IP。
- **队列**：#28 SAP 腿仍卡外部只读路由证据；本轮为已登记 #44 业务配置片，非交付工具连修。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #108 合并；210 `smoke_oa_semantic_connect_boundary` + ZPP39A + accept210 |
| 最可能卡 | deploy1 备份 `.sap_password_key` 属主；210 缺 `SEMANTIC_SEED_HOST` 导致新冒烟失败 |
| 存量 | `internal-deploy-210.js`、`package-internal-deploy.js`、suda210 `prod.env` |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/108
- 分支：`feat/issue44-oa-semantic-connect-env-20261207` → `c56169ea`
- 包：`repbom-1.12.85-20261207-163124-c56169ea.tgz` · `artifact_id=cfe3ade0a6656a5ecf2e12f70edcb185`

## 验证

- 210 `prod.env` 补 `SEMANTIC_SEED_HOST=192.168.27.33`（实例 env，非代码默认）
- deploy1：首次备份失败 root 属主 `.sap_password_key`，`sudo chown suda:suda` 后重试成功
- `GET /api/build-info` `source_sha=c56169ea…` · `version=1.12.85`
- `smoke_oa_semantic_connect_boundary.py`：OK OA `172.17.15.222`/`ekp`、seed `192.168.27.33`（WARN 为实例仍用历史地址字面量，来自 env）
- `smoke_zpp39a_routing_preview.py`：exit 0 · rules 1.0.1
- accept210 PR **108** · 回执 `deployment/receipts/210-accept-210-5173-cfe3ade0a6656a5ecf2e12f70edcb185.json`
- PR #108 已 merge

## 偏差

- **发生**：deploy1 备份再次撞上 root 属主 `.sap_password_key`；210 原无 `SEMANTIC_SEED_HOST`。
- **绕过**：chown 后同包重 deploy；SSH 追加 `SEMANTIC_SEED_HOST` 到共享 `prod.env`。

## 下一步

- #44 余下 `SITE_LAN_HOST`、`VAULT_FETCH_HOST` 等；#28 待获准 SAP 只读路由，不造案例。