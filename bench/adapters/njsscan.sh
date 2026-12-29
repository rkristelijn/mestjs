#!/usr/bin/env bash
# njsscan adapter: Node.js focused SAST (semgrep engine plus libsast patterns).
#
# Contract: see keur.sh.
# Tool: njsscan --json, or `uvx njsscan` when only uv is installed. njsscan reads .js files only
# (no TypeScript), which is part of what the benchmark shows. Its report groups findings per rule
# under .nodejs and .templates, each with files[].file_path and match_lines; jq flattens that.
set -euo pipefail
dir=${1:?usage: njsscan.sh DIR}
if command -v njsscan >/dev/null; then run=(njsscan)
elif command -v uvx >/dev/null; then run=(uvx njsscan)
else exit 3; fi

cd "$dir"
out=$(mktemp)
trap 'rm -f "$out"' EXIT
"${run[@]}" --json -o "$out" . >/dev/null 2>&1 || true
[ -s "$out" ] || exit 0
jq -r '[.nodejs, .templates] | map(select(. != null) | to_entries[]) | .[]
       | .key as $rule | .value.files[]?
       | [(.file_path | ltrimstr("./")), (.match_lines[0] | tostring), $rule] | @tsv' "$out"
