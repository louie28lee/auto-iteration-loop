# 20261207-1845 · issue #44 第十七片 · VAULT_FETCH_HOST 只读验收

## 选题与意义

- **选题**：#44 第十六片（PR #109）已合并后，推进 `VAULT_FETCH_HOST`：去掉 `fetch_vault_backlog_note.py` 对 `172.16.49.87` 的静默默认，暴露只读 `vault-fetch-connect-defaults`。
- **意义**：思路 Backlog SSH 兼容拉回依赖实例 Vault 主机；验收槽可核对 env 注入，未配置时脚本显式失败而非回退历史 IP。
- **队列**：#28 SAP 腿仍卡外部只读路由证据；本轮为已登记 #44 配置片。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #110 合并；210 `smoke_vault_fetch_connect_boundary` + ZPP39A + accept210 |
| 最可能卡 | 缺 `SUDA_ACCEPT_HOST` 导致 deploy 拒绝；210 `prod.env` 缺 `VAULT_FETCH_HOST`；二次 deploy 后 `artifact_id` 与首轮包不一致导致 accept210 失败 |
| 存量 | `internal-deploy-210.js`、`package-internal-deploy.js`、SSH `suda210` `prod.env` |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/110
- 分支：`feat/issue44-vault-fetch-connect-env-20261207` → 运行制品 `source_sha=2140b159…`
- 包（签收绑定）：`repbom-1.12.88-20261207-184222-2140b159.tgz` · `artifact_id=176817d698ffd8aa8d94416e8e016ca9`

## 验证

- deploy 前导出 `SUDA_ACCEPT_HOST` / `SUDA_PROD_HOST`
- 210 `prod.env` 追加 `VAULT_FETCH_HOST=172.16.49.87` 后二次 deploy1
- `GET /api/build-info` `version=1.12.88` · `source_sha=2140b159…`
- `smoke_vault_fetch_connect_boundary.py`：OK（WARN：实例 env 仍用历史字面量 `172.16.49.87`）
- `smoke_zpp39a_routing_preview.py`：exit 0 · rules 1.0.1
- accept210 PR **110** · 回执 `deployment/receipts/210-accept-210-5173-176817d698ffd8aa8d94416e8e016ca9.json`
- PR #110 已 merge

## 偏差

- **发生**：首轮 accept210 用 `184048` 包因二次 deploy 导致槽上 `artifact_id` 与包 manifest 不一致而 `PACKAGE_IDENTITY_MISMATCH`。
- **绕过**：改用与槽一致的 `184222` 包重跑 accept210。

## 下一步

- #44 余下 `install-node-canonical-hosts.sh`、活代码中残余 `172.16.23.238`/`172.17.15.253` 散点；#28 待获准 SAP 只读路由，不造案例。