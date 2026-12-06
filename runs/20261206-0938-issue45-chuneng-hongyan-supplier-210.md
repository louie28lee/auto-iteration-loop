# 运行 · 2026-12-06 09:38 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第二十七片：楚能红岩重打位图 `supplier_name` 读 `organization_legal_name`；`label-defaults` 只读 API 与冒烟（PR [#79](https://github.com/louie28lee/REPBOM/pull/79)） |
| 意义 | 盘点仍列前端「浙江力达电器股份有限公司」散点于楚能红岩线标重打路径；验收须在真实生产域 API 证明标签供应商名与实例边界法定名一致（与 `prepare-print` 同源） |
| PR | https://github.com/louie28lee/REPBOM/pull/79（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | v1.12.57 · `5278d27ddb7ba3cc053b2c7a32b79413b7c2be5a` · `artifact_id=6f2cdf12bbb65e0a19aca6f47c00a387`；`delivery_ready`；`smoke_chuneng_hongyan_supplier_boundary` legal 对齐；ZPP39A rules 1.0.1 ids_echoed；回执 `deployment/receipts/210-accept-210-5173-6f2cdf12bbb65e0a19aca6f47c00a387.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由（`docs/receipts` 可核对路由证据未补齐）；#45 下一批：历史 SQL/运维脚本 1000/2000 注释、`mcp-control-plane` 余下字面量、#43 凭据 |

## 预测 vs 实际

- **预测**：v1.12.57 打包（前后端版本同步）→ `deploy1` → 三冒烟（boundary + chuneng supplier + ZPP39A）→ `accept210 --accept-pr 79` → merge；最可能卡在 vite 构建或 apitest 无楚能路由权限；存量 `internal-deploy-210.js`。
- **实际**：与预测一致。**偏差**：无。

## 循环步回放

1. **选题**：#45 连续业务轮；#28 复述外部路由卡点，不造 SAP 案例。
2. **看现状**：`ChunengHongyanLineLabelTab.vue` 重打仍写死法定名；后端 `prepare-print` 已读 `default_supplier_name()`。
3. **定判据**：210 三冒烟 + accept210 PR 79 + merge；运行身份 SHA `5278d27d`（包 manifest）。
4. **做**：分支 `feat/issue45-chuneng-hongyan-supplier-legal-20261206`。
5. **验证**：`repbom-1.12.57-20261206-093630-5278d27d.tgz` → deploy1 → smoke exit 0 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_instance_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_chuneng_hongyan_supplier_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.57-20261206-093630-5278d27d.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 79 --zpp39a-merge-smoke
gh pr merge 79 --merge
```