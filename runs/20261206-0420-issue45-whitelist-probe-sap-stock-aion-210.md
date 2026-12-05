# 运行 · 2026-12-06 04:20 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第二十二片：白名单 rejoin 脚本、工艺探针、`useSapPhysicalStock`、楚能红岩优选工厂、埃安预示占位读实例配置（PR [#74](https://github.com/louie28lee/REPBOM/pull/74)） |
| 意义 | 第二十一片后运维/探针与物料向导 SAP 仓号仍写死 1000/2000，埃安预示示例仍绑「力达」；换实例时双厂隔离测试与 WMS 实体仓回落与 `cnld_instance_objects.json` 不一致 |
| PR | https://github.com/louie28lee/REPBOM/pull/74（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | v1.12.52 · `56abd1386876f203519ffca1be7a9158a5df165d` · `artifact_id=80fdeb1d4c986def0bd253495ac4f20c`；`delivery_ready`；`smoke_instance_boundary` werks=1000 company=力达；ZPP39A rules 1.0.1 ids_echoed；回执 `deployment/receipts/210-accept-210-5173-80fdeb1d4c986def0bd253495ac4f20c.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由；#45 下一批：MCP `_probe_djl_*`（Windows 路径硬编码）、`repall6d3` 注释样例、`probe-matnr-rules` 区域映射 |

## 预测 vs 实际

- **预测**：改散点后 v1.12.52 打包 → `deploy1` → 双冒烟 → `accept210 --accept-pr 74` → merge；最可能卡在 vite build 或 210 SSH；存量 `internal-deploy-210.js`。
- **实际**：与预测一致。**偏差**：无。本机无 pytest/sqlalchemy，未跑 `test_whitelist_rejoin_instance_boundary`（CI 应补）。

## 循环步回放

1. **选题**：#45 连续业务轮（非交付工具闸）；#28 复述外部路由证据卡点。
2. **看现状**：`runs/20261206-0315` 列出一片清单；审计表白名单脚本/探针/SAP 仓号仍待处理。
3. **定判据**：210 双冒烟 + accept210 PR 74 + merge。
4. **做**：分支 `feat/issue45-whitelist-probe-sap-stock-aion-20261206` · v1.12.52 · `56abd138`。
5. **验证**：`repbom-1.12.52-20261206-041749-56abd138.tgz` → deploy1 → smoke exit 0 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_instance_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.52-20261206-041749-56abd138.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 74 --zpp39a-merge-smoke
gh pr merge 74 --merge --delete-branch
```