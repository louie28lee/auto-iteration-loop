# 20261207-1738 · issue #44 第十六片 · SITE_LAN_HOST 只读验收

## 选题与意义

- **选题**：#44 第十五片（PR #108）已合并后，推进 `SITE_LAN_HOST`：去掉宿舍/initdb UI 对 `192.168.1.100` 的写死占位，暴露只读 `site-lan-connect-defaults`。
- **意义**：宿舍与首次库初始化引导依赖实例局域网示例主机；验收槽可核对 env 注入，代码不再静默内嵌历史 IP。
- **队列**：#28 SAP 腿仍卡外部只读路由证据（`docs/receipts` 获准 S4D/300→210 路由）；本轮为已登记 #44 配置片，非交付工具连修。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #109 合并；210 `smoke_site_lan_connect_boundary` + ZPP39A + accept210 |
| 最可能卡 | 本机未设 `SUDA_ACCEPT_HOST` 导致 deploy 拒绝；210 `prod.env` 缺 `SITE_LAN_HOST`；initdb 仅 :8000 可验占位 |
| 存量 | `internal-deploy-210.js`、`package-internal-deploy.js`、suda210 `prod.env` |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/109
- 分支：`feat/issue44-site-lan-connect-env-20261207` → 运行制品 `cc6e6662`（accept210 绑定包）
- 包：`repbom-1.12.87-20261207-173710-cc6e6662.tgz` · `artifact_id=7cca0ce9799423bb18f389aa539cbd96`

## 验证

- 本机 deploy 前导出 `SUDA_ACCEPT_HOST=172.17.15.210`、`SUDA_PROD_HOST=172.17.15.253`
- 210 `prod.env` 追加 `SITE_LAN_HOST=192.168.1.100` 后二次 deploy1 灌入容器
- `GET /api/build-info` `source_sha=cc6e666…` · `version=1.12.87`
- `smoke_site_lan_connect_boundary.py`：OK（WARN：实例 env 仍用历史 `192.168.1.100` 字面量；5173 `/initdb` 与 8000 占位不一致，冒烟已改回退 :8000，合并后本地尚有一行未跟 PR）
- `smoke_zpp39a_routing_preview.py`：exit 0 · rules 1.0.1
- accept210 PR **109** · 回执 `deployment/receipts/210-accept-210-5173-7cca0ce9799423bb18f389aa539cbd96.json`
- PR #109 已 merge

## 偏差

- **发生**：首次 deploy 因缺 `SUDA_ACCEPT_HOST` 退出；210 首次部署后 `SITE_LAN_HOST` 未进容器；冒烟初版只打 5173 `/initdb` 误报 WARN。
- **绕过**：导出 deploy 节点 env；SSH 写 `prod.env` 后重 deploy；冒烟脚本增加 :8000 回退（accept 包为 `cc6e6662`）。

## 下一步

- #44 余下 `VAULT_FETCH_HOST`（`fetch_vault_backlog_note.py`）等；`instances/cnld/suda210-address-env.defaults` 可补 `SITE_LAN_HOST` 行；#28 待获准 SAP 只读路由，不造案例。