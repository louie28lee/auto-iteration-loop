# 运行 · 2026-12-06 02:09 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第二十片：MCP 探针 SAP 表名、`repall6d3_manager` 默认工厂、前端 `ruleAdapter`/全局白名单/物料向导回落读 `instance-boundary`（PR [#72](https://github.com/louie28lee/REPBOM/pull/72)） |
| 意义 | 第十九片后探针与批量工具仍写死 MARA/MARC/WERKS=1000，规则展示层工厂解析仍绑 CNLD 两厂字面量；换实例时脚本与 UI 与 `cnld_instance_objects.json` 不一致 |
| PR | https://github.com/louie28lee/REPBOM/pull/72（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | v1.12.50 · `c89f4f9256bccbc03fa46f0185e6eff640a75f0e` · `artifact_id=af3c3e07778952c8afd8ddcae3f5e99f`；`delivery_ready`；`smoke_instance_boundary` werks=1000 plants 完整；ZPP39A rules 1.0.1 ids_echoed；回执 `deployment/receipts/210-accept-210-5173-af3c3e07778952c8afd8ddcae3f5e99f.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由（`docs/receipts/20261202-zpp39a-sap-preview-id-contract.md`）；#45 下一批：`daily-slice/sap_slice` MCP 表名字面量、力达超市产品文案、`repall6d3_test` 工厂 |

## 预测 vs 实际

- **预测**：`instance_sap_objects` + 三处探针/`repall6d3_manager`/前端 4 点 → v1.12.50 打包 → `deploy1` → `smoke_instance_boundary` + ZPP39A → `accept210 --accept-pr 72` → merge；最可能卡在 vite build 或 210 SSH；存量 `internal-deploy-210.js` + 双冒烟。
- **实际**：与预测一致。**偏差**：无。本机无 pytest 模块，未跑 `test_mcp_instance_plant`（CI/他节点应补）。

## 循环步回放

1. **选题**：#45 开放结构片（连续业务轮）；#28 复述外部路由证据卡点。
2. **看现状**：`RUNS.md` 第十九片；审计表 MCP/repall6d3/前端散点仍待处理。
3. **定判据**：210 双冒烟 + accept210 PR 72 + merge。
4. **做**：分支 `feat/issue45-mcp-repall6d-frontend-scatter-20261206` · v1.12.50 · `c89f4f92`。
5. **验证**：`repbom-1.12.50-20261206-020826-c89f4f92.tgz` → deploy1 → smoke exit 0 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_instance_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.50-20261206-020826-c89f4f92.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 72 --zpp39a-merge-smoke
gh pr merge 72 --merge --delete-branch
```