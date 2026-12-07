# 20261208-0510 · issue #44 第二十五片 · SudaMd04 les3 SSH 主机

## 选题与意义

- **选题**：#44 第二十四片（PR #117）已合并后，去掉 `suda_md04_avail` 对 `les3` SSH 目标的活代码默认；聚合 `suda-md04-connect-defaults` 只读 API 与冒烟。
- **意义**：显式 `les3` MD04 调试通道缺 `SUDA_MD04_LES3_HOST` 时立刻失败，换节点只改验收槽 `prod.env`；210 可核对槽上配置与源码无静默回落。
- **队列**：#28 SAP 腿仍卡 `docs/receipts/20261204-zpp39a-sap-210-route-evidence.md`（获准 S4D/300→210 只读预览路由未入库）；本轮为已登记 #44 配置片（业务行为 = 210 只读核对 + ZPP39A 回归），非 12/04 纯签收门禁线。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #118 合并；210 `smoke_suda_md04_connect_boundary` + ZPP39A + accept210 |
| 最可能卡 | 验收槽未配置 `SUDA_MD04_LES3_HOST` 导致新业务冒烟 FAIL |
| 存量 | `internal-deploy-210.js`、210 `prod.env` 地址补全惯例、`suda210-address-env.defaults` |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/118（已 merge `4a5c7390`）
- 分支：`feat/issue44-suda-md04-les3-connect-env-20261208` → `source_sha=8b1b350c5f66bd273edba66bf68d0dcf54814c5b`
- 包（签收绑定）：`repbom-1.12.96-20261208-050905-8b1b350c.tgz` · `artifact_id=5576ee42ba6a173286ea48aac08a9149`

## 验证

- deploy 前导出 `SUDA_ACCEPT_HOST=172.17.15.210` / `SUDA_PROD_HOST=172.17.15.253`
- 210 `prod.env` 追加 `SUDA_MD04_LES3_HOST=les3`（实例调试 SSH 别名，非活代码默认）
- `deploy1 --package` 同上包路径
- `GET /api/build-info` `version=1.12.96` · `source_sha=8b1b350c5f66bd273edba66bf68d0dcf54814c5b` · `delivery_ready=true`
- `smoke_suda_md04_connect_boundary.py`：OK · `les3_ssh_host=les3`（WARN：值仍等于历史标记主机名，须来自 `prod.env`）
- `smoke_zpp39a_routing_preview.py`：exit 0 · rules 1.0.1
- accept210 PR **118** · 回执 `deployment/receipts/210-accept-210-5173-5576ee42ba6a173286ea48aac08a9149.json`

## 偏差

预测卡点（槽未配置 `SUDA_MD04_LES3_HOST`）发生；本轮在 deploy 前 SSH 写入 `prod.env` 并同步 `instances/cnld/suda210-address-env.defaults` 一条注释行，冒烟通过后继续签收。

## 下一步

- #44 余下 `install-node-canonical-hosts.sh` 片段示例 IP、`sap_bom_rfc` 文档样例 `172.16.23.238`、监控注释散点等。#28 待外部路由证据后方可开 SAP 腿真实 BOM 对齐。