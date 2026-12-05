# 运行 · 2026-12-06 03:15 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第二十一片：MCP `daily-slice` 默认工厂、`repall6d3_test` 同步工厂、力达超市与前端标题读 `company_name`（PR [#73](https://github.com/louie28lee/REPBOM/pull/73)） |
| 意义 | 第二十片后日切片与批量测试脚本仍写死 plant=1000，超市模块名仍绑「力达」字面量；换实例时 MCP 切片与厂区 POS 展示与 `cnld_instance_objects.json` 不一致 |
| PR | https://github.com/louie28lee/REPBOM/pull/73（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | v1.12.51 · `9eacc5a813c6358f4e6297ce3f05a617f744f6d3` · `artifact_id=c45e16e31bec786f00819666f943f40d`；`delivery_ready`；`smoke_instance_boundary` werks=1000 company=力达；ZPP39A rules 1.0.1 ids_echoed；回执 `deployment/receipts/210-accept-210-5173-c45e16e31bec786f00819666f943f40d.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由；#45 下一批：MCP `_probe_djl_*`、白名单运维脚本工厂字面量、`useSapPhysicalStock` 默认 wh_no |

## 预测 vs 实际

- **预测**：`instance_plant` 接入三切片 + `repall6d3_test`/超市/前端 → v1.12.51 打包 → `deploy1` → 双冒烟 → `accept210 --accept-pr 73` → merge；最可能卡在 vite build 或 210 SSH；存量 `internal-deploy-210.js`。
- **实际**：与预测一致。**偏差**：无。本机无 pytest 模块，未跑 `test_lida_supermarket_instance_boundary`（CI 应补）。

## 循环步回放

1. **选题**：#45 开放结构片（连续业务轮）；#28 复述外部路由证据卡点。
2. **看现状**：`runs/20261206-0209` 记下一片清单；审计表 `daily-slice`/`repall6d3_test`/超市仍待处理。
3. **定判据**：210 双冒烟 + accept210 PR 73 + merge。
4. **做**：分支 `feat/issue45-daily-slice-repall6d3-lida-20261206` · v1.12.51 · `9eacc5a8`。
5. **验证**：`repbom-1.12.51-20261206-031132-9eacc5a8.tgz` → deploy1 → smoke exit 0 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_instance_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.51-20261206-031132-9eacc5a8.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 73 --zpp39a-merge-smoke
gh pr merge 73 --merge --delete-branch
```