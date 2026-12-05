# 运行 · 2026-12-05 18:37 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第十三片：查询内核、路由与长度/预示 WLZSJ 缺省工厂读实例配置（PR [#65](https://github.com/louie28lee/REPBOM/pull/65)） |
| 意义 | 速达 AI 查询内核、WMS/协作/MD04 缺省 plant、SAP 长度校正与日产 WLZSJ 优先工厂不再写死 `1000`，与 `DEFAULT_WERKS` 一致 |
| PR | https://github.com/louie28lee/REPBOM/pull/65（已 MERGED → `main`） |
| 210.5173 | **pass** |
| 证据 | v1.12.43 · `3b9d8a6f804f7913f0a5d44e7a7eee837b915d82` · `artifact_id=004c24f84d38dd31aaa5a25bfdf995e6`；`smoke_instance_boundary` werks=1000 company=力达；ZPP39A rules 1.0.1 ids_echoed；回执 `210-accept-210-5173-004c24f84….json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡 `docs/receipts/20261202-zpp39a-sap-preview-id-contract.md` / `20261204-zpp39a-sap-210-route-evidence.md` 获准只读路由；#45 下一批：公司名字面量散点、mcp 旧探针 |

## 预测 vs 实际

- **预测**：改 `query_kernel` / 三路由 / `sap_length_correct` / `nissan_forecast_service` / `plm_standard_pack_qty` → `package-internal-deploy` → `deploy1` → `smoke_instance_boundary` + ZPP39A → `accept210 --accept-pr 65` → merge；最可能卡在远端 npm 安装或健康检查；存量 `internal-deploy-210.js`。
- **实际**：与预测一致。**偏差**：无。

## 循环步回放

1. **选题**：#45 OPEN（自动迭代业务片）；最近轮次均为 #45 切片，非交付工具连修；#28 复述外部路由卡点，本轮不造 SAP 案例。
2. **看现状**：上轮 #64 笔记列 `sap_length_correct`、`nissan_forecast_service` 等待处理；盘点 `CNLD_INSTANCE_BOUNDARY_AUDIT.md` 同步。
3. **定判据**：210 `smoke_instance_boundary` + ZPP39A + accept210 PR 65 + merge。
4. **做**：分支 `feat/issue45-length-query-kernel-routers-20261205` · v1.12.43 · `3b9d8a6f`。
5. **验证**：`repbom-1.12.43-20261205-183648-3b9d8a6f.tgz` → deploy1 → smoke exit 0 → accept210 → `gh pr merge 65 --merge`。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_instance_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.43-20261205-183648-3b9d8a6f.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 65 --zpp39a-merge-smoke
gh pr merge 65 --merge --delete-branch
```