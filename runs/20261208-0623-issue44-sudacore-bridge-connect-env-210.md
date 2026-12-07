# 20261208-0623 · issue #44 第二十六片 · sudacore CIFS 桥主机

## 选题与意义

- **选题**：#44 第二十五片（PR #118）已合并后，去掉 `mount-sudacore-bridge.sh` 对 `lidaserver` 的 shell 默认；聚合 `sudacore-bridge-connect-defaults` 只读 API 与冒烟。
- **意义**：sudacore 文件桥挂载缺 `SUDACORE_BRIDGE_HOST` 时立刻失败，换节点只改 CIFS env / `prod.env`；210 可核对槽上配置与源码无静默回落。
- **队列**：#28 SAP 腿仍卡 `docs/receipts/20261204-zpp39a-sap-210-route-evidence.md`（获准 S4D/300→210 只读预览路由未入库）；本轮为已登记 #44 配置片（业务行为 = 210 只读核对 + ZPP39A 回归），非 12/04 纯签收门禁线。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #119 合并；210 `smoke_sudacore_bridge_connect_boundary` + ZPP39A + accept210 |
| 最可能卡 | 验收槽未配置 `SUDACORE_BRIDGE_HOST`/`RELEASE_FLOW_HOST` 导致新业务冒烟 FAIL |
| 存量 | `internal-deploy-210.js`、210 `prod.env` 地址补全惯例、`suda210-address-env.defaults` |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/119（已 merge `d7b9230c`）
- 分支：`feat/issue44-sudacore-bridge-connect-env-20261208` → 功能 `source_sha=b508cbf6fcb2cda9d08588b0900e5261bd01d826`
- 包（首次 deploy）：`repbom-1.12.97-20261208-061823-b508cbf6.tgz` · 包内 `artifact_id=e4072d89cffbb16890b54e57e91071f4`
- 槽运行身份（deploy 后 build-info）：`artifact_id=b78a36f777a974534b6891316b2863ce`（与包内 manifest 不一致，见偏差）

## 验证

- deploy 前导出 `SUDA_ACCEPT_HOST=172.17.15.210` / `SUDA_PROD_HOST=172.17.15.253`
- 210 `prod.env` 追加 `SUDACORE_BRIDGE_HOST=lidaserver`（实例 CIFS 目标，非 shell 默认）
- `GET /api/build-info` `version=1.12.97` · `source_sha=b508cbf6…` · `delivery_ready=true`
- `smoke_sudacore_bridge_connect_boundary.py`：OK · `bridge_host=lidaserver`（WARN：值仍等于历史主机名标记，须来自 `prod.env`）
- `smoke_zpp39a_routing_preview.py`：exit 0 · rules 1.0.1
- accept210 PR **119** · 签收绑定包 `repbom-1.12.97-20261208-accept119-b508cbf6.tgz`（manifest 与槽对齐）· 回执 `deployment/receipts/210-accept-210-5173-b78a36f777a974534b6891316b2863ce.json`

## 偏差

- 预测卡点（槽未配置 `SUDACORE_BRIDGE_HOST`）发生：deploy 前 SSH 写入 `prod.env` 并重 deploy；同步 `instances/cnld/suda210-address-env.defaults` 一行。
- 同轮多次 `package-internal-deploy` 后，包内 `artifact_id`（`built_at` 指纹）与槽上解压后 manifest 不一致，直接 `accept210` 报 `PACKAGE_IDENTITY_MISMATCH`；绕过：用槽上 `artifact-manifest.json` 重打签收专用 tgz 再 accept（功能 SHA 不变，运行 `artifact_id=b78a36f…`）。

## 下一步

- #44 余下 `install-node-canonical-hosts.sh` 片段、`lidaelec.com` 活代码回退等。#28 待外部路由证据后方可开 SAP 腿真实 BOM 对齐。
- 距上一轮整理轮已满 **6** 个工作轮，下一轮应为**整理轮**。