#!/usr/bin/env bash
# bench/compare.sh - detection difference between two benchmark runs (for example keur main vs a PR).
#
# WHY: a rule change should show what it does to the corpus before it is merged: which classes
# gain or lose caught files, and whether false alarms go up. keur's CI clones mestjs and calls
# this with the scored output of the base rules and the PR rules.
#
# Input: two OUT dirs that bench/score.sh has scored (scores.tsv and classes.tsv in each).
# Tools: awk only. Output: a markdown report on stdout; exit 0 always (the report is the result,
# not a gate), unless --fail-on-fp-increase N is given and the FP count of a tool grows by more than N.
#
# Usage: bench/compare.sh [--label-base NAME] [--label-pr NAME] [--fail-on-fp-increase N] BASE_OUT PR_OUT
set -euo pipefail
lb=base lp=pr maxfp=-1
while [ $# -gt 2 ]; do
  case $1 in
    --label-base) lb=$2; shift 2 ;;
    --label-pr) lp=$2; shift 2 ;;
    --fail-on-fp-increase) maxfp=$2; shift 2 ;;
    *) echo "compare.sh: unknown option $1" >&2; exit 2 ;;
  esac
done
base=${1:?usage: compare.sh [options] BASE_OUT PR_OUT}
pr=${2:?usage: compare.sh [options] BASE_OUT PR_OUT}
for d in "$base" "$pr"; do
  [ -f "$d/scores.tsv" ] && [ -f "$d/classes.tsv" ] || { echo "compare.sh: $d has no scores.tsv/classes.tsv (run bench/score.sh first)" >&2; exit 2; }
done

echo "# Corpus detection: $lb vs $lp"
echo
echo "| tool | TP $lb | TP $lp | delta TP | FP $lb | FP $lp | delta FP | recall $lb | recall $lp | precision $lb | precision $lp |"
echo "|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|"
awk -F'\t' -v maxfp="$maxfp" '
  FNR == 1 { next }
  NR == FNR { tp[$1] = $2; fp[$1] = $4; r[$1] = $7; p[$1] = $6; next }
  $1 in tp {
    dtp = $2 - tp[$1]; dfp = $4 - fp[$1]
    printf "| %s | %d | %d | %+d | %d | %d | %+d | %.0f%% | %.0f%% | %.0f%% | %.0f%% |\n", $1, tp[$1], $2, dtp, fp[$1], $4, dfp, r[$1]*100, $7*100, p[$1]*100, $6*100
    if (maxfp >= 0 && dfp > maxfp) bad = 1
  }
  END { exit bad }' "$base/scores.tsv" "$pr/scores.tsv" && fpok=1 || fpok=0

echo
echo "Classes where the number of caught bad files changed:"
echo
echo "| class | bad files | tool | $lb | $lp | delta |"
echo "|---|---:|---|---:|---:|---:|"
awk -F'\t' '
  FNR == 1 { for (i = 3; i <= NF; i++) col[FILENAME, i] = $i; nf[FILENAME] = NF; next }
  NR == FNR { for (i = 3; i <= NF; i++) v[$1, col[FILENAME, i]] = $i; next }
  { for (i = 3; i <= NF; i++) { t = col[FILENAME, i]; if (t == "any tool") continue
      if (($1, t) in v && $i != v[$1, t]) printf "| %s | %s | %s | %d | %d | %+d |\n", $1, $2, t, v[$1, t], $i, $i - v[$1, t]; changed = 1 } }
  END { if (!changed) print "| - | - | - | - | - | 0 |" }' "$base/classes.tsv" "$pr/classes.tsv"

if [ "$fpok" -eq 0 ]; then
  echo
  echo "FP grew by more than $maxfp for at least one tool."
  exit 1
fi
