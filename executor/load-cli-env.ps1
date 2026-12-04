# 从 IT01 存量 %USERPROFILE%\.cursor\cli.env 加载环境变量（不新建密钥）
$cliEnv = Join-Path $env:USERPROFILE ".cursor\cli.env"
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
