# 运行 · 2026-12-07 04:45 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#44](https://github.com/louie28lee/REPBOM/issues/44) 第四片：OnlyOffice `ONLYOFFICE_*` 只读核对 API（PR [#96](https://github.com/louie28lee/REPBOM/pull/96)） |
| 意义 | 审计表要求活代码连接 OnlyOffice 只认环境变量；去掉 `office_service` 等对 `172.17.15.253:8080` 的静默默认，210 可只读核对槽上注入的 Document Server 基址 |
| PR | https://github.com/louie28lee/REPBOM/pull/96（已 MERGED `4ef713eb`） |
| 210.5173 | **pass** |
| 证据 | `source_sha=83d21ab6e45c6facc30ba1e764e4fc1e06c75027` · `artifact_id=0ef6de8ccbcd90840bc130ad9f800a1a` · `delivery_ready=true`；`smoke_onlyoffice_connect_boundary` + #44 三片回归 + ZPP39A exit 0；回执 `deployment/receipts/210-accept-210-5173-0ef6de8ccbcd90840bc130ad9f800a1a.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由（`instances/cnld/CASES.md`）；210 `prod.env` 补写 `ONLYOFFICE_*_URL` 后须 redeploy 才进容器环境 |

## 预测 vs 实际

- **预测**：`package-internal-deploy` → deploy1 → `onlyoffice-connect-defaults` `configured=true` → #44 回归冒烟 → accept210 PR 96 → merge；最可能卡 210 仅有 `ONLYOFFICE_SECRET` 无 URL（移除代码默认后暴露）；存量 `internal-deploy-210.js`。
- **实际**：首次冒烟 `configured=false` 如预测；在 210 `prod.env` 补 URL 并 **再次 deploy1** 后冒烟通过（WARN 与前三片一致：字面量与历史相同但须来自 env）。**偏差**：绕过方式为验收槽 `prod.env` 补全 + 同包 redeploy，非改代码回退。

## 循环步回放

1. **选题**：#44 接 PR #95 后 OnlyOffice 第四片（地址配置注入 + 只读验收 API，非交付工具）；#28 复述外部路由卡点。
2. **看现状**：`office_service` / `init_onlyoffice` / `onlyoffice_convert` 仍默认 253:8080；210 仅 `ONLYOFFICE_SECRET`。
3. **定判据**：210 `onlyoffice-connect-defaults` + #44 回归 + ZPP39A + accept210 PR 96 + merge。
4. **做**：分支 `feat/issue44-onlyoffice-connect-env-20261207` · `83d21ab6`。
5. **验证**：`repbom-1.12.73-20261207-044617-83d21ab6.tgz` → deploy1 → prod.env 补全 → redeploy → 冒烟 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`；`instances/cnld/suda210-address-env.defaults` 补 OnlyOffice 行。

## 命令摘要

```text
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.73-20261207-044617-83d21ab6.tgz
# 210 prod.env 补 ONLYOFFICE_DOCUMENT_SERVER_URL / ONLYOFFICE_SERVER_URL 后再次 deploy1
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_onlyoffice_connect_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_sap_gateway_connect_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_suda_ai_connect_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_hikvision_connect_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 96 --zpp39a-merge-smoke
gh pr merge 96 --merge
```