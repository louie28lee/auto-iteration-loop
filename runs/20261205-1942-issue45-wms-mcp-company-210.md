# 运行 · 2026-12-05 19:42 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第十四片：WMS 回退工厂、考勤标题公司与 MCP 探针读实例配置（PR [#66](https://github.com/louie28lee/REPBOM/pull/66)） |
| 意义 | 第十三片后仍遗留的 `wms_stock` 空 `wh_no→"1000"`、考勤导出标题写死「力达」、MCP 网关探针写死 `PLANT`；统一读 `DEFAULT_WERKS` / `COMPANY_NAME` 与 `cnld_instance_objects.json` |
| PR | https://github.com/louie28lee/REPBOM/pull/66（已 MERGED → `main` `947eb757`） |
| 210.5173 | **pass** |
| 证据 | v1.12.44 · `3291e115ef93decc1875dcebf3b1e0cf141505aa` · `artifact_id=6792a54d084779902643eadbca027ffa`；`smoke_instance_boundary` werks=1000 company=力达 instance=CNLD；ZPP39A rules 1.0.1 ids_echoed；回执 `deployment/receipts/210-accept-210-5173-6792a54d….json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡 `docs/receipts/20261202-zpp39a-sap-preview-id-contract.md` / `20261204-zpp39a-sap-210-route-evidence.md`；#45 下一批：`repall6d3` 工厂字面量、考勤组织路径等公司名散点 |

## 预测 vs 实际

- **预测**：盘点第十四片 → 分支改 `wms_stock` / 考勤标题 / `instance_plant` + 七探针 → 单测 → `package-internal-deploy` → `deploy1` → `smoke_instance_boundary` + ZPP39A → `accept210 --accept-pr 66` → merge；最可能卡在远端 npm 安装；存量 `internal-deploy-210.js`。
- **实际**：与预测一致。**偏差**：无。

## 循环步回放

1. **选题**：#45 OPEN（结构优化业务片，连续 #45 切片非交付工具）；#28 复述 SAP 路由证据卡点，本轮不造 SAP 案例。
2. **看现状**：上轮笔记「公司名字面量、mcp 旧探针」；第十三片已改路由但 `wms_stock` 循环内仍 `"1000"`。
3. **定判据**：210 `smoke_instance_boundary` + ZPP39A + accept210 PR 66 + merge。
4. **做**：分支 `feat/issue45-wms-mcp-company-20261205` · v1.12.44 · `3291e115`。
5. **验证**：`repbom-1.12.44-20261205-194024-3291e115.tgz` → deploy1 → smoke exit 0 → accept210 → `gh pr merge 66 --merge`。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_instance_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.44-20261205-194024-3291e115.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 66 --zpp39a-merge-smoke
gh pr merge 66 --merge --delete-branch
```