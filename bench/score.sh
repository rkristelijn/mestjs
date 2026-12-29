#!/usr/bin/env bash
# bench/score.sh - score scanner results against the catalogue ground truth, per file.
#
# Ground truth: every item in fixtures/catalogue/index*.tsv (first row per cid wins) has bad/
# files (the flaw, in different spellings) and safe/ files (correct forms and near misses).
# A scanner "fires" on a file when it reports at least one finding in it. Then, per scanner:
#   TP  bad file, fires          FN  bad file, silent
#   FP  safe file, fires         TN  safe file, silent
# precision = TP/(TP+FP), recall = TP/(TP+FN), F1 = harmonic mean, specificity = TN/(TN+FP),
# unique = bad files that only this scanner catches, items = items with every bad file caught
# and no safe file flagged. The row "any tool" is the union of all scanners that ran.
# Per-file scoring is coarse on purpose: tools name their rules differently, so the rule id
# cannot be compared; the bad/safe split is what keeps the score honest.
#
# Tools: find for the fixture list, awk for the scoring. No other dependency.
# Usage: bench/score.sh [--target DIR] OUT_DIR   (reads OUT_DIR/<tool>.tsv, writes
#        OUT_DIR/scores.tsv, OUT_DIR/classes.tsv and OUT_DIR/scores.md, prints scores.md)
set -euo pipefail
root=$(cd "$(dirname "$0")/.." && pwd -P)
target=$root/fixtures/catalogue
[ "${1:-}" = --target ] && { target=$(cd "$2" && pwd -P); shift 2; }
out=${1:?usage: score.sh [--target DIR] OUT_DIR}
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

# Index: cid -> class (first row per cid over all index files), minus the items listed in
# out-of-scope.tsv (not Node/npm code or config, so verify-catalogue.sh does not score them either).
oos=$target/out-of-scope.tsv
[ -f "$oos" ] || oos=/dev/null
awk -F'\t' 'FILENAME == ARGV[1] { if (FNR > 1) skip[$1] = 1; next }
            FNR == 1 { next } !($1 in skip) && !seen[$1]++ { print $1 "\t" $2 }' "$oos" "$target"/index*.tsv > "$tmp/index"
# Truth: cid, class, half (bad|safe), path relative to target.
(cd "$target" && find . -type f -path './*/bad/*' -o -type f -path './*/safe/*') | sed 's|^\./||' \
  | awk -F'/' 'NR == FNR { split($0, a, "\t"); cls[a[1]] = a[2]; next }
               ($1 in cls) && ($2 == "bad" || $2 == "safe") { print $1 "\t" cls[$1] "\t" $2 "\t" $0 }' "$tmp/index" - \
  > "$tmp/truth"

# Hits: tool, file (one row per tool and file that has at least one finding).
# Every source fixture starts with its "catalogue <cid>, bad|safe form" comment on line 1, so no
# flaw can sit there; a finding on that line is a file-level side finding (an absence rule such as
# "no helmet in this file"), not about the flaw. Those are dropped for every tool alike. Files
# without the header (JSON, config) keep their line-1 findings.
(cd "$target" && find . -type f \( -path './*/bad/*' -o -path './*/safe/*' \) -print0 \
  | xargs -0 awk 'FNR == 1 && /catalogue/ { sub(/^\.\//, "", FILENAME); print FILENAME }') > "$tmp/header"
