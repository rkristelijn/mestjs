#!/usr/bin/env bash
# rule-test-gaps.sh — validate the keur rules borrowed from the established Node.js
# scanners (docs/gaps.md), two ways:
#   TP  every rule fires on its planted flaw
#   FP  NONE of them fires on apps/api/src/app/gaps/secure (the correct patterns)
#
# Same idea as rule-test.sh. The rules live in a keur checkout (default: the keur-gaps
# worktree, where they are authored; point KEUR_RULES at another rules directory to test
# a promoted copy). Exit non-zero if a TP is missed or an FP appears.
#
# Usage: rule-test-gaps.sh          Env: KEUR_HOME (binary), KEUR_RULES (rules dir)
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd -P)"
cd "$HERE"
KEUR="${KEUR_HOME:-$HOME/git/hub/keur}"
BIN="$KEUR/bin/keur-rules"
RULES="${KEUR_RULES:-$HOME/git/hub/keur-gaps/rules}"
[ -x "$BIN" ] && [ -d "$RULES" ] || { echo "need $BIN and $RULES" >&2; exit 2; }

# rule id -> file that plants it (relative to the repo)
TP_MAP="EX-SEC-020:apps/api/src/app/gaps/gaps.controller.ts
EX-SEC-021:apps/api/src/app/gaps/gaps.controller.ts
KEUR-NODE-013:apps/api/src/app/gaps/gaps.controller.ts
KEUR-NODE-014:apps/api/src/app/research/research.controller.ts
KEUR-NODE-015:apps/api/src/app/research/research.controller.ts"
IDS="$(printf '%s\n' "$TP_MAP" | cut -d: -f1 | tr '\n' ' ')"

scan() { KEUR_RULES_DIRS="$RULES" "$BIN" --dir "$1" 2>/dev/null | jq -r '[.rule, .file, .line] | @tsv'; }

echo "== TP: each rule fires on its planted flaw =="
tp_fail=0
while IFS=: read -r id file; do
  if scan "$(dirname "$file")" | awk -F'\t' -v r="$id" -v f="$(basename "$file")" '$1 == r && $2 ~ f { found = 1 } END { exit !found }'; then
    echo "  TP  $id  ($(basename "$file"))"
  else
    echo "  ✗ MISS $id  ($(basename "$file"))"; tp_fail=1
  fi
done <<< "$TP_MAP"

echo
echo "== FP: the rules must NOT fire on the secure counterparts =="
fp="$(scan apps/api/src/app/gaps/secure | awk -F'\t' -v ids="$IDS" 'BEGIN { n = split(ids, a, " "); for (i = 1; i <= n; i++) want[a[i]] = 1 } $1 in want { print $1 "  " $2 ":" $3 }' || true)"
if [ -z "$fp" ]; then
  echo "  ✓ no false positives on gaps/secure"; fp_fail=0
else
  echo "  ✗ FALSE POSITIVES:"; printf '%s\n' "$fp" | sed 's/^/    /'; fp_fail=1
fi
echo
[ "$tp_fail" -eq 0 ] && [ "$fp_fail" -eq 0 ] && echo "rule-test-gaps: OK" || { echo "rule-test-gaps: FAILED"; exit 1; }
