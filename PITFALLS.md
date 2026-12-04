# 已修正的坑 · 索引（本循环仓副本）

> 格式：坑 · 修正后的做法 · 来源 · 日期。只收「已修正」。Vault 权威索引若另有 `00-中枢/已修正的坑-索引.md`，以两边较新且有来源链接者为准；本仓供执行器离线可读。

| 坑 | 修正后的做法 | 来源 | 日期 |
|---|---|---|---|
| 同一时间只推进一个案例（与并行 PR 规则冲突，交主理人选题） | 技术冲突不交主理人；独立分支叠加依赖、PR 声明依赖顺序 | [主轴 v1.1](https://github.com/louie28lee/REPBOM/issues/19#issuecomment-7372014180) · #19 | 2026-12-03 |
| 把界面「只读」文案当权限根因 | 先核后端 can_edit，再核存储/依赖状态，最后看文案 | [PR #18](https://github.com/louie28lee/REPBOM/pull/18) · #19 | 2026-12-02 |
| 为空会话凑「加载清单」验收 | 只认真实工作产生的证据；禁止数量型验收 | 主轴 v0.8 · #20 | 2026-12-03 |
| 把开放 Draft PR 当已合并/已部署 | 以 GitHub 状态 + 210 build-info 回读为准 | 坑索引收集卡候选 | 2026-12-03 |
| 生产迁移执行超出批准集合 | 批准精确到文件+SHA256；只读预检先于授权；执行仅批准集合 | [#26](https://github.com/louie28lee/REPBOM/issues/26) · #18 | 2026-12-03 |
| ChatGPT dot 无人值守写 GitHub | 循环由 Grok Build Automations + IT01 SDK 执行器承载；dot 不充当写仓飞轮 | [#19 启动验证](https://github.com/louie28lee/REPBOM/issues/19#issuecomment-7385005418) | 2026-12-04 |
| 飞轮借用 Agent 名（dot） | 名称按功能：自动迭代循环；宿主 Grok Build | 主轴 v1.3 | 2026-12-04 |
| 210 deploy1 备份撞上 root 拥有的 `.sap_password_key` | 部署前 `chown suda` 该密钥，或备份跳过不可读密钥文件；勿把权限失败当成包坏 | 首轮 runs/20261204-0125 | 2026-12-04 |
| worktree 打包缺 `backend/.env` / frontend node_modules | 从主工作区复制 `.env`（不入库）；worktree 内 `frontend npm install` 后再 package | 首轮打包失败两次 | 2026-12-04 |
| 系统 PATH Node 18 跑不动 `@cursor/sdk` | 本仓便携 Node 22（`.tools/`，gitignore）+ `run-with-node22.mjs` | IT01 环境 | 2026-12-04 |
| Mac 执行器跑 `package-internal-deploy` 只调 PowerShell | 用 `date`/`stat` 跨平台分支（`26a42747`）；打包前从 210 槽只读 scp `backend/.env`（不入库） | [runs/20261204-1618](runs/20261204-1618-issue26-accept210-zpp39a-210.md) | 2026-12-04 |
| accept210 无 PR 时默认回执 `pr: 11` | 须 `--accept-pr` 或 `REPBOM_ACCEPT_PR`；无数字 PR 则 `ACCEPT210_PR_REQUIRED` | [runs/20261204-1725](runs/20261204-1725-issue26-accept210-pr-binding-210.md) · #18 | 2026-12-04 |
| 把 `run_pg_migrations --list`/`--dry-run` 当授权预检 | 授权预检只用 `--precheck`；list/dry-run 缺台账时不建 `schema_migrations` | [runs/20261204-2032](runs/20261204-2032-issue26-readonly-list-dryrun-210.md) · #26 | 2026-12-04 |
| suda210 deploy1 非交互 SSH 找不到 `npm` | `startFrontendRemote` 前 `export PATH=/home/suda/bin:…`；应急用 `ssh bash -lc` 拉起 preview | [runs/20261205-0200](runs/20261205-0200-issue23-accept210-write-gates-210.md) · PR #46 | 2026-12-05 |
