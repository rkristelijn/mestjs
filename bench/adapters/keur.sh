#!/usr/bin/env bash
# keur adapter: run a keur release on a directory, print security findings as TSV.
#
# Contract (same for every adapter): adapter.sh DIR -> stdout rows "file<TAB>line<TAB>rule",
# file relative to DIR. Exit 3 when the tool is not installed, so run.sh can mark it skipped.
#
# Tool: `keur scan DIR --format jsonl`. The release binary (also what the rkristelijn/keur action
# installs) ships without rules: it reads them from KEUR_HOME (a keur checkout with rules/ and
# defaults/). For a fair result, point KEUR_HOME at the same tag as the binary; the workflow does
# that. Without rules keur prints "no rules found" and exits 0, so this adapter fails loudly then
# instead of reporting a clean scan.
# jq keeps only keur's own rules (source keur-rules), drops line-0 project findings (missing
# SECURITY.md and similar) and non-security categories (quality, style, build, performance,
# a11y, docs, test, architecture), so the score is about security only.
set -euo pipefail
dir=${1:?usage: keur.sh DIR}
command -v keur >/dev/null || exit 3
command -v jq >/dev/null || { echo "keur.sh: jq is required" >&2; exit 1; }

err=$(mktemp)
trap 'rm -f "$err"' EXIT
keur scan "$dir" --format jsonl 2> "$err" \
  | jq -r 'select(.source == "keur-rules" and (.line // 0) > 0)
           | select(.category | IN("quality","style","build","performance","a11y","docs","test","architecture") | not)
           | [.file, (.line | tostring), .rule] | @tsv'
if grep -q 'no rules found' "$err"; then
  echo "keur.sh: keur found no rules; set KEUR_HOME to a keur checkout at the binary's tag" >&2
  exit 1
fi
