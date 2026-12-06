# 运行 · 2026-12-06 22:28 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第三十八片：`nodes.json` 中央日志目录相对仓库根；`mcp-probe-defaults` 暴露 `central_log_dir`（PR [#90](https://github.com/louie28lee/REPBOM/pull/90)） |
| 意义 | 第三十七片后盘点仍剩 `nodes.json` 的 `E:\VSCODE\REPBOM\…\logs`；控制面日志路径须在 210 只读与仓库布局同源，避免 Mac/IT01 分叉 |
| PR | https://github.com/louie28lee/REPBOM/pull/90（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | v1.12.69 · `source_sha=02f142f8a9be699eeaf40507507a0c6ca6384eb9` · `artifact_id=a3bfe517fcb1458fc3e96e57b8e55826` · `delivery_ready=true`；`smoke_mcp_probe_path_boundary` + 埃安 + ZPP39A exit 0；回执 `deployment/receipts/210-accept-210-5173-a3bfe517fcb1458fc3e96e57b8e55826.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由（`instances/cnld/CASES.md`）；`nodes.json` 内 mcp_host IP / outbox 归档仍属历史样例，未改 |

## 预测 vs 实际

- **预测**：v1.12.69 打包 → `deploy1` → MCP 路径冒烟（含 `central_log_dir` 后缀）+ 埃安 + ZPP39A → `accept210 --accept-pr 90` → merge；最可能卡 prod 槽备份权限或前端构建；存量 `internal-deploy-210.js`。
- **实际**：一次通过。**偏差**：无。210 容器内 `repo_root` 为 `/`（部署布局），冒烟按路径后缀判据仍通过。

## 循环步回放

1. **选题**：#45 连续业务轮；第三十七片已合，接盘点「nodes.json central_log_dir」；#28 复述外部路由卡点。
2. **看现状**：`nodes.json` 仍硬编码 `E:\VSCODE\REPBOM`；`mcp-probe-defaults` 未暴露中央日志路径。
3. **定判据**：210 `mcp-probe-defaults` 无 legacy 路径 + `central_log_dir`/`nodes_registry_path` 后缀正确 + 埃安/ZPP39A 回归 + accept210 PR 90 + merge。
4. **做**：分支 `feat/issue45-mcp-nodes-central-log-20261206` · commit `02f142f8`。
5. **验证**：`repbom-1.12.69-20261206-222551-02f142f8.tgz` → deploy1 → 三轮冒烟 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.69-20261206-222551-02f142f8.tgz
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_mcp_probe_path_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_aion_forecast_extra_column_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 90 --zpp39a-merge-smoke
gh pr merge 90 --merge
```