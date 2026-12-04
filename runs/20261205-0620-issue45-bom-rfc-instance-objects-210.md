# 运行 · 2026-12-05 06:20 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第三片：CS03 RFC BOM 表名与 sap_usage 默认工厂（PR [#50](https://github.com/louie28lee/REPBOM/pull/50)） |
| 意义 | 制造 BOM 存在性查询（RFC 回退）与 SAP 用量导出默认工厂不再写死 MAST/STKO/STPO/`1000`，多实例可配置而不改产品表名 |
| PR | https://github.com/louie28lee/REPBOM/pull/50（已 MERGED → `main`） |
| 210.5173 | **pass** |
| 证据 | v1.12.32 · `fa100853faac466d2579097298c83e5acc760daf` · `artifact_id=4ec102111b3268615351b5f73d2d6685`；`smoke_instance_boundary` 含 `bom_mast_table=MAST` 等；C3a ZPP39A exit 0；accept210 `210-accept-210-5173-4ec10211….json`；前端 `/` HTTP 200 |
| 新坑 | 无 |
| 备注 | 未跑 253 / SAP 写；#45 仍剩 main/路由层大量默认工厂与 ZFI006 网关路径；下步继续 #45 或 #43 |

## 预测 vs 实际

- **预测**：改 `sap_bom_rfc` + 扩冒烟键 + bump 1.12.32；210 deploy1 后实例边界 API 与 ZPP39A 回归通过；accept210 绑定 PR 50 后 squash merge。
- **实际**：与预测一致。**偏差**：无。本机无 pytest，单测靠 CI。

## 循环步回放

1. **选题**：#45 OPEN，接第三可验切片（BOM RFC 表名 + DEFAULT_PLANT）。
2. **看现状**：PR #49 已合；`sap_bom_rfc` 仍硬编码 `QUERY_TABLE=MAST`；对照 PITFALLS Mac 打包/accept210 PR 绑定。
3. **定判据**：`smoke_instance_boundary`（BOM 三键）+ C3a + accept210 `--accept-pr 50` + merge main。
4. **做**：分支 `feat/issue45-bom-rfc-instance-objects-20261205`；单测 `test_sap_bom_rfc_instance_boundary.py`。
5. **验证**：package `repbom-1.12.32-20261204-224053-fa100853.tgz` → deploy1 → 双冒烟 → accept210 → `gh pr merge 50 --squash`。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_instance_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js --output deployment/packages/repbom-1.12.32-20261204-224053-fa100853.tgz
node scripts/internal-deploy-210.js deploy1 --package …
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 50 --zpp39a-merge-smoke
gh pr merge 50 --squash
```