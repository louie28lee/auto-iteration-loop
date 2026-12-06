# 运行 · 2026-12-07 06:57 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#44](https://github.com/louie28lee/REPBOM/issues/44) 第六片：`ALLOWED_ORIGINS` 去内网 CORS 默认与只读验收 API（PR [#98](https://github.com/louie28lee/REPBOM/pull/98)） |
| 意义 | 审计表要求 `main.py` 不再静默回退 `172.17.15.253` / `172.16.48.118`；210 可只读核对槽上 CORS 列表来自 `prod.env` |
| PR | https://github.com/louie28lee/REPBOM/pull/98（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | `source_sha=a7bec1bb50305b3d15127b1c908e6f3f497f665d` · `artifact_id=aa4602dc65face5b7c37c0279a5b117b` · `delivery_ready=true`；`smoke_cors_allowed_origins_boundary` + #44 五片回归 + ZPP39A exit 0；回执 `deployment/receipts/210-accept-210-5173-aa4602dc65face5b7c37c0279a5b117b.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由（`instances/cnld/CASES.md`）；本轮为 #44 结构优化业务证据 |

## 预测 vs 实际

- **预测**：打包 → deploy1 → cors 冒烟要求 `from_env=true` → 最可能卡 210 `prod.env` 无 `ALLOWED_ORIGINS`（移除代码默认后暴露）→ prod.env 补全 + redeploy → #44 回归 → accept210 PR 98 → merge；存量 `internal-deploy-210.js`。
- **实际**：首次 cors 冒烟 `configured=false` 如预测；SSH 追加 `ALLOWED_ORIGINS` 后 **再次 deploy1** 通过。**偏差**：绕过方式与 PR #97 第五片相同（验收槽 env 补全 + 同包 redeploy）。

## 循环步回放

1. **选题**：#44 接 PR #97 后 CORS 第六片；连续轮次均为 #44/#45 业务结构片，非交付工具连修；#28 复述 SAP 外部路由卡点。
2. **看现状**：`main.py` 仍默认串含生产/OnlyOffice 内网来源；210 槽无 `ALLOWED_ORIGINS`。
3. **定判据**：210 `cors-allowed-origins-defaults` + #44 五片回归 + ZPP39A + accept210 PR 98 + merge。
4. **做**：分支 `feat/issue44-cors-allowed-origins-20261207` · `a7bec1bb` · v1.12.76。
5. **验证**：`repbom-1.12.76-20261207-065441-a7bec1bb.tgz` → deploy1 → prod.env 补 CORS → redeploy → 冒烟 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`；`suda210-address-env.defaults` 补 CORS 行。

## 命令摘要

```text
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.76-20261207-065441-a7bec1bb.tgz
# 210 prod.env 补 ALLOWED_ORIGINS 后再次 deploy1
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_cors_allowed_origins_boundary.py
# … #44 五片回归 + smoke_zpp39a_routing_preview.py
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 98 --zpp39a-merge-smoke
gh pr merge 98 --merge
```