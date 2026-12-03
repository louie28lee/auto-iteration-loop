# 注册「自动迭代循环」计划任务（默认 Disabled，待首轮 210.5173 通过后再启用）
# 用法（管理员 PowerShell 可选；当前用户任务通常无需）：
#   powershell -NoProfile -ExecutionPolicy Bypass -File E:\VSCODE\auto-iteration-loop\executor\schtasks-register.ps1
# 启用：
#   schtasks /Change /TN "AutoIteration-Loop-Once" /ENABLE

$ErrorActionPreference = "Stop"
$Root = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$PortableNode = Join-Path $Root ".tools\node-v22.23.5-win-x64\node.exe"
$Node = if (Test-Path $PortableNode) { $PortableNode } else { (Get-Command node -ErrorAction Stop).Source }
$Launcher = Join-Path $Root "executor\run-once.mjs"
$WorkDir = $Root
$TaskName = "AutoIteration-Loop-Once"

# 每天 03:30（北京时间机器本地时区应为 China Standard Time）
$Tr = "03:30"
$Action = New-ScheduledTaskAction -Execute $Node -Argument "`"$Launcher`"" -WorkingDirectory $WorkDir
$Trigger = New-ScheduledTaskTrigger -Daily -At $Tr
$Settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable
$Principal = New-ScheduledTaskPrincipal -UserId $env:USERNAME -LogonType Interactive -RunLevel Limited

Register-ScheduledTask -TaskName $TaskName -Action $Action -Trigger $Trigger -Settings $Settings -Principal $Principal -Force | Out-Null
Disable-ScheduledTask -TaskName $TaskName | Out-Null

Write-Host "Registered $TaskName (DISABLED). Enable only after first 210.5173 pass."
Write-Host "Manual once: schtasks /Run /TN $TaskName"
Write-Host "Enable:      schtasks /Change /TN $TaskName /ENABLE"
