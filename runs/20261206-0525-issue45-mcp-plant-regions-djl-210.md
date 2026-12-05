# 运行 · 2026-12-06 05:25 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第二十三片：`plant_regions`、MCP `probe-matnr-rules-1000-2000` 区域映射、DJL/matnr-v2 探针仓库相对 `backend` 路径（PR [#75](https://github.com/louie28lee/REPBOM/pull/75)） |
| 意义 | 第二十二片后记下一批 MCP 仍绑 Windows 路径与 1000/2000→浙广区域字面量；换实例或 Mac/Linux 跑只读探针时区域规则与 import 路径应与 `cnld_instance_objects.json` 一致 |
| PR | https://github.com/louie28lee/REPBOM/pull/75（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | v1.12.53 · `f2261fbdef60743708636ce2a77fa0c2d1ec8cbe` · `artifact_id=9bb40ad5a2ba5eaee938e412b2fa5142`；`delivery_ready`；`smoke_instance_boundary` werks=1000 company=力达；ZPP39A rules 1.0.1 ids_echoed；回执 `deployment/receipts/210-accept-210-5173-9bb40ad5a2ba5eaee938e412b2fa5142.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由（不造案例）；#45 下一批：101 工艺 mismatch 探针工厂字面量、`repall6d3` 邮件域样例 |

## 预测 vs 实际

- **预测**：`plant_regions` + 相对路径后 v1.12.53 打包 → `deploy1` → 双冒烟 → `accept210 --accept-pr 75` → merge；最可能卡在 vite build 或 210 SSH；存量 `internal-deploy-210.js` + `smoke_instance_boundary`。
- **实际**：与预测一致。**偏差**：无。本机无 pytest，仅用 `python3` 导入 `instance_plant` 做烟测。

## 循环步回放

1. **选题**：#45 连续业务轮；#28 复述外部路由证据卡点。
2. **看现状**：`runs/20261206-0420` 列出 `_probe_djl_*` 与 `PLANT_REGION` 待处理。
3. **定判据**：210 双冒烟 + accept210 PR 75 + merge。
4. **做**：分支 `feat/issue45-mcp-plant-regions-djl-paths-20261206` · v1.12.53 · `f2261fbd`（运行 SHA `f2261fbdef60743708636ce2a77fa0c2d1ec8cbe`）。
5. **验证**：`repbom-1.12.53-20261206-052037-f2261fbd.tgz` → deploy1 → smoke exit 0 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_instance_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.53-20261206-052037-f2261fbd.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 75 --zpp39a-merge-smoke
gh pr merge 75 --merge --delete-branch
```