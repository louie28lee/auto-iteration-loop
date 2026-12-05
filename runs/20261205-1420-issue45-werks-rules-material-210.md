# 运行 · 2026-12-05 14:20 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第九片：规则/增强物料/自然切换缺省工厂读实例配置（PR [#60](https://github.com/louie28lee/REPBOM/pull/60)） |
| 意义 | 物料查询与自然切换工作台在未传 factory 时与 `DEFAULT_WERKS` 一致，替代料统计/创建路径同步，减少多实例硬编码 |
| PR | https://github.com/louie28lee/REPBOM/pull/60（已 MERGED → `main`） |
| 210.5173 | **pass** |
| 证据 | v1.12.39 · `fbc69be19c913245b90683b71427c1743d041481` · `artifact_id=0c31fc7514717fce739956becae7bc1d`；`smoke_instance_boundary` 含 `company_name=力达`；accept210 ZPP39A 合并冒烟 rules 1.0.1；回执 `210-accept-210-5173-0c31fc75….json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡 S4D/300→210 只读预览路由证据，本轮未造 SAP 案例；#45 仍剩公司名字面量散点、物料搜索引擎缓存键、mcp 旧探针 |

## 预测 vs 实际

- **预测**：改 `rules` / `enhanced_material_api` / `batch_natural_switch` / `statistics_service` / `replace_rule_service`；210 `deploy1` → `smoke_instance_boundary`（扩 `company_name`）→ accept210 `--accept-pr 60` → merge；最可能卡在本地无 pytest（依赖 210 冒烟）。
- **实际**：与预测一致。**偏差**：无。

## 循环步回放

1. **选题**：#45 OPEN（自动迭代）；最近轮次均为 #45 业务片，非交付工具连修；不接 #28 SAP 腿（外部路由证据未解除，见 `instances/cnld/CASES.md`）。
2. **看现状**：PR #59 已合；盘点待处理含搜索/替代料路径工厂散点。
3. **定判据**：`GET /api/build-info/instance-boundary` + `smoke_instance_boundary.py` + accept210 PR 60 + merge。
4. **做**：分支 `feat/issue45-werks-rules-material-20261205`；v1.12.39 · commit `fbc69be1`。
5. **验证**：`repbom-1.12.39-20261205-141909-fbc69be1.tgz` → deploy1 → smoke exit 0 → accept210（含 ZPP39A）→ `gh pr merge 60 --merge`。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_instance_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.39-20261205-141909-fbc69be1.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 60 --zpp39a-merge-smoke
gh pr merge 60 --merge --delete-branch
```