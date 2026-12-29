#!/usr/bin/env bash
# keur-dev adapter: an unreleased keur rules tree (a branch or worktree), for comparing it with
# the released keur before a release. Local only; skipped when KEUR_DEV_RULES is not set.
#
# Contract: see keur.sh. Env: KEUR_DEV_RULES (rules dir of the keur checkout),
# KEUR_DEV_BIN (keur-rules binary, default: keur-rules next to the rules dir in bin/).
# Tool: keur-rules --dir with KEUR_RULES_DIRS pointing at the dev tree; jq filter as in keur.sh.
set -euo pipefail
dir=${1:?usage: keur-dev.sh DIR}
[ -n "${KEUR_DEV_RULES:-}" ] && [ -d "$KEUR_DEV_RULES" ] || exit 3
bin=${KEUR_DEV_BIN:-$(dirname "$KEUR_DEV_RULES")/bin/keur-rules}
[ -x "$bin" ] || { echo "keur-dev.sh: no keur-rules binary at $bin (set KEUR_DEV_BIN)" >&2; exit 3; }

KEUR_RULES_DIRS=$KEUR_DEV_RULES "$bin" --dir "$dir" 2>/dev/null \
  | jq -r 'select((.line // 0) > 0)
           | select(.category | IN("quality","style","build","performance","a11y","docs","test","architecture") | not)
           | [.file, (.line | tostring), .rule] | @tsv'
