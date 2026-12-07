# 运行 · 2026-12-07 09:04 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#44](https://github.com/louie28lee/REPBOM/issues/44) 第八片：`MES_DB_HOST` 去内网默认与只读验收 API（PR [#100](https://github.com/louie28lee/REPBOM/pull/100)） |
| 意义 | 审计表 `192.168.1.110` 活代码默认须移除；210 可只读核对 MES SQL 端点来自 `prod.env`，工艺编制/MES 连接不再静默内嵌 CNLD 地址 |
| PR | https://github.com/louie28lee/REPBOM/pull/100（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | `source_sha=2281631b08209e0c198630a50f8c39a993bb5334` · `artifact_id=fc2ea3be61ec92417dfa9ed31b9f2120` · `delivery_ready=true`；`smoke_mes_connect_boundary` + #44 七片回归 + ZPP39A exit 0；回执 `deployment/receipts/210-accept-210-5173-fc2ea3be61ec92417dfa9ed31b9f2120.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由（`instances/cnld/CASES.md` 三件事已满足复述）；本轮为 #44 结构优化业务证据 |

## 预测 vs 实际

- **预测**：打包 → deploy1 → mes 冒烟要求 `configured=true` → 最可能卡 210 `prod.env` 缺 `MES_DB_HOST`（与第七片 MinIO 相同）→ env 补全 + redeploy → #44 七片回归 → accept210 PR 100 → merge；存量 `internal-deploy-210.js`。
- **实际**：单轮 deploy1 后 `mes-connect-defaults` 已 `configured=true`（WARN 字面量与槽上 env 一致）。**偏差**：未触发 env 补全与二次 deploy；210 槽已有 `MES_DB_HOST`。

## 循环步回放

1. **选题**：#44 接 PR #99 后 MES 第八片；连续轮为 #44/#45 实例边界片，非交付工具连修；#28 复述外部路由证据卡点。
2. **看现状**：四支 MES 服务与 daily-slice `mes_connect` 仍默认 `192.168.1.110`；main 已合 PR #99。
3. **定判据**：210 `mes-connect-defaults` + #44 七片回归 + ZPP39A + accept210 PR 100 + merge。
4. **做**：分支 `feat/issue44-mes-connect-env-20261207` · `2281631b` · v1.12.78。
5. **验证**：`repbom-1.12.78-20261207-090250-2281631b.tgz` → deploy1 → 全套冒烟 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.78-20261207-090250-2281631b.tgz
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_mes_connect_boundary.py
# … #44 七片回归 + smoke_zpp39a_routing_preview.py
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 100 --zpp39a-merge-smoke
gh pr merge 100 --merge
```