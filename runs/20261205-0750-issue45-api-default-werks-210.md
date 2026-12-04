# 运行 · 2026-12-05 07:50 +0800

| 字段 | 值 |
|---|---|
| 选题 | #45 第四片 核心 API 默认工厂读实例配置（PR #51） |
| 意义 | 物料搜索/规则/名单/工艺编制缺省工厂不再写死 1000，与 `DEFAULT_WERKS` 单源对齐，支撑多实例拷贝部署 |
| PR | https://github.com/louie28lee/REPBOM/pull/51 |
| 210.5173 | pass |
| 证据 | v1.12.33 `2fad786b2173602dbde3573f9b59f9cc0b58dc5f`; / HTTP 200; instance-boundary werks=1000 plant_codes; smoke_instance_boundary + C3a OK; accept210 `9023a3f…` |
| 预测偏差 | 打包前须升 patch 版（1.12.32→1.12.33），其余与预测一致 |
| 新坑 | 无 |
| 备注 | 已 squash merge main；#45 仍 OPEN（前端默认工厂、ZFI006 网关对象名等）；回退 deploy1 上一包 1.12.32 `fa100853` artifact `4ec10211…` |

## 施工摘要

- `resolve_factory` + `main.py` / `process_prepare` / `whitelist_service` / `sap_labor_maintain`
- `smoke_instance_boundary` 增加 `plant_codes` 非空校验
- 210 `deploy1` → accept210 `--accept-pr 51 --zpp39a-merge-smoke`