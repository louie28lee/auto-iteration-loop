# 运行 · 2026-12-05 12:12 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第七片：BOM 通道 CS03/ZPP20/ZFI006/ZPPT009 读实例对象表（PR [#57](https://github.com/louie28lee/REPBOM/pull/57)） |
| 意义 | 替代同步 C 侧来源文案、CS03 网关 source 标签、BOM 写回执 `write_service` 与前后道默认标题不再散落字面量，多实例可配置 |
| PR | https://github.com/louie28lee/REPBOM/pull/57（已 MERGED → `main`） |
| 210.5173 | **pass** |
| 证据 | v1.12.37 · `6ec2eda94420d2fd001ea026e968afdf4d14a110` · `artifact_id=e82bd79bb942665e1140eebbe20d929c`；`smoke_instance_boundary` 含 `bom_cs03_channel=CS03`、`bom_qty_write_service=ZFI006`、`routing_transaction=ZPP39A`；accept210 `210-accept-210-5173-e82bd79b….json` |
| 新坑 | 无 |
| 备注 | 未跑 253 / SAP 写；#45 仍剩公司名字面量、mcp-control-plane 旧探针、ZPP39A 事务名散点；#28 SAP 腿仍卡路由证据 |

## 预测 vs 实际

- **预测**：扩 `cnld_instance_objects.json` 四键 + 接 `rep_sync_monitor` / `sap_bom_rfc` / `sap_bom_qty_write` / 前后道标题；210 `smoke_instance_boundary` 为唯一业务判据；deploy1 → accept210 `--accept-pr 57` → merge main；本机 pytest 可能不可用，依赖已写单测与 210 冒烟。
- **实际**：与预测一致。**偏差**：盘点文档 PR 号初写为 #56，合并后 `main` 上更正为 #57（与本 PR 一致）。

## 循环步回放

1. **选题**：#45 OPEN；最近轮次为 #45/#53 业务片，非连续交付工具；接盘点待处理 BOM 通道一行。
2. **看现状**：PR #55 已合；`CASES.md` #28 SAP 腿仍卡外部路由（本轮不造 SAP 案例）。
3. **定判据**：`GET /api/build-info/instance-boundary` + `smoke_instance_boundary.py`（含新键）+ accept210 PR 57 + merge。
4. **做**：分支 `feat/issue45-bom-cs03-instance-objects-20261205`；v1.12.37。
5. **验证**：`repbom-1.12.37-20261205-121010-6ec2eda9.tgz` → deploy1 → smoke exit 0 → accept210 → `gh pr merge 57 --merge`。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_instance_boundary.py
node scripts/package-internal-deploy.js
node scripts/internal-deploy-210.js deploy1 --package deployment/packages/repbom-1.12.37-20261205-121010-6ec2eda9.tgz
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 57
gh pr merge 57 --merge --delete-branch
```