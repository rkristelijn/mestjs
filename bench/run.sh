#!/usr/bin/env bash
# bench/run.sh - run every scanner adapter on the catalogue fixtures, then score them.
#
# WHY: one table that shows, per scanner, how many of the intentional flaws it catches (TP),
# misses (FN), how often it fires on the safe forms (FP) and stays quiet there (TN). The same
# script runs locally and in .github/workflows/scanner-bench.yml (manual trigger only), so a CI
# run never shows numbers that were not first seen locally.
#
# Tools: one adapter per scanner in bench/adapters/<tool>.sh (contract in keur.sh: DIR in, TSV
# rows file/line/rule out, exit 3 = not installed); bench/score.sh does the scoring.
#
# Usage: bench/run.sh [--target DIR] [--out DIR] [TOOL...]
#        default target fixtures/catalogue, default out bench/out, default tools: all adapters.
# Env:   KEUR_DEV_RULES enables the keur-dev adapter (an unreleased keur rules tree).
set -euo pipefail
root=$(cd "$(dirname "$0")/.." && pwd -P)
target=$root/fixtures/catalogue
out=$root/bench/out
tools=()
while [ $# -gt 0 ]; do
  case $1 in
    --target) target=$(cd "$2" && pwd -P); shift 2 ;;
    --out) out=$2; shift 2 ;;
    -h|--help) sed -n '2,15p' "$0"; exit 0 ;;
    *) tools+=("$1"); shift ;;
  esac
done
if [ ${#tools[@]} -eq 0 ]; then
  for a in "$root"/bench/adapters/*.sh; do tools+=("$(basename "$a" .sh)"); done
fi
mkdir -p "$out"

for t in "${tools[@]}"; do
  a=$root/bench/adapters/$t.sh
  [ -f "$a" ] || { echo "run.sh: no adapter for $t" >&2; exit 2; }
  start=$(date +%s)
  set +e
  bash "$a" "$target" > "$out/$t.tsv.tmp" 2> "$out/$t.err"
  rc=$?
  set -e
  secs=$(( $(date +%s) - start ))
  if [ $rc -eq 3 ]; then
    rm -f "$out/$t.tsv.tmp" "$out/$t.tsv"
    printf '%-14s skipped (not installed)\n' "$t"
  elif [ $rc -ne 0 ]; then
    rm -f "$out/$t.tsv.tmp"
    printf '%-14s FAILED rc=%d (see %s)\n' "$t" "$rc" "$out/$t.err"
  else
    mv "$out/$t.tsv.tmp" "$out/$t.tsv"
    printf '%-14s %5d findings  %4ds\n' "$t" "$(wc -l < "$out/$t.tsv" | tr -d ' ')" "$secs"
  fi
done

bash "$root/bench/score.sh" --target "$target" "$out"
