# 运行 · 2026-12-04 13:58 +0800

| 字段 | 值 |
|---|---|
| 选题 | #28 210 速达侧 ZPP39A 批量预览业务冒烟（PR #32） |
| 意义 | 同次核验 deployment-readiness 与真实预览 API（逐行 id/工序/规则版本），为 SAP 只读联调打底且不重复空部署 |
| PR | https://github.com/louie28lee/REPBOM/pull/32 |
| 210.5173 | pass |
| 证据 | v1.12.18 36919d35; deployment_ready=true rules 1.0.1; smoke_zpp39a_routing_preview.py exit 0 (0010/0020 id echo); 5173/200 |
| 新坑 | 无 |
| 备注 | 未升版；#28 SAP 腿仍缺核准 S4D/300→210 路由；回退=关 PR/删脚本；案例 runs/20261204-1405-issue28-210-routing-preview-smoke.md 已 push auto-iteration-loop |

## 原始尾段

```
执行自动迭代循环一轮：先读存量文档并查看 GitHub 上的开放需求与 PR。
推进 #28：在 origin/main 上添加 210 速达侧批量预览验收脚本并开 PR；210 已处于 v1.12.18，无需再部署。
## 本轮摘要

**选题**：[#28](https://github.com/louie28lee/REPBOM/issues/28)（`自动迭代`）— 在 #31 的 `deployment-readiness` 通过后，补 **210 速达侧真实批量预览** 业务验收，不重复部署、不碰 SAP 写。

**意义**：证明同一次会话里制品身份、PG/规则库就绪与 `POST /api/routing-fb-rules/preview` 的逐行 `id`、`final_vornr`、`rules_version` 一致；SAP S4D/300 腿仍等核准路由，不建临时通道。

**施工**：[PR #32](https://github.com/louie28lee/REPBOM/pull/32) 新增 `backend/scripts/smoke_zpp39a_routing_preview.py`（对齐 #18 现场：3102+端子→0010、端子护套→0020）。

**210.5173 验证**（现网仍为 `v1.12.18` / `36919d35`，本 PR 未升版）：
- `5173/` → 200
- 脚本 exit 0：`delivery_ready=true`，`rules_version=1.0.1`，行 id 回传，`0010`/`0020`
- 案例记录已写入 [auto-iteration-loop](https://github.com/louie28lee/auto-iteration-loop/blob/main/runs/20261204-1405-issue28-210-routing-preview-smoke.md)

**下一步**：在仓库证实获准的 S4D/300→210 只读预览路由后，再扩展 SAP 腿验收；可选合并 #32 并把脚本纳入 #26 的 210 合并候选判据。

**说明**：本机 `REPBOM` 的 `main` 曾相对 `origin/main` 分叉；本轮从 `origin/main` 拉分支，未合入本地未推送的其它提交。

```run-record
slug: issue28-210-routing-preview-smoke
topic: #28 210 速达侧 ZPP39A 批量预览业务冒烟（PR #32）
meaning: 同次核验 deployment-readiness 与真实预览 API（逐行 id/工序/规则版本），为 SAP 只读联调打底且不重复空部署
pr: https://github.com/louie28lee/REPBOM/pull/32
acceptance_210_5173: pass
evidence: v1.12.18 36919d35; deployment_ready=true rules 1.0.1; smoke_zpp39a_routing_preview.py exit 0 (0010/0020 id echo); 5173/200
pitfalls_added: 无
notes: 未升版；#28 SAP 腿仍缺核准 S4D/300→210 路由；回退=关 PR/删脚本；案例 runs/20261204-1405-issue28-210-routing-preview-smoke.md 已 push auto-iteration-loop
```
```