: > "$tmp/hits"
tools=()
for f in "$out"/*.tsv; do
  t=$(basename "$f" .tsv)
  case $t in scores|classes) continue ;; esac
  tools+=("$t")
  awk -F'\t' -v t="$t" 'NR == FNR { h[$0] = 1; next } !($2 + 0 <= 1 && ($1 in h)) { print t "\t" $1 }' "$tmp/header" "$f" \
    | sort -u >> "$tmp/hits"
done
[ ${#tools[@]} -gt 0 ] || { echo "score.sh: no <tool>.tsv in $out" >&2; exit 1; }

awk -F'\t' -v tools="${tools[*]}" -v out="$out" '
  FILENAME == ARGV[1] { hit[$1 SUBSEP $2] = 1; next }
  { n++; cid[n] = $1; cls[n] = $2; half[n] = $3; path[n] = $4 }
  END {
    nt = split(tools, T, " ")
    # family = tool name up to the first "-" (keur and keur-dev, semgrep and semgrep-packs), so a
    # variant of the same tool does not cancel the unique catches of the other one.
    for (k = 1; k <= nt; k++) { fam[k] = T[k]; sub(/-.*/, "", fam[k]) }
    for (i = 1; i <= n; i++) {
      for (k = 1; k <= nt; k++) fired[k, i] = ((T[k] SUBSEP path[i]) in hit)
      items[cid[i]] = 1; icls[cid[i]] = cls[i]; classes[cls[i]] = 1
      if (half[i] == "bad") { bad++; cbad[cls[i]]++ } else safe++
    }
    printf "tool\ttp\tfn\tfp\ttn\tprecision\trecall\tf1\tspecificity\tunique\titems\n" > (out "/scores.tsv")
    for (k = 0; k <= nt; k++) {
      tp = fn = fp = tn = uq = 0
      delete ibad; delete iok
      for (i = 1; i <= n; i++) {
        if (k == 0) { f = 0; c = 0; for (j = 1; j <= nt; j++) if (fired[j, i]) f = 1 }
        else { f = fired[k, i]; c = 0; for (j = 1; j <= nt; j++) if (fired[j, i] && fam[j] != fam[k]) c++ }
        if (half[i] == "bad") {
          if (f) { tp++; if (k > 0 && c == 0) uq++ } else { fn++; ibad[cid[i]] = 1 }
          if (f) ctp[k, cls[i]]++
        } else {
          if (f) { fp++; ibad[cid[i]] = 1 } else tn++
        }
      }
      ok = 0; for (c2 in items) if (!(c2 in ibad)) ok++
      p = (tp + fp) ? tp / (tp + fp) : 0; r = (tp + fn) ? tp / (tp + fn) : 0
      f1 = (p + r) ? 2 * p * r / (p + r) : 0; s = (tn + fp) ? tn / (tn + fp) : 0
      name = k ? T[k] : "any tool"
      printf "%s\t%d\t%d\t%d\t%d\t%.3f\t%.3f\t%.3f\t%.3f\t%s\t%d\n", name, tp, fn, fp, tn, p, r, f1, s, (k ? uq : "-"), ok >> (out "/scores.tsv")
    }
    nitems = 0; for (c2 in items) nitems++
    hdr = "class\tbad"; for (k = 1; k <= nt; k++) hdr = hdr "\t" T[k]; hdr = hdr "\tany tool"
    print hdr > (out "/classes.tsv")
    m = 0; for (c2 in classes) L[++m] = c2
    for (a = 1; a <= m; a++) for (b = a + 1; b <= m; b++) if (L[b] < L[a]) { x = L[a]; L[a] = L[b]; L[b] = x }
    for (a = 1; a <= m; a++) {
      c2 = L[a]; if (!cbad[c2]) continue
      row = c2 "\t" cbad[c2]
      for (k = 1; k <= nt; k++) row = row "\t" (ctp[k, c2] + 0)
      row = row "\t" (ctp[0, c2] + 0)
      print row >> (out "/classes.tsv")
    }
    printf "%d items, %d bad files, %d safe files, %d tools\n", nitems, bad, safe, nt > (out "/meta.txt")
  }' "$tmp/hits" "$tmp/truth"

# Markdown report.
{
  echo "# Scanner benchmark on fixtures/catalogue"
  echo
  echo "$(cat "$out/meta.txt"). Scored per file: a tool fires on a file when it reports any finding there."
  echo
  echo "| tool | TP | FN | FP | TN | precision | recall | F1 | specificity | unique TP | clean items |"
  echo "|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|"
  tail -n +2 "$out/scores.tsv" | sort -t$'\t' -k8,8gr | awk -F'\t' '{ printf "| %s | %s | %s | %s | %s | %.0f%% | %.0f%% | %.2f | %.0f%% | %s | %s |\n", $1, $2, $3, $4, $5, $6*100, $7*100, $8, $9*100, $10, $11 }'
  echo
  echo "Bad files caught per class (out of the bad files in that class):"
  echo
  head -1 "$out/classes.tsv" | awk -F'\t' '{ s = "|"; for (i = 1; i <= NF; i++) s = s " " $i " |"; print s; s = "|"; for (i = 1; i <= NF; i++) s = s (i > 2 ? "---:|" : "---|"); print s }'
  tail -n +2 "$out/classes.tsv" | awk -F'\t' '{ s = "|"; for (i = 1; i <= NF; i++) s = s " " $i " |"; print s }'
} > "$out/scores.md"
rm -f "$out/meta.txt"
cat "$out/scores.md"
