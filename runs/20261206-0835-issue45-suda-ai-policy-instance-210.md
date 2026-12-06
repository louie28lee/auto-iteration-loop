# 运行 · 2026-12-06 08:35 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第二十六片：`suda_ai_policy_v2` 读 `instance_code`、`fetch_shortage_mail` 邮域示例、政策门冒烟（PR [#78](https://github.com/louie28lee/REPBOM/pull/78)） |
| 意义 | 盘点仍列实例代号 CNLD 散点于速达 AI 身份话术；验收须在真实 `/api/suda-ai/chat` 入口证明政策门回复含配置快照中的 `instance_code`，而非写死字面量 |
| PR | https://github.com/louie28lee/REPBOM/pull/78（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | v1.12.56 · `01b2e455fd317b08b8ebf693eef0303d3379673a` · `artifact_id=bcfd4d9d8b43677c7cda3068dac98f36`；`delivery_ready`；`smoke_suda_ai_policy_identity` gate=identity·CNLD；ZPP39A rules 1.0.1 ids_echoed；回执 `deployment/receipts/210-accept-210-5173-bcfd4d9d8b43677c7cda3068dac98f36.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由（`docs/receipts` 可核对路由证据未补齐）；#45 下一批：历史 SQL 注释 1000/2000、`scripts/mcp-control-plane/` 余下字面量、#43 凭据 |

## 预测 vs 实际

- **预测**：v1.12.56 打包（须同步 frontend 版本）→ `deploy1` → 三冒烟（boundary + 新政策门 + ZPP39A）→ `accept210 --accept-pr 78` → merge；最可能卡在 vite 升版遗漏或 chat 未走 policy_v2_gate；存量 `internal-deploy-210.js` + apitest 登录。
- **实际**：首轮打包仍为 v1.12.55（frontend/package.json 未同步），补 `bump-version` 后重打包含 `01b2e455`。**偏差**：绕过 frontend 版本与 backend VERSION 不同步导致制品号偏低一轮。

## 循环步回放

1. **选题**：#45 连续业务轮；#28 复述外部路由卡点，不造 SAP 案例。
2. **看现状**：`CNLD_INSTANCE_BOUNDARY_AUDIT.md` 列 `suda_ai_policy_v2` 写死 CNLD；上一片 PR #77 已合 main。
3. **定判据**：210 三冒烟 + accept210 PR 78 + merge；运行身份 SHA `01b2e455`（包 manifest）。
4. **做**：分支 `feat/issue45-suda-ai-shortage-mail-instance-20261206`。
5. **验证**：`repbom-1.12.56-20261206-083221-01b2e455.tgz` → deploy1 → 三脚本 exit 0 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_instance_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_suda_ai_policy_identity.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.56-20261206-083221-01b2e455.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 78 --zpp39a-merge-smoke
gh pr merge 78 --merge
```