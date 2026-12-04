#!/usr/bin/env bash
# Mac / Linux：从存量 cli.env 加载密钥后跑一轮（无 GUI）
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
load_env() {
  local f
  for f in \
    "${HOME}/.config/cursor/cli.env" \
    "${HOME}/.cursor/cli.env" \
    "${CURSOR_CLI_ENV:-}"
  do
    [[ -n "${f}" && -f "${f}" ]] || continue
    # shellcheck disable=SC2162
    while IFS= read -r line || [[ -n "$line" ]]; do
      [[ "$line" =~ ^[[:space:]]*# ]] && continue
      [[ -z "${line// }" ]] && continue
      if [[ "$line" =~ ^([A-Za-z_][A-Za-z0-9_]*)=(.*)$ ]]; then
        export "${BASH_REMATCH[1]}=${BASH_REMATCH[2]}"
      fi
    done <"$f"
    echo "[stock] loaded env from $f (CURSOR_API_KEY len=${#CURSOR_API_KEY})"
    break
  done
}
load_env
if [[ -z "${CURSOR_API_KEY:-}" ]]; then
  echo "[loop] 缺少存量 CURSOR_API_KEY（查 ~/.config/cursor/cli.env 或 ~/.cursor/cli.env）" >&2
  exit 2
fi
export PATH="/opt/homebrew/bin:/usr/local/bin:${HOME}/.local/bin:${PATH}"
export LOOP_REPO="${LOOP_REPO:-$ROOT}"
# Mac 默认工作区；可由外层覆盖
export REPBOM_REPO="${REPBOM_REPO:-${HOME}/work/REPBOM}"
cd "$ROOT"
NODE_BIN="$(command -v node)"
exec "$NODE_BIN" "$ROOT/executor/run-once.mjs" "$@"
