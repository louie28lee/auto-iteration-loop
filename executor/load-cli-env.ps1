# 从存量 cli.env 加载环境变量（不新建密钥）
# 注意：IT01 禁止跑自动 Loop；本包装器仅供手动/迁移诊断。生产执行器在 Mac mini。
$cliEnv = Join-Path $env:USERPROFILE ".cursor\cli.env"
if (-not (Test-Path $cliEnv)) {
  $alt = "C:\ShudaCore\secrets\cli.env"
  if (Test-Path $alt) { $cliEnv = $alt }
}
if (-not (Test-Path $cliEnv)) {
  Write-Error "缺少存量 cli.env: $cliEnv"
  exit 2
}
Get-Content $cliEnv | ForEach-Object {
  if ($_ -match '^\s*#' -or $_ -match '^\s*$') { return }
  if ($_ -match '^([^=]+)=(.*)$') {
    $name = $Matches[1].Trim()
    $val = $Matches[2].Trim().Trim('"').Trim("'")
    Set-Item -Path "Env:$name" -Value $val
  }
}
if (-not $env:CURSOR_API_KEY) {
  Write-Error "cli.env 未提供 CURSOR_API_KEY"
  exit 2
}
Write-Host "[stock] loaded CURSOR_API_KEY from cli.env (len=$($env:CURSOR_API_KEY.Length))"
