# 20261207-1948 · issue #44 第十八片 · flow calib API 基址

## 选题与意义

- **选题**：#44 第十七片（PR #110）已合并后，推进 `calib-feature-lag.py` 默认 HTTP 基址：去掉活代码内 `172.17.15.210`/`253`:8000，改从 `SUDA_ACCEPT_HOST` / `SUDA_PROD_HOST` 拼装；暴露 `flow-calib-connect-defaults`。
- **意义**：IT01→210→253 功能校准脚本在换实例时只改环境变量即可探测两端 OpenAPI/健康面，验收槽可核对与 deploy-node API 基址一致。
- **队列**：#28 SAP 腿仍卡 `docs/receipts` 获准 S4D/300→210 只读预览路由证据；本轮为已登记 #44 配置片，非交付工具连修。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #111 合并；210 `smoke_flow_calib_connect_boundary` + ZPP39A + accept210 |
| 最可能卡 | 本地 deploy 缺 `SUDA_ACCEPT_HOST`；槽上未配 `SUDA_PROD_HOST` 导致 `flow-calib` configured=false |
| 存量 | `internal-deploy-210.js`、`package-internal-deploy.js`、210 `prod.env` 已有部署节点主机 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/111
- 分支：`feat/issue44-flow-calib-connect-env-20261207` → 运行制品 `source_sha=3b434c32…`
- 包（签收绑定）：`repbom-1.12.89-20261207-194612-3b434c32.tgz` · `artifact_id=4dcf474863d03bda8e529b9775fcfa2a`

## 验证

- deploy 前导出 `SUDA_ACCEPT_HOST=172.17.15.210` / `SUDA_PROD_HOST=172.17.15.253`
- `GET /api/build-info` `version=1.12.89` · `source_sha=3b434c321b3dd5f556e19dbdb3f6f516627c480b`
- `smoke_flow_calib_connect_boundary.py`：OK `http://172.17.15.210:8000` / `http://172.17.15.253:8000`（来自槽 env，非代码默认）
- `smoke_zpp39a_routing_preview.py`：exit 0 · rules 1.0.1
- accept210 PR **111** · 回执 `deployment/receipts/210-accept-210-5173-4dcf474863d03bda8e529b9775fcfa2a.json`
- PR #111 已 merge

## 偏差

无（deploy 前须导出主机 env 与 #44 第十二片一致；本轮未再踩 artifact 不一致）。

## 下一步

- #44 余下前端 OnlyOffice/Android 调试文案散点、`install-node-canonical-hosts.sh` 示例 IP；#28 待外部路由证据，不造案例。