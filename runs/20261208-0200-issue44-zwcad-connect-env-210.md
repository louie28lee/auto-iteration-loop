# 20261208-0200 · issue #44 第二十二片 · ZWCAD 插件 API 基址

## 选题与意义

- **选题**：#44 第二十一片（PR #114）已合并后，去掉 `zwcad-plugin/Config/ConfigManager` 活代码中的 `172.17.15.253:8000` 默认；聚合 `zwcad-connect-defaults` 只读 API 与冒烟。
- **意义**：CAD 插件换验收/生产节点时只改 `ZWCAD_API_BASE_URL`/`REPBOM_API_BASE_URL` 或本地 `api-base.json`，210 可核对实例 env 与 API 一致，不再依赖源码字面量。
- **队列**：#28 SAP 腿仍卡 `docs/receipts` 获准 S4D/300→210 只读预览路由证据；本轮为已登记 #44 配置片（业务行为 = 210 只读核对 + ZPP39A 回归）。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #115 合并；210 `smoke_zwcad_connect_boundary` + ZPP39A + accept210 |
| 最可能卡 | 同轮重复打包导致 `artifact_id` 与槽清单不一致，accept210 拒签 |
| 存量 | `internal-deploy-210.js`、`deploy-node-connect-defaults`、210 槽 env |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/115（已 merge）
- 分支：`feat/issue44-zwcad-connect-env-20261208` → `source_sha=591ec0adaca788c9030df4e30444458c18b0b687`
- 包（签收绑定）：`repbom-1.12.93-20261208-015701-591ec0ad.tgz` · `artifact_id=d0a7782f0be877a1774e98a9d9ebf8d1`

## 验证

- deploy 前导出 `SUDA_ACCEPT_HOST=172.17.15.210` / `SUDA_PROD_HOST=172.17.15.253`
- `GET /api/build-info` `version=1.12.93` · `source_sha=591ec0adaca788c9030df4e30444458c18b0b687`
- `smoke_zwcad_connect_boundary.py`：OK · `api_base_url=http://172.17.15.253:8000`（槽 `SUDA_PROD_HOST` 拼装，非活代码默认；带 WARN 核对文案）
- `smoke_zpp39a_routing_preview.py`：exit 0 · rules 1.0.1
- accept210 PR **115** · 回执 `deployment/receipts/210-accept-210-5173-d0a7782f0be877a1774e98a9d9ebf8d1.json`

## 偏差

预测卡点发生：`deploy1` 未传 `--package` 时脚本会重新 `package-internal-deploy.js`，槽内 `artifact_id` 与首轮包 `8045d6c0…` 不一致，accept210 首次 `PACKAGE_IDENTITY_MISMATCH`。绕过：以槽上实际制品对应的 `015701` 包显式 `--package` 签收。

## 下一步

- #44 余下 `node-canonical-hosts.snippet` 示例 IP、`suda-platform/supabase` compose 默认等散点；部署务必 `deploy1 --package <路径>`。#28 待外部路由证据。