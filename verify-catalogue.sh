#!/usr/bin/env bash
# verify-catalogue.sh - measure keur on the catalogue fixtures: TP, FN, FP, TN per file.
#
# WHY: every item of docs/check-catalogue that keur might detect has a folder
# fixtures/catalogue/<cid>/ with variants: bad/ holds one or more files with the flaw
# (different spellings), safe/ holds one or more correct forms, including near misses
# that look like the flaw but are fine. Instead of guessing whether keur covers an item,
# this script runs keur once and scores every fixture file against the item's rules:
#   TP  a bad file on which an item rule fires        (detected)
#   FN  a bad file on which no item rule fires        (missed spelling: widen the rule)
#   FP  a safe file on which an item rule fires       (false alarm: narrow the rule)
#   TN  a safe file on which no item rule fires       (correctly silent)
#
# The item rules are the `expect` column of fixtures/catalogue/index.tsv (space separated
# rule ids). For an item with expect "-" (no rule known yet) the script discovers them:
# every non-quality rule that fires on at least one bad file and on no safe file. Quality
# rules (length, parameters, docs) never count. Findings of other non-quality rules on
# safe files are listed as "also" for review: a real property of the small fixture (no
# helmet, no HEALTHCHECK) or a false positive of that rule.
#
# Tools: keur-rules --dir (JSON lines), jq to cut cid, half, file, rule and category from
# each finding, find for the fixture file list, awk for the scoring. One keur run in total.
#
# Env:   KEUR_HOME (default ~/git/hub/keur) for bin/keur-rules; KEUR_RULES to point at
#        another rules tree (for example a worktree with new rules).
# Usage: ./verify-catalogue.sh [--check] [--tsv] [--files] [CID...]
#        --check  exit 1 when an item with expect set has any FN or FP
#        --tsv    one row per item: cid, class, rules, tp, fn, fp, tn, missed, flagged, also
#        --files  also print every FN and FP file
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd -P)"
KEUR="${KEUR_HOME:-$HOME/git/hub/keur}"
BIN="$KEUR/bin/keur-rules"
RULES="${KEUR_RULES:-$KEUR/rules}"
ROOT="$HERE/fixtures/catalogue"
CHECK=0; TSV=0; FILES=0; ONLY=()
while [[ $# -gt 0 ]]; do
  case "$1" in
    --check) CHECK=1; shift ;;
    --tsv) TSV=1; shift ;;
    --files) FILES=1; shift ;;
    -h|--help) grep '^#' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
    *) ONLY+=("$1"); shift ;;
  esac
done
[[ -x "$BIN" ]] || { echo "keur-rules not built at $BIN" >&2; exit 1; }
command -v jq >/dev/null || { echo "jq is required" >&2; exit 1; }

tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
# findings: "F<TAB>cid<TAB>half<TAB>file<TAB>rule<TAB>category"
# if KEUR_RULES is set, load ONLY that tree (an empty KEUR_HOME stops the built-in rules from
# loading a second time); without it, the build's own rules
if [[ -n "${KEUR_RULES:-}" ]]; then mkdir -p "$tmp/nohome"; run_home="$tmp/nohome"; else run_home="$KEUR"; fi
# Every <cid>/bad and <cid>/safe folder is scanned as a project of its own, so project-scope
# counter-evidence (refute, ADR-081) in one item cannot silence another item. package.json of
# the corpus goes first in each run: keur derives facts (requires:) from the first file's folder.
if [[ ${#ONLY[@]} -gt 0 ]]; then
  ( cd "$ROOT" && for c in "${ONLY[@]}"; do for h in bad safe; do [[ -d "$c/$h" ]] && printf '%s\n' "$c/$h"; done; done ) > "$tmp/halves"
else
  ( cd "$ROOT" && for d in */bad */safe; do [[ -d "$d" ]] && printf '%s\n' "$d"; done ) > "$tmp/halves"
fi
export KEUR_HOME="$run_home" KEUR_RULES_DIRS="$RULES" BIN ROOT
# One output file per folder: 8 parallel keur-rules writing to one shared pipe can interleave
# their lines halfway (each flushes in buffer-sized chunks), which breaks the JSON for jq.
export OUT="$tmp/out"
mkdir -p "$OUT"
xargs -P 8 -I{} bash -c 'cd "$ROOT" && files=$(find "{}" -type f | sort) && [[ -n "$files" ]] && "$BIN" --files package.json $files > "$OUT/$(printf "%s" "{}" | tr "/" "_").jsonl" 2>/dev/null || true' < "$tmp/halves"
find "$OUT" -name '*.jsonl' -exec cat {} + |
  jq -r 'select(.file != null) | (.file | split("/")) as $p
         | select(($p | length) >= 3 and ($p[1] == "bad" or $p[1] == "safe"))
         | ["F", $p[0], $p[1], ($p[2:] | join("/")), .rule, (.category // "")] | @tsv' 2>/dev/null |
  sort -u > "$tmp/found"
# fixture files: "L<TAB>cid<TAB>half<TAB>file"
( cd "$ROOT" && find . -type f -path './*/bad/*' -o -type f -path './*/safe/*' ) |
  sed 's#^\./##' | awk -F/ '{ f = $3; for (i = 4; i <= NF; i++) f = f "/" $i; printf "L\t%s\t%s\t%s\n", $1, $2, f }' |
  sort > "$tmp/files"

# items listed in out-of-scope.tsv (cid, reason) are not scored: they belong to another rule set
# (Docker, IaC, CI) and stay only as documentation
oos=" "; [[ -f "$ROOT/out-of-scope.tsv" ]] && oos=" $(awk -F'\t' 'NR>1{printf "%s ", $1}' "$ROOT/out-of-scope.tsv")"
only=" ${ONLY[*]:-} "
# all index files: index.tsv plus index-<owner>.tsv per contributor, so parallel work does not
# conflict in one file. Per cid: the first row gives class, CWE and title; expect is the union
# of every file's expect, and "-" never hides a real rule list.
awk -F"\t" -v OFS="\t" 'FNR == 1 { if (!h++) hdr = $0; next }
  { if (!($1 in row)) { row[$1] = $0; order[++n] = $1 }
    m = split($5, e, " "); for (i = 1; i <= m; i++) if (e[i] != "-" && !(($1, e[i]) in has)) { has[$1, e[i]] = 1; ex[$1] = ex[$1] " " e[i] } }
  END { print hdr; for (i = 1; i <= n; i++) { c = order[i]; split(row[c], f, "\t"); x = ex[c]; sub(/^ /, "", x); print f[1], f[2], f[3], f[4], (x == "" ? "-" : x) } }' "$ROOT"/index*.tsv > "$tmp/index"
cat "$tmp/found" "$tmp/files" | awk -F'\t' -v check="$CHECK" -v tsv="$TSV" -v files="$FILES" -v only="$only" -v oos="$oos" -v idxfile="$tmp/index" '
  function isq(c) { return c ~ /^(quality|build|style|performance|reliability|architecture|docs|correctness|best-practice|antipattern|observability|deprecated|inclusivity)$/ }
  $1 == "F" { hit[$2, $3, $4, $5] = 1; rules[$2, $3] = rules[$2, $3] " " $5; cat[$5] = $6; next }
  $1 == "L" { nf[$2, $3]++; fl[$2, $3, nf[$2, $3]] = $4; next }
  END {
    while ((getline line < idxfile) > 0) {
      split(line, c, "\t"); if (c[1] == "cid") continue
      cid = c[1]; if (only != "  " && index(only, " " cid " ") == 0) continue
      if (index(oos, " " cid " ") > 0) { skipped++; continue }
      # item rules: expect, or discovered (fires on a bad file, on no safe file)
      delete R; nr = 0
      if (c[5] != "-" && c[5] != "") { nr = split(c[5], tmpr, " "); for (k = 1; k <= nr; k++) R[tmpr[k]] = 1; mode = "expect" }
      else {
        mode = "found"; delete inS
        ns = split(rules[cid, "safe"], s, " "); for (k = 1; k <= ns; k++) inS[s[k]] = 1
        nb = split(rules[cid, "bad"], b, " ")
        for (k = 1; k <= nb; k++) if (!isq(cat[b[k]]) && !(b[k] in inS) && !(b[k] in R)) { R[b[k]] = 1; nr++ }
      }
      tp = fn = fp = tn = 0; missed = flagged = ""
      for (h = 1; h <= 2; h++) {
        half = (h == 1) ? "bad" : "safe"
        for (i = 1; i <= nf[cid, half]; i++) {
          f = fl[cid, half, i]; any = 0
          for (r in R) if ((cid, half, f, r) in hit) any = 1
          if (half == "bad") { if (any) tp++; else { fn++; missed = missed " " f } }
          else { if (any) { fp++; flagged = flagged " " f } else tn++ }
        }
      }
      # other non-quality rules on safe files, not item rules
      also = ""; delete seenA
      ns = split(rules[cid, "safe"], s, " ")
      for (k = 1; k <= ns; k++) if (!isq(cat[s[k]]) && !(s[k] in R) && !(s[k] in seenA)) { seenA[s[k]] = 1; also = also " " s[k] }
      rl = ""; for (r in R) rl = rl " " r
      sub(/^ /, "", rl); sub(/^ /, "", missed); sub(/^ /, "", flagged); sub(/^ /, "", also)
      if (rl == "") rl = "-"
      T[1] += tp; T[2] += fn; T[3] += fp; T[4] += tn; items++
      if (nr == 0) none++; else if (fn == 0 && fp == 0) clean++
      if (check && mode == "expect" && (fn > 0 || fp > 0)) bad++
      if (tsv) printf "%s\t%s\t%s\t%d\t%d\t%d\t%d\t%s\t%s\t%s\n", cid, c[2], rl, tp, fn, fp, tn, (missed == "" ? "-" : missed), (flagged == "" ? "-" : flagged), (also == "" ? "-" : also)
      else {
        state = (nr == 0) ? "FN " : (fn == 0 && fp == 0) ? "ok " : "gap"
        printf "%s %-8s %-4s TP %2d FN %2d FP %2d TN %2d  %s%s\n", state, cid, c[2], tp, fn, fp, tn, rl, (also == "" ? "" : "   also: " also)
        if (files && missed != "") printf "      FN: %s\n", missed
        if (files && flagged != "") printf "      FP: %s\n", flagged
      }
    }
    if (!tsv) {
      prec = (T[1] + T[3]) ? 100 * T[1] / (T[1] + T[3]) : 0
      rec = (T[1] + T[2]) ? 100 * T[1] / (T[1] + T[2]) : 0
      printf "\nitems %d: %d without a rule, %d clean (no FN, no FP), %d with gaps; %d out of scope (not scored)\n", items, none, clean, items - none - clean, skipped
      printf "files: TP %d, FN %d, FP %d, TN %d (precision %.0f%%, recall %.0f%%)\n", T[1], T[2], T[3], T[4], prec, rec
      if (check) printf "%d items with expect set have FN or FP\n", bad
    }
    exit (check && bad > 0)
  }
'
