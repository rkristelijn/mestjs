#!/usr/bin/env bash
# semgrep adapter: `semgrep --config auto`, the setting most CI templates use.
#
# Contract: see keur.sh.
# Tool: semgrep scan, JSON report; auto needs --metrics on (semgrep's rule: auto selects rules
# from the registry and requires metrics). Run from inside DIR so paths come out relative.
# jq turns results into rows. Exit code of semgrep is ignored: findings are the output.
set -euo pipefail
dir=${1:?usage: semgrep.sh DIR}
command -v semgrep >/dev/null || exit 3

cd "$dir"
semgrep scan --config auto --metrics on --json --quiet --disable-version-check . 2>/dev/null \
  | jq -r '.results[] | [(.path | ltrimstr("./")), (.start.line | tostring), (.check_id | split(".") | last)] | @tsv' || true
