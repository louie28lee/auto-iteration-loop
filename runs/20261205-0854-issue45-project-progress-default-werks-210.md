# 运行 · 2026-12-05 08:54 +0800

| 字段 | 值 |
|---|---|
| 选题 | [#45](https://github.com/louie28lee/REPBOM/issues/45) 第五片：项目进度 / 速达 AI / MD04 默认工厂与公司文案（PR [#52](https://github.com/louie28lee/REPBOM/pull/52)） |
| 意义 | 项目进度与 AI 入口是真实业务链；缺省工厂仍写死 `1000` 会阻断多实例配置一致性，与已上线的 `instance-boundary` API 脱节 |
| PR | https://github.com/louie28lee/REPBOM/pull/52（已 MERGED → `main`） |
| 210.5173 | **pass** |
| 证据 | v1.12.34 · `f3f60e5e1ea7b745062bdff5949af825e354102b` · `artifact_id=0c4c6ff7e2373c538ad74e02c1728e41`；`smoke_instance_boundary` + C3a ZPP39A exit 0；accept210 `210-accept-210-5173-0c4c6ff7….json`；前端 `/` HTTP 200 |
| 新坑 | 无 |
| 备注 | 未跑 253 / SAP 写；#45 仍剩 `sap_length_correct` / WMS32 / ZFI006 网关路径等；下步续 #45 或 #43 |

## 预测 vs 实际

- **预测**：改 `project_progress_service` + 速达 AI Tools/Skill + MD04 缺省；bump 1.12.34；210 deploy1 后实例边界与 ZPP39A 回归；accept210 绑定 PR 52 后 squash merge。
- **实际**：与预测一致。**偏差**：无。本机无 pytest，单测靠 CI。

## 循环步回放

1. **选题**：#45 OPEN，接第四片 PR #51 已合后的下一可验切片（进度/AI 默认工厂）。
2. **看现状**：`RUNS.md` 末条 #51；对照 PITFALLS Mac 打包 / accept210 PR 绑定。
3. **定判据**：`smoke_instance_boundary` + C3a + accept210 `--accept-pr 52` + merge main。
4. **做**：分支 `feat/issue45-project-progress-default-werks-20261205`；单测 `test_project_progress_instance_boundary.py`。
5. **验证**：`repbom-1.12.34-20261205-085232-f3f60e5e.tgz` → deploy1 → 双冒烟 → accept210 → `gh pr merge 52 --squash`。
6. **案例记录**：本文件 + `RUNS.md`。

## 命令摘要

```text
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_instance_boundary.py
REPBOM_BASE_URL=http://172.17.15.210:5173 python3 backend/scripts/smoke_zpp39a_routing_preview.py
node scripts/package-internal-deploy.js --output deployment/packages/repbom-1.12.34-20261205-085232-f3f60e5e.tgz
node scripts/internal-deploy-210.js deploy1 --package …
node scripts/internal-deploy-210.js accept210 --entry 210.5173 --package … --accept-pr 52 --zpp39a-merge-smoke
gh pr merge 52 --squash
```