# CNLD 实例坑（环境与主机）

通用说法在仓根 `PITFALLS.md`。这里保留当时的主机、文件和命令，供在本实例上复现。

| 坑 | 当时怎么处理 | 来源 | 日期 |
|---|---|---|---|
| 210 `deploy1` 备份撞上 root 拥有的 `.sap_password_key`，`cp` 失败 | 部署前把该密钥 `chown` 给运行用户 `suda`，或备份跳过不可读密钥；不要把这次失败当成包坏 | `runs/20261204-0125-issue26-pkg-identity-210.md` · PR #27 | 2026-12-04 |
| worktree 打包缺 `backend/.env` 与 frontend `node_modules` | `.env` 从主工作区或验收槽只读复制，不入库；worktree 里先 `npm install` 再打包 | 首轮打包失败两次；Mac 上从 210 槽 `scp`：`runs/20261204-1618-issue26-accept210-zpp39a-210.md` · PR #33 | 2026-12-04 |
| IT01 系统 PATH 的 Node 18 跑不动 `@cursor/sdk` | 本仓便携 Node 22（`.tools/`，gitignore）+ `run-with-node22.mjs` | IT01 环境 · `runs/20261204-1155-activate-stock-enable-loop.md` | 2026-12-04 |
| Mac 执行器跑 `package-internal-deploy` 只调到 PowerShell | 用 `date` / `stat` 做跨平台分支（REPBOM `26a42747`） | `runs/20261204-1618-issue26-accept210-zpp39a-210.md` · PR #33 | 2026-12-04 |
| Mac 用 GitHub HTTPS 深克隆 early EOF | 改由 IT01 `git bundle` + scp 把 REPBOM 落到 Mac | `runs/20261204-1410-node-before-design-mac-executor.md` | 2026-12-04 |
| 升版时另一工作区 `routing_allocation.py` 为脏，Gateway 同号 tag 跑不下去 | 临时 stash，跑完 `pop` 还原 | `runs/20261204-1154-issue28-pr30-210.md` · PR #30 | 2026-12-04 |
| `accept210` 不带 PR 时回执默认 `pr: 11` | 须 `--accept-pr` 或 `REPBOM_ACCEPT_PR`；否则 `ACCEPT210_PR_REQUIRED` | `runs/20261204-1725-issue26-accept210-pr-binding-210.md` · PR #34 | 2026-12-04 |
| suda210 `deploy1` 非交互 SSH 找不到 `npm` | `startFrontendRemote` 前把 `/home/suda/bin` 放进 `PATH`；应急用 `ssh bash -lc` 拉起 preview | `runs/20261205-0200-issue23-accept210-write-gates-210.md` · PR #46 | 2026-12-05 |
| `deploy.lock` 无进程持有仍挡 deploy | 确认无并发 deploy 后删除陈旧锁再跑 `deploy1` | `runs/20261207-1115-issue44-android-debug-connect-env-210.md` · `runs/20261206-2021-issue45-aion-plant-stock-defaults-210.md` · `runs/20261210-1056-issue28-consume-dry-run-writable-coherence-210.md`（PR #160） | 2026-12-07 |
| 210 prod 槽被清空导致 legacy 备份 `cp` 撞上 `.sap_password_key` | 从 `backups/prod-*` rsync 恢复 prod 后再 `deploy1`（权限问题见上表首行） | `runs/20261206-2021-issue45-aion-plant-stock-defaults-210.md` | 2026-12-07 |
| 210 后端树无 `frontend/public` 时特征码模板路径 | 静态模板改落 `backend/config/` 等同源路径（片内决策，换实例需再核） | `runs/20261206-1602-issue45-aion-forecast-extra-column-210.md` | 2026-12-06 |
| 去 shell 默认后槽上未配置连接 env，片级冒烟 FAIL | deploy 前在 `prod.env`（或实例 `suda210-address-env.defaults`）写入该片 env；再 deploy，勿把缺配置记成代码回归 | `runs/20261208-0623-issue44-sudacore-bridge-connect-env-210.md` · PR #119 | 2026-12-08 |
| `deploy1` 未 export `SUDA_ACCEPT_HOST` 报 `DEPLOY_NODE_HOST_REQUIRED` | Mac 执行器在 `deploy1` / `accept210` 前 export `SUDA_ACCEPT_HOST=172.17.15.210` 与 `SUDA_PROD_HOST=172.17.15.253`（#44 去活代码默认后） | `runs/20261207-1325-issue44-deploy-node-connect-env-210.md` · `runs/20261208-1245` · `runs/20261208-1345` · PR #104 | 2026-12-08 |
| 传入自定义预打包 tgz 给 `deploy1` 仍本地重打包，`artifact_id` 与预包不同 | `accept210` 只用 **deploy 日志**里的 tgz 与槽上 `artifact-manifest.json` 的 `artifact_id`；勿用预包路径签收 | `runs/20261208-1553-issue28-binding-header-coherence-210.md` · PR #126 | 2026-12-08 |
| Mac-mini 无 `11.10.*`（DKWAN）时 `172.17.15.210` 不可达；仅连 Ruijie SSLVPN 仍无 `172.17` 路由；`~/ShudaCore/vpn/auth.txt` 缺失时 OpenVPN 无法按需拉起 | 验收前确认 DKWAN 系统服务非 `(Invalid)` 或 OpenVPN 凭据落盘（chmod 600）；勿把断网记成包坏；勿用错误 VPN 后遗留的 `172.17.0.21` 补充 DNS；路由恢复后同 SHA 可一次 deploy 通过（见 `0833`） | `runs/20261216-0306` · `runs/20261216-0524` · `runs/20261216-0628` · `runs/20261216-0833-issue28-consume-dry-run-gate-failure-blocked-210.md` | 2026-12-16 |
| iCloud 占位使 `~/ShudaCore/vpn/shuda.ovpn` 为 0B，`cp`/`cat` 报 `fcopyfile` deadlock | 对桌面源 `pzwj.ovpn` 先 `brctl download`，再 `cat` 写入 `shuda.ovpn`；OpenVPN 仍须本机 `auth.txt`（不进 Git） | `runs/20261216-0413-issue28-consume-dry-run-gate-failure-blocked-210.md` | 2026-12-16 |
