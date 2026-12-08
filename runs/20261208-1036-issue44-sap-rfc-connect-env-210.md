# 20261208-1036 · issue #44 第二十九片 · SAP PyRFC SAP_ASHOST

## 选题与意义

- **选题**：#44 第二十八片（PR #121）已合并后，集中 `SAP_ASHOST`/`SAP_*` 直连 PyRFC 读取路径（`sap_bom_rfc` 回退通道），暴露 `sap-rfc-connect-defaults` 只读 API；210 核对 + #28 速达腿回归。
- **意义**：审计表 `172.16.23.238`/lidaserver 的 SAP 直连语义须只靠 `SAP_ASHOST` 注入，仓库活代码与模块文档不再夹带该 IP；换实例可核对 RFC 回退是否显式配置。
- **队列**：#28 SAP 腿仍卡 `docs/receipts/20261204-zpp39a-sap-210-route-evidence.md`（获准 S4D/300→210 只读预览路由未入库）；本轮为已登记 #44 配置片（业务行为 = 210 只读 API + ZPP39A 回归）。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #122 合并；210 `smoke_sap_rfc_connect_boundary` + ZPP39A + accept210 |
| 最可能卡 | 槽未配 `SAP_ASHOST` 导致冒烟对 `configured` 误判（本 API 允许未配置但须 `legacy_literals_removed`） |
| 存量 | `internal-deploy-210.js`、`package-internal-deploy.js`、210 `prod.env` 既有 SAP 直连主机 |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/122（已 merge）
- 分支：`feat/issue44-sap-rfc-connect-env-20261208` · `source_sha=be1fa13771c164098cdf37618fa482720fd93fc0`
- 包：`repbom-1.12.100-20261208-103540-be1fa137.tgz` · `artifact_id=6d4c42152309e48c944d76d5d09764ec`

## 验证

- deploy 前 `SUDA_ACCEPT_HOST=172.17.15.210` / `SUDA_PROD_HOST=172.17.15.253`
- `GET /api/build-info` `version=1.12.100` · `source_sha=be1fa137…` · `delivery_ready=true`
- `smoke_sap_rfc_connect_boundary.py`：OK · `configured=True` · `ashost=192.168.27.6`（槽 env，非 `172.16.23.238`）
- `smoke_zpp39a_routing_preview.py`：exit 0 · rules 1.0.1
- accept210 PR **122** · 回执 `deployment/receipts/210-accept-210-5173-6d4c42152309e48c944d76d5d09764ec.json`

## 偏差

无（预测卡点未发生；槽上已配 `SAP_ASHOST`，冒烟按 env 核对通过）。

## 下一步

- #44 余下第 2 节散点（如 `docs/runtime/sap-gateway.lock.json` 中协调 URL、`lidaelec.com` 邮域等）。#28 待外部路由证据。