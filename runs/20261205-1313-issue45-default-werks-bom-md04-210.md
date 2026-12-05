# 运行 · 2026-12-05 13:13 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第八片：BOM 写回 / MD04 默认工厂读实例配置（PR [#59](https://github.com/louie28lee/REPBOM/pull/59)） |
| 意义 | 网关 BOM 用量写与 MD04 真数缺省工厂不再写死 `1000`，与 `DEFAULT_WERKS` 一致，便于多实例部署 |
| PR | https://github.com/louie28lee/REPBOM/pull/59（已 MERGED → `main`） |
| 210.5173 | **pass** |
| 证据 | v1.12.38 · `e0dfd8939282b2f35273b5f74f1643a2fe4298d8` · `artifact_id=e7502b02e8c3390dbfbf3309d27733c6`；`smoke_instance_boundary` 含 `routing_transaction_alias=ZPP039A`；accept210 ZPP39A 合并冒烟 rules 1.0.1；回执 `210-accept-210-5173-e7502b02….json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡 S4D/300→210 只读预览路由证据，本轮未造 SAP 案例；#45 仍剩公司名字面量、mcp 旧探针 |

## 预测 vs 实际

- **预测**：改 `sap_bom_qty_write` / `suda_md04_avail` + 冒烟扩 `routing_transaction_alias`；210 `deploy1` → `smoke_instance_boundary` → accept210 `--accept-pr 59` → merge；本机无 pytest，依赖 210 冒烟。
- **实际**：与预测一致。**偏差**：无。

## 循环步回放

1. **选题**：#45 OPEN（自动迭代）；最近轮次均为 #45 业务片，非交付工具连修；不接 #28 SAP 腿（外部路由证据未解除）。
2. **看现状**：PR #57 已合；盘点待处理含工厂散点与 BOM 写默认 plant。
3. **定判据**：`GET /api/build-info/instance-boundary` + `smoke_instance_boundary.py` + accept210 PR 59 + merge。
4. **做**：分支 `feat/issue45-default-werks-bom-md04-20261205`；v1.12.38。
5. **验证**：`repbom-1.12.38-20261205-131311-e0dfd893.tgz` → deploy1 → smoke exit 0 → accept210（含 ZPP39A）→ `gh pr merge 59 --merge`。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_instance_boundary.py
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.38-20261205-131311-e0dfd893.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 59 --zpp39a-merge-smoke
gh pr merge 59 --merge --delete-branch
```