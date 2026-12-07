# 运行 · 2026-12-07 08:02 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#44](https://github.com/louie28lee/REPBOM/issues/44) 第七片：`MINIO_ENDPOINT` / `SUDA_PROD_HOST` 去内网默认与只读验收 API（PR [#99](https://github.com/louie28lee/REPBOM/pull/99)） |
| 意义 | 审计表要求 `minio_service` 不再静默回退 `172.17.15.253:9002`；210 可只读核对槽上 MinIO 端点来自 `prod.env` |
| PR | https://github.com/louie28lee/REPBOM/pull/99（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | `source_sha=ff2b86b2b5975bcd3c5d4bf2e599c32b94b42885` · `artifact_id=40aca4d1c21f66f7ecbca001c9e416fd` · `delivery_ready=true`；`smoke_minio_connect_boundary` + #44 六片回归 + ZPP39A exit 0；回执 `deployment/receipts/210-accept-210-5173-40aca4d1c21f66f7ecbca001c9e416fd.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由（`instances/cnld/CASES.md`）；本轮为 #44 结构优化业务证据 |

## 预测 vs 实际

- **预测**：打包 → deploy1 → minio 冒烟要求 `configured=true` → 最可能卡 210 `prod.env` 无 `MINIO_ENDPOINT`（移除代码默认后暴露）→ prod.env 补全 + redeploy → #44 六片回归 → accept210 PR 99 → merge；存量 `internal-deploy-210.js`。
- **实际**：首次冒烟 `configured=false` 如预测；SSH 追加 `MINIO_ENDPOINT` 后 **再次 deploy1** 通过（WARN 字面量与历史相同但须来自 env）。**偏差**：绕过方式与 PR #98 第六片相同（验收槽 env 补全 + 同包 redeploy）。

## 循环步回放

1. **选题**：#44 接 PR #98 后 MinIO 第七片；连续轮次均为 #44/#45 业务结构片，非交付工具连修；#28 复述 SAP 外部路由卡点。
2. **看现状**：`minio_service` 仍默认 `172.17.15.253:9002`；210 槽 `prod.env` 无 `MINIO_*`。
3. **定判据**：210 `minio-connect-defaults` + #44 六片回归 + ZPP39A + accept210 PR 99 + merge。
4. **做**：分支 `feat/issue44-minio-connect-env-20261207` · `ff2b86b2` · v1.12.77。
5. **验证**：`repbom-1.12.77-20261207-075857-ff2b86b2.tgz` → deploy1 → prod.env 补 MinIO → redeploy → 冒烟 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`；`suda210-address-env.defaults` 补 MinIO 行。

## 命令摘要

```text
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.77-20261207-075857-ff2b86b2.tgz
# 210 prod.env 补 MINIO_ENDPOINT 后再次 deploy1
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_minio_connect_boundary.py
# … #44 六片回归 + smoke_zpp39a_routing_preview.py
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 99 --zpp39a-merge-smoke
gh pr merge 99 --merge
```