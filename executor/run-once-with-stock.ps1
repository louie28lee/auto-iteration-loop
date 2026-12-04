# 启用存量密钥跑一轮（供计划任务与手动触发）
$ErrorActionPreference = "Stop"
$Root = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
. (Join-Path $PSScriptRoot "load-cli-env.ps1")
$Node = Join-Path $Root ".tools\node-v22.23.5-win-x64\node.exe"
if (-not (Test-Path $Node)) { $Node = (Get-Command node).Source }
Set-Location $Root
& $Node (Join-Path $Root "executor\run-once.mjs") @args
exit $LASTEXITCODE
