#!/usr/bin/env bash
# semgrep-packs adapter: semgrep with named, reviewable registry packs instead of auto.
#
# Contract: see keur.sh. Env: SEMGREP_PACKS (space separated, default below).
# Tool: semgrep scan with one --config per pack, --metrics off (allowed for named packs), JSON
# report turned into rows by jq. Shows what a pinned, explicit rule set finds compared to auto.
set -euo pipefail
dir=${1:?usage: semgrep-packs.sh DIR}
command -v semgrep >/dev/null || exit 3
packs=${SEMGREP_PACKS:-p/javascript p/typescript p/nodejs p/expressjs p/react p/nextjs p/jwt p/owasp-top-ten p/security-audit p/xss}

args=()
for p in $packs; do args+=(--config "$p"); done
cd "$dir"
semgrep scan "${args[@]}" --metrics off --json --quiet --disable-version-check . 2>/dev/null \
  | jq -r '.results[] | [(.path | ltrimstr("./")), (.start.line | tostring), (.check_id | split(".") | last)] | @tsv' || true
