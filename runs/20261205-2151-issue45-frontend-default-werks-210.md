# 运行 · 2026-12-05 21:51 +0800

| 字段 | 值 |
|---|---|
| 选题 | #45 第十六片：前端默认工厂与 ZPP39A 事务读实例配置（PR #68） |
| 意义 | 消除前端与 SAP 消费侧对 1000/ZPP39A 的硬编码缺省，多实例部署时 UI 与离线契约与 `instance-boundary` 一致 |
| PR | https://github.com/louie28lee/REPBOM/pull/68 |
| 210.5173 | pass |
| 证据 | v1.12.46 sha=073c126861151b0d50f26cb9d11e651ba200e252 artifact_id=7984667c3367874187ebbba32f3acaf1; instance-boundary werks=1000 title=ZPP39A前后道规则; ZPP39A rules 1.0.1 ids_echoed; receipt 210-accept-210-5173-7984667c3367874187ebbba32f3acaf1.json |
| 新坑 | 无 |
| 备注 | #28 仍卡 SAP 只读路由证据；#45 续 repall6d3 工厂散点、MCP 表名探针 |

## 预测

| 项 | 内容 |
|---|---|
| 结果 | 打包须升版至 1.12.46；210 上 instance-boundary 含 `default_routing_rules_title`；ZPP39A 冒烟 ids_echoed |
| 最可能卡点 | `FEATURE_VERSION_NOT_BUMPED`（相对 main 有新提交未升 frontend/package.json） |
| 存量 | `package-internal-deploy.js`、`internal-deploy-210.js accept210`、`smoke_instance_boundary` + `smoke_zpp39a_routing_preview` |

## 偏差

预测卡点 `FEATURE_VERSION_NOT_BUMPED` 发生；同轮补升 `frontend/package.json` 与 `backend/VERSION` 至 1.12.46 后打包通过。

## 原始尾段

选题 #45 第十六片（业务结构优化，非交付工具）。#28 SAP 腿仍缺获准 S4D/300→210 只读预览路由，未造 SAP 案例。

```run-record
slug: issue45-frontend-default-werks-210
topic: #45 第十六片：前端默认工厂与 ZPP39A 事务读实例配置（PR #68）
meaning: 消除前端与 SAP 消费侧对 1000/ZPP39A 的硬编码缺省，多实例部署时 UI 与离线契约与 instance-boundary 一致
pr: https://github.com/louie28lee/REPBOM/pull/68
acceptance_210_5173: pass
evidence: v1.12.46 sha=073c126861151b0d50f26cb9d11e651ba200e252 artifact_id=7984667c3367874187ebbba32f3acaf1; instance-boundary werks=1000 title=ZPP39A前后道规则; ZPP39A rules 1.0.1 ids_echoed; receipt 210-accept-210-5173-7984667c3367874187ebbba32f3acaf1.json
pitfalls_added: 无
notes: #28 仍卡 SAP 只读路由证据；#45 续 repall6d3 工厂散点、MCP 表名探针
```