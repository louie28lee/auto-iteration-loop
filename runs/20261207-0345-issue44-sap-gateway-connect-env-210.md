# 运行 · 2026-12-07 03:45 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#44](https://github.com/louie28lee/REPBOM/issues/44) 第三片：SAP Gateway `SAP_GATEWAY_*` 只读核对 API（PR [#95](https://github.com/louie28lee/REPBOM/pull/95)） |
| 意义 | 审计表 `172.16.23.238` 条目要求网关连接只认环境变量；CS03 等已如此实现，210 需可只读核对槽上已注入的网关基址，与 #44 前两片同一验收模式 |
| PR | https://github.com/louie28lee/REPBOM/pull/95（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | `source_sha=6639028a28102d827e4789d3ae554adc99aa939c` · `artifact_id=b1c435023ef8fa5357f9f98aec16a3c6` · `delivery_ready=true`；`smoke_sap_gateway_connect_boundary` + 速达 AI/海康/ZPP39A exit 0；回执 `deployment/receipts/210-accept-210-5173-b1c435023ef8fa5357f9f98aec16a3c6.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由（`instances/cnld/CASES.md`）；冒烟 WARN 为「主机与历史字面量相同但须来自 prod.env」 |

## 预测 vs 实际

- **预测**：`package-internal-deploy` → deploy1 → `sap-gateway-connect-defaults` 显示 `configured=true` → 三片回归冒烟 → accept210 PR 95 → merge；最可能卡 210 未配 `SAP_GATEWAY_*`；存量 `internal-deploy-210.js`。
- **实际**：首次 deploy 后网关冒烟即过（槽上已有 `SAP_GATEWAY_HOST`/`BASE_URL`），WARN 与 #44 前两片一致。**偏差**：预测卡点未发生。

## 循环步回放

1. **选题**：#44 接 PR 94 后的 SAP Gateway 第三片（运行时连接只读验收，非交付工具）。
2. **看现状**：`sap_bom_rfc._sap_gateway_base_url` 已无代码默认 IP，但缺 build-info 与集中 util；#28 复述外部路由卡点。
3. **定判据**：210 `sap-gateway-connect-defaults` + 回归 ZPP39A/海康/速达 AI + accept210 PR 95 + merge。
4. **做**：分支 `feat/issue44-sap-gateway-connect-env-20261207` · `6639028a`。
5. **验证**：`repbom-1.12.72-20261207-034327-6639028a.tgz` → deploy1 → 冒烟 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.72-20261207-034327-6639028a.tgz
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_sap_gateway_connect_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_suda_ai_connect_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_hikvision_connect_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 95 --zpp39a-merge-smoke
gh pr merge 95 --merge
```