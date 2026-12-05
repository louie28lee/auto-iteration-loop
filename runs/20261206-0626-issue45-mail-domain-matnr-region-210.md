# 运行 · 2026-12-06 06:26 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第二十四片：`company_mail_domain`、`repall6d3*` 邮域、MCP 101 探针 `plant` 字段、`probe-matnr-rules-v2` 读 `plant_regions`（PR [#76](https://github.com/louie28lee/REPBOM/pull/76)） |
| 意义 | 第二十三片后记下一批仍绑 `lidaelec.com` 字面量与物料规则探针按硬编码 1000 判序列段；换实例时邮域与浙江序列段规则应与 `cnld_instance_objects.json` 一致 |
| PR | https://github.com/louie28lee/REPBOM/pull/76（已 MERGED） |
| 210.5173 | **pass** |
| 证据 | v1.12.54 · `c7e6b51f018faf5069ed54bc6137a608ab4143ea` · `artifact_id=ba6fb98976a56bb187bcfc1206085a61`；`delivery_ready`；`smoke_instance_boundary` werks=1000 company=力达 mail_domain=lidaelec.com；ZPP39A rules 1.0.1 ids_echoed；回执 `deployment/receipts/210-accept-210-5173-ba6fb98976a56bb187bcfc1206085a61.json` |
| 新坑 | 无 |
| 备注 | #28 SAP 腿仍卡获准 S4D/300→210 只读预览路由（不造案例）；#45 下一批：`fetch_shortage_mail` 文档样例、`ZPP39A` 事务名仍待实例对象表、凭据类 SMTP 口令（#43） |

## 预测 vs 实际

- **预测**：`company_mail_domain` 入配置后 v1.12.54 打包 → `deploy1` → 双冒烟（含 mail_domain）→ `accept210 --accept-pr 76` → merge；最可能卡在 vite build 或 210 SSH；存量 `internal-deploy-210.js` + `smoke_instance_boundary`。
- **实际**：与预测一致。**偏差**：无。

## 循环步回放

1. **选题**：#45 连续业务轮；#28 复述外部路由证据卡点。
2. **看现状**：`runs/20261206-0525` 列出 repall6d3 注释/邮域与 101 探针待核对；101 脚本已用 `default_plant()`，本轮补 JSON `plant` 与邮域配置。
3. **定判据**：210 双冒烟 + accept210 PR 76 + merge。
4. **做**：分支 `feat/issue45-mail-domain-matnr-region-20261206` · v1.12.54 · 运行 SHA `c7e6b51f018faf5069ed54bc6137a608ab4143ea`（功能提交 `c7e6b51f`）。
5. **验证**：`repbom-1.12.54-20261206-062410-c7e6b51f.tgz` → deploy1 → smoke exit 0 → accept210 → merge。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_instance_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.54-20261206-062410-c7e6b51f.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 76 --zpp39a-merge-smoke
gh pr merge 76 --merge --delete-branch
```