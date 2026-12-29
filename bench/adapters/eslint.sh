#!/usr/bin/env bash
# eslint adapter: eslint-plugin-security, eslint-plugin-node-security and no-unsanitized, forced.
#
# Contract: see keur.sh. Env: BENCH_CACHE (default bench/.cache, gitignored).
# Tool: ESLint flat config bench/eslint/eslint.config.mjs with typescript-eslint as parser, so TS
# files are read too. The pinned versions in bench/eslint/package.json are installed once into
# the cache with --ignore-scripts (no install scripts run, nothing lands in the repo root).
# --no-config-lookup ignores the scanned project's own config. jq turns the report into rows.
set -euo pipefail
dir=${1:?usage: eslint.sh DIR}
command -v npm >/dev/null || exit 3
here=$(cd "$(dirname "$0")/.." && pwd -P)
cache=${BENCH_CACHE:-$here/.cache}/eslint

if [ ! -x "$cache/node_modules/.bin/eslint" ]; then
  mkdir -p "$cache"
  cp "$here/eslint/package.json" "$cache/package.json"
  (cd "$cache" && npm install --ignore-scripts --no-audit --no-fund --loglevel=error >&2)
fi
cp "$here/eslint/eslint.config.mjs" "$cache/eslint.config.mjs"

abs=$(cd "$dir" && pwd -P)
report=$(mktemp)
trap 'rm -f "$report"' EXIT
(cd "$abs" && "$cache/node_modules/.bin/eslint" --no-config-lookup --config "$cache/eslint.config.mjs" \
   --format json --no-warn-ignored . > "$report" 2>/dev/null) || true
[ -s "$report" ] || { echo "eslint.sh: no report" >&2; exit 1; }
jq -r --arg d "$abs/" '.[] | .filePath as $f | .messages[] | select(.ruleId != null)
       | [($f | ltrimstr($d)), (.line | tostring), .ruleId] | @tsv' "$report"
