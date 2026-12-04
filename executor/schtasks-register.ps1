# 注册/更新「自动迭代循环」计划任务：每小时；用存量 cli.env 密钥
# 用法：
#   powershell -NoProfile -ExecutionPolicy Bypass -File E:\VSCODE\auto-iteration-loop\executor\schtasks-register.ps1
# 启用：
#   schtasks /Change /TN "AutoIteration-Loop-Once" /ENABLE

$ErrorActionPreference = "Stop"
$Root = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$Wrapper = Join-Path $Root "executor\run-once-with-stock.ps1"
$TaskName = "AutoIteration-Loop-Once"
$Ps = "$env:SystemRoot\System32\WindowsPowerShell\v1.0\powershell.exe"
$TrArgs = "-NoProfile -ExecutionPolicy Bypass -File `"$Wrapper`""

# 每小时整点
schtasks /Create /TN $TaskName /TR "`"$Ps`" $TrArgs" /SC HOURLY /MO 1 /F /RL LIMITED | Out-Null
Write-Host "Registered $TaskName HOURLY (caller decides ENABLE)."
Write-Host "Manual once: schtasks /Run /TN $TaskName"
Write-Host "Enable:      schtasks /Change /TN $TaskName /ENABLE"
