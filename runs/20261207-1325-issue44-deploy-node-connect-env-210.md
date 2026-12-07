# 20261207-1325 · issue #44 第十二片 · 部署节点 host env

## 选题与意义

- **选题**：#44 审计表第十一片之后，清理 `deploy-target-gate` / `internal-deploy-210` 对 `172.17.15.210`/`253` 的隐式默认。
- **意义**：换实例部署时 SSH 目标必须显式配置，避免验收脚本误连生产节点；与 #45 工厂配置同属实例边界。

## 预测

| 项 | 内容 |
|---|---|
| 结果 | PR #104 合并；210.5173 `smoke_deploy_node_connect_boundary` + ZPP39A 冒烟 + accept210 |
| 最可能卡 | 验收槽 `backend/.env` 未含 `SUDA_ACCEPT_HOST`，新 API `configured=false` |
| 存量 | `package-internal-deploy.js`、`internal-deploy-210.js`、Mac→`suda210` SSH |

## 实施

- PR：https://github.com/louie28lee/REPBOM/pull/104
- 分支：`feat/issue44-deploy-node-connect-env-20261207` → `35def60f`
- 包：`repbom-1.12.81-20261207-132105-35def60f.tgz` · `artifact_id=2a744d81c000077bed3e336ab380bef1`

## 验证

- `node scripts/test-deploy-target-gate.js`：ALL_PASS
- 210 deploy1 + 槽 `backend/.env` 补 `SUDA_ACCEPT_HOST`/`SUDA_PROD_HOST` 后 `docker restart repbom-slot-prod-backend`
- `smoke_deploy_node_connect_boundary.py`：OK `172.17.15.210` / `172.17.15.253`
- `smoke_zpp39a_routing_preview.py`：exit 0 · rules 1.0.1
- accept210 PR **104** · 回执 `deployment/receipts/210-accept-210-5173-2a744d81c000077bed3e336ab380bef1.json`
- PR #104 已 merge

## 偏差

- **发生**：部署后 API `configured=false`，仅改 `shared/config/prod.env` 不足。
- **绕过**：在 `releases/prod/backend/.env` 写入节点主机变量并重启 `repbom-slot-prod-backend`。

## 下一步

- #44 余下 `install-node-canonical-hosts.sh` 示例 IP 与其余散点；#28 SAP 腿仍卡路由证据。