# 运行 · 2026-12-07 12:20 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#44](https://github.com/louie28lee/REPBOM/issues/44) 第十一片：`HUAWANG_SHARE_HOST` / 挂载去内网默认与只读验收 API（PR [#103](https://github.com/louie28lee/REPBOM/pull/103)） |
| 意义 | 审计表 `172.17.15.208` / `huawang_stations_config` 活代码默认须移除；210 可只读核对共享盘边缘主机与挂载来自 `prod.env`，与日批华望脚本同源 |
| PR | https://github.com/louie28lee/REPBOM/pull/103（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | `source_sha=a3f39b99de54f341d59af602f28986c93dce734c` · `artifact_id=1ca660b9ac63ec8d434ce484443e217c` · `delivery_ready=true`；`smoke_huawang_edge_connect_boundary` + #44 十片回归 + ZPP39A exit 0；回执 `deployment/receipts/210-accept-210-5173-1ca660b9ac63ec8d434ce484443e217c.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由（`instances/cnld/CASES.md`）；下一片可继续 #44 第 2 节余地址（如 `VAULT_SSH_TARGET`）或 #45 工厂散点 |

## 预测 vs 实际

- **预测**：打包 → deploy1 → 华望冒烟要求 `configured=true` → 最可能卡 210 `prod.env` 缺 `HUAWANG_SHARE_HOST` / `HUAWANG_SHARE_MOUNT`（与第十片安卓相同）→ SSH 补 env + redeploy → #44 十片回归 → accept210 PR 103 → merge；存量 `internal-deploy-210.js`。
- **实际**：首次冒烟 `configured=false` 如预测；SSH 追加 `HUAWANG_SHARE_HOST` / `HUAWANG_SHARE_MOUNT` 后 **再次 deploy1** 通过。**偏差**：无。

## 循环步回放

1. **选题**：#44 接 PR #102 后华望边缘第十一片；连续轮为 #44 结构优化业务证据，非交付工具连修；#28 复述外部路由证据卡点。
2. **看现状**：`huawang_stations_config` 与日批脚本仍写死 `172.17.15.208` UNC；main 已合 PR #102。
3. **定判据**：210 `huawang-edge-connect-defaults` + #44 十片回归 + ZPP39A + accept210 PR 103 + merge。
4. **做**：分支 `feat/issue44-huawang-edge-connect-env-20261207` · `a3f39b99` · v1.12.81。
5. **验证**：`repbom-1.12.81-20261207-121634-a3f39b99.tgz` → deploy1 → prod.env 补 HUAWANG → redeploy → 全套冒烟 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`；`instances/cnld/suda210-address-env.defaults` 补华望行。

## 命令摘要

```text
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.81-20261207-121634-a3f39b99.tgz
# 210 prod.env 补 HUAWANG_SHARE_* 后再次 deploy1
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_huawang_edge_connect_boundary.py
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 103 --zpp39a-merge-smoke
gh pr merge 103 --merge
```