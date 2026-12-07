# 运行 · 2026-12-05 04:10 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 工厂 / 公司 / SAP 对象表配置化首片（PR [#48](https://github.com/louie28lee/REPBOM/pull/48)） |
| 意义 | CNLD 实例边界：运行时 SAP 表名与默认工厂从单点 JSON + 环境变量读取，换部署实例不必全仓搜字面量；产品表（IN_HEAD 等）未动 |
| PR | https://github.com/louie28lee/REPBOM/pull/48（已 MERGED → `main`） |
| 210.5173 | **pass** |
| 证据 | v1.12.30 · `4b8791b02889787ae69d1b6f8337117a392fdbc6` · `artifact_id=e27fd4f6d7b508713b42c403a7861aa5`；`GET /api/build-info/instance-boundary` 返回 `default_werks=1000` · `routing_assincom_fm=ZPP_OPERATION_ASSINCOM`；`smoke_instance_boundary.py` exit 0；C3a ZPP39A exit 0；accept210 回执 `production_write_gates=fail_closed` |
| 新坑 | 无 |
| 备注 | 未跑 253 / SAP 写；`sap_bom_rfc` / `main.py` 等 119 处 `'1000'` 留后续 #45 切片；下步 #45 扩表或 #43 凭据 |

## 预测 vs 实际

- **预测**：只读 API + 少量服务改读配置，210 升版一次；ZPP39A 批量预览不受回归；deploy1 无新问题。
- **实际**：与预测一致。**偏差**：无。

## 循环步回放

1. **选题**：#44 已合；选 `结构优化` #45 第一可验切片（配置表 + 代表路径 + 公开只读快照）。
2. **看现状**：`CNLD_INSTANCE_BOUNDARY_AUDIT` §3；#44 的 env 注入模式可复用。
3. **定判据**：`smoke_instance_boundary.py` + C3a + accept210 `--accept-pr 48` + merge main。
4. **做**：`cnld_instance_objects.json`、`utils/instance_boundary`、工单领料 / 电线需求 / ZPP39A 替身；`GET /api/build-info/instance-boundary`。
5. **验证**：package v1.12.30 → deploy1 → 双冒烟 → accept210 → `gh pr merge 48`。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
python3 backend/scripts/smoke_instance_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.30-20261205-040843-4b8791b0.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 48 --zpp39a-merge-smoke
gh pr merge 48 --merge
```