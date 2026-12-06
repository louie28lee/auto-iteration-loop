# 运行 · 2026-12-06 18:12 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第三十五片：埃安预示 210 冒烟校验 `guangzhou_file_name_pattern` / 特征码 `fileNamePattern`；MCP `_probe_djl_ay7` MARA·MAKT 读实例对象表（PR [#87](https://github.com/louie28lee/REPBOM/pull/87)） |
| 意义 | 第三十四片已对齐运算列公式中的广州列；结存文件上传仍依赖「广州{company}仓」片段，须在 210 只读核对与 `ui-defaults` 同源；MCP DJL 探针表名与 `instance_sap_objects` 一致，减少历史字面量散点 |
| PR | https://github.com/louie28lee/REPBOM/pull/87（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | v1.12.66 · `113f7fc84be97a2e1100a3172d3d7293b4954a2a` · `artifact_id=58ea5657d8b8a9755843e8dfd0c620d1`；`delivery_ready`；埃安冒烟 `guangzhou_file=广州力达仓` 与 rule1 `fileNamePattern` 一致；ZPP39A rules 1.0.1 ids_echoed；回执 `deployment/receipts/210-accept-210-5173-58ea5657d8b8a9755843e8dfd0c620d1.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由（`instances/cnld/CASES.md`）；#45 下一批：其余 MCP 历史任务地址字面量、工厂散点 |

## 预测 vs 实际

- **预测**：v1.12.66 打包 → `deploy1` → 扩展埃安冒烟 + ZPP39A 回归 → `accept210 --accept-pr 87` → merge；最可能卡打包版本门或 apitest 登录；存量 `internal-deploy-210.js`、埃安冒烟脚本。
- **实际**：一次通过，无绕行。**偏差**：无。

## 循环步回放

1. **选题**：#45 连续业务轮；接续第三十四片笔记（MCP 与埃安边界）；#28 复述外部路由卡点。
2. **看现状**：`ui-defaults` 已暴露 `guangzhou_file_name_pattern`，冒烟未验；`_probe_djl_ay7` 仍硬编码 MARA/MAKT。
3. **定判据**：210 埃安冒烟校验 file 名片段 + rule1 `fileNamePattern` + 既有 calc/ui 字段 + ZPP39A 回归 + accept210 PR 87 + merge。
4. **做**：分支 `feat/issue45-aion-smoke-filepattern-djl-ay7-20261206`；扩展冒烟、探针读表、单测与盘点一行。
5. **验证**：`repbom-1.12.66-20261206-180846-113f7fc8.tgz` → deploy1 → 埃安 + ZPP39A exit 0 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_aion_forecast_extra_column_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.66-20261206-180846-113f7fc8.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 87 --zpp39a-merge-smoke
gh pr merge 87 --merge
```