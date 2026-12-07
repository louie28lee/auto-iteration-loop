# 运行 · 2026-12-05 05:15 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第二片：ZPP01/ZPP02 与探针 MARA/MARC（PR [#49](https://github.com/louie28lee/REPBOM/pull/49)） |
| 意义 | 工单查询/下达运行时 SAP 函数名与默认工厂走实例对象表；探针脚本可共用 MARA/MARC 配置，无需与全仓业务路径同批改写 |
| PR | https://github.com/louie28lee/REPBOM/pull/49（已 MERGED → `main`） |
| 210.5173 | **pass** |
| 证据 | v1.12.31 · `2ca736d90f5eb7aed33d652147fe70b7994ee16e` · `artifact_id=d281843777047974955f69bf20d1da55`；`smoke_instance_boundary.py` 含 `zpp01_query_fm`/`material_master_table=MARA`；C3a ZPP39A exit 0；accept210 回执 `210-accept-210-5173-d2818437….json` |
| 新坑 | 无 |
| 备注 | 未跑 253 / SAP 写；`main.py` 等大量 `'1000'` 与 mcp 探针仍未挂表；下步 #45 继续扩路径或 #43 凭据 |

## 预测 vs 实际

- **预测**：在首片已验配置表上扩 ZPP01/ZPP02 + 探针表键，210 升 v1.12.31；ZPP39A 回归不受影响；打包须先 bump `frontend/package.json`。
- **实际**：与预测一致；Mac 本机无 pytest venv，单测依赖 CI。**偏差**：打包门禁 `FEATURE_VERSION_NOT_BUMPED` 触发一次，补 bump 后通过。

## 循环步回放

1. **选题**：#45 仍 OPEN，接第二可验切片（ZPP01/ZPP02 + 探针表名）。
2. **看现状**：PR #48 已合、210 在 `4b8791b`；`sap_zpp01_service` 仍硬编码 FM。
3. **定判据**：`smoke_instance_boundary`（扩键）+ C3a + accept210 `--accept-pr 49` + merge main。
4. **做**：改服务与 `probe_instance_matnr_tables.py`；v1.12.31。
5. **验证**：package → deploy1 → 双冒烟 → accept210 → `gh pr merge 49 --squash`。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
python3 backend/scripts/smoke_instance_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js --output deployment/packages/repbom-1.12.31-20261205-051504-2ca736d9.tgz
node scripts/internal-deploy-210.js deploy1 --package …
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 49 --zpp39a-merge-smoke
gh pr merge 49 --squash
```