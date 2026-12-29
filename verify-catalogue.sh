#!/usr/bin/env bash
# verify-catalogue.sh - measure keur on the catalogue fixtures, bad versus safe.
#
# WHY: every item of docs/check-catalogue that keur might detect gets a fixture pair in
# fixtures/catalogue/<cid>/: bad/ holds the flaw, safe/ the correct form. Instead of
# guessing whether keur covers an item, this script runs keur once over all fixtures and
# compares the two halves per item:
#   TP  a rule fires in bad/ and not in safe/      (keur detects the item)
#   FN  no rule tells bad/ from safe/              (a rule to write)
#   also-in-safe  a security, secret or supply-chain rule that also fires in safe/: either a
#                 real property of the safe form (no helmet in a tiny fixture) or a false
#                 positive of that rule; the index note says which
# Rules that fire on both halves (naming, docs, generic noise) cancel out.
#
# fixtures/catalogue/index.tsv lists the items (cid, class, cwe, title, expect). expect is
# the space separated list of rules that should tell bad from safe, or "-" for a known FN.
# With --check the script fails when an expected rule no longer does (regression) and
# reports rules that newly do (update expect).
#
# Tools: keur-rules --dir (JSON lines, one finding per line), jq to pick cid, half, rule
# and category from each finding, awk to diff the halves. One keur run for all fixtures.
#
# Usage: ./verify-catalogue.sh [--check] [--tsv] [CID...]
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd -P)"
KEUR="${KEUR_HOME:-$HOME/git/hub/keur}"
BIN="$KEUR/bin/keur-rules"
ROOT="$HERE/fixtures/catalogue"
CHECK=0; TSV=0; ONLY=()
while [[ $# -gt 0 ]]; do
  case "$1" in
    --check) CHECK=1; shift ;;
    --tsv) TSV=1; shift ;;
    -h|--help) grep '^#' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
    *) ONLY+=("$1"); shift ;;
  esac
done
[[ -x "$BIN" ]] || { echo "keur-rules not built at $BIN" >&2; exit 1; }
command -v jq >/dev/null || { echo "jq is required" >&2; exit 1; }

# 1. one keur run: "cid<TAB>half<TAB>rule<TAB>category" per finding
found="$(mktemp)"; trap 'rm -f "$found"' EXIT
KEUR_RULES_DIRS="$KEUR/rules" "$BIN" --dir "$ROOT" 2>/dev/null |
  jq -r 'select(.file != null) | (.file | split("/")) as $p
         | select(($p | length) >= 3 and ($p[1] == "bad" or $p[1] == "safe"))
         | [$p[0], $p[1], .rule, (.category // "")] | @tsv' 2>/dev/null | sort -u > "$found"

# 2. per item: rules that discriminate (bad only), and security noise in safe
only=" ${ONLY[*]:-} "
awk -F'\t' -v check="$CHECK" -v tsv="$TSV" -v only="$only" '
  FNR == NR { half[$1, $2] = half[$1, $2] " " $3; cat[$3] = $4; next }
  FNR == 1 { next }
  {
    cid = $1; if (only != "  " && index(only, " " cid " ") == 0) next
    nb = split(half[cid, "bad"], b, " "); ns = split(half[cid, "safe"], s, " ")
    delete inS; for (i = 1; i <= ns; i++) inS[s[i]] = 1
    # only non-quality rules count as detection (security, secret, supply-chain, sqli, iac, ...); rules that
    # happen to differ (line length, parameter count) are shown separately
    disc = ""; other = ""
    for (i = 1; i <= nb; i++) if (!(b[i] in inS)) { if (cat[b[i]] !~ /^(quality|build|style|performance|reliability|architecture|docs|correctness|best-practice|antipattern|observability|deprecated|inclusivity)$/) disc = disc " " b[i]; else other = other " " b[i] }
    sub(/^ /, "", other)
    fp = ""; for (i = 1; i <= ns; i++) if (cat[s[i]] !~ /^(quality|build|style|performance|reliability|architecture|docs|correctness|best-practice|antipattern|observability|deprecated|inclusivity)$/) fp = fp " " s[i]
    sub(/^ /, "", disc); sub(/^ /, "", fp)
    verdict = (disc != "") ? "TP" : "FN"
    status = ""
    if (check && $5 != "-") {
      ne = split($5, e, " ")
      for (i = 1; i <= ne; i++) if (index(" " disc " ", " " e[i] " ") == 0) { status = status " lost:" e[i]; regress++ }
    }
    if (check && disc != "") {
      nd = split(disc, d, " ")
      for (i = 1; i <= nd; i++) if (index(" " $5 " ", " " d[i] " ") == 0) { status = status " new:" d[i] }
    }
    n[verdict]++; if (fp != "") nfp++
    if (tsv) printf "%s\t%s\t%s\t%s\t%s\t%s\n", cid, $2, verdict, (disc == "" ? "-" : disc), (fp == "" ? "-" : fp), $4
    else printf "%-3s %-8s %-5s %-34s %s%s%s\n", verdict, cid, $2, (disc == "" ? "-" : disc), (fp == "" ? "" : "also-in-safe:" fp " "), (other == "" ? "" : "other:" other " "), status
  }
  END {
    if (!tsv) printf "\n%d TP, %d FN, %d items with security rules also firing in safe/%s\n", n["TP"], n["FN"], nfp, (check ? sprintf(", %d expected rules lost", regress) : "")
    exit (check && regress > 0)
  }
' "$found" "$ROOT/index.tsv"
