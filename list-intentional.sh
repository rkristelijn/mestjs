#!/usr/bin/env bash
# list-intentional.sh — list every intentional flaw in mestjs from its annotations.
#
# WHY: mestjs is a corpus of deliberate flaws; a flaw nobody can list is a flaw
# nobody can test a detector against. The annotations already carry everything
# (file, line, rule or CWE, optional @id), this script only reads them out so
# the corpus can be diffed, counted and fed to a coverage matrix.
#
# What it reads (the repo annotation pattern):
#   INTENTIONAL (<RULE or CWE-n>): <text>   the line above the flaw
#   @id MEST-VULN-<APP>-<NAME>              concept id, within 3 lines above it
#   KEUR-EXPECT: <rule ids>                 with --expect: rules keur should raise
# Class-level prose such as "INTENTIONALLY INSECURE" is not a flaw and is skipped.
#
# Usage: list-intentional.sh [--tsv | --count | --expect] [DIR...]   (default DIR: apps fixtures)
#   (no flag)  aligned table: file:line, @id, tag, CWE, text
#   --tsv      tab separated with a header, for scripts and spreadsheets
#   --count    totals per top-level directory and how many have an @id or a CWE
#   --expect   the EXPECT marker lines instead of the flaws
# Tools: find + awk (POSIX, BSD awk safe) + column. Read-only.
set -euo pipefail

MODE=table
case "${1:-}" in
  --tsv) MODE=tsv; shift ;;
  --count) MODE=count; shift ;;
  --expect) MODE=expect; shift ;;
  -h|--help) sed -n '2,24p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
esac

HERE="$(cd "$(dirname "$0")" && pwd -P)"
cd "$HERE"
if [ "$#" -eq 0 ]; then set -- apps fixtures; fi
DIRS=()
for d in "$@"; do [ -e "$d" ] && DIRS+=("$d"); done
[ "${#DIRS[@]}" -gt 0 ] || { echo "list-intentional: no such directory" >&2; exit 2; }

# find every file that can carry an annotation (one per line, sorted)
files() {
  find "${DIRS[@]}" -type f \( -name '*.ts' -o -name '*.tsx' -o -name '*.js' -o -name '*.mjs' \
    -o -name '*.vue' -o -name '*.html' -o -name 'Dockerfile*' -o -name '*.yml' -o -name '*.yaml' \
    -o -name '.npmrc' -o -name '*.json' -o -name '*.toml' \) \
    -not -path '*/node_modules/*' -not -path '*/dist/*' -not -path '*/.next/*' | LC_ALL=C sort
}

flaws() {
  files | xargs awk '
    FNR == 1 { lastid = ""; lastline = -99 }
    /@id[ \t]+[A-Z][A-Z0-9-]+/ {
      i = index($0, "@id"); rest = substr($0, i + 3); sub(/^[ \t]+/, "", rest); sub(/[^A-Z0-9-].*$/, "", rest)
      lastid = rest; lastline = FNR
    }
    /INTENTIONAL[ \t]*[(:]/ {
      i = index($0, "INTENTIONAL"); rest = substr($0, i + 11); sub(/^[ \t]+/, "", rest)
      tag = ""; text = rest
      if (substr(rest, 1, 1) == "(") {
        j = index(rest, ")"); tag = substr(rest, 2, j - 2); text = substr(rest, j + 1)
      }
      sub(/^[ \t]*:[ \t]*/, "", text); gsub(/[ \t]+$/, "", text); gsub(/\t/, " ", text)
      cwe = ""
      if (match(tag, /CWE-[0-9]+/)) cwe = substr(tag, RSTART, RLENGTH)
      else if (match(text, /CWE-[0-9]+/)) cwe = substr(text, RSTART, RLENGTH)
      id = (FNR - lastline <= 3 && FNR >= lastline) ? lastid : ""
      printf "%s\t%d\t%s\t%s\t%s\t%s\n", FILENAME, FNR, id, tag, cwe, text
    }' /dev/null
}

expects() {
  files | xargs awk '
    /KEUR-EXPECT:/ {
      i = match($0, /KEUR-EXPECT:/); kind = substr($0, RSTART, RLENGTH - 1)
      rest = substr($0, i + RLENGTH); sub(/^[ \t]+/, "", rest); gsub(/[ \t*]+$/, "", rest)
      printf "%s\t%d\t%s\t%s\n", FILENAME, FNR, kind, rest
    }' /dev/null
}

case "$MODE" in
  tsv)
    printf 'file\tline\tid\ttag\tcwe\ttext\n'; flaws ;;
  expect)
    printf 'file\tline\tkind\texpected\n'; expects ;;
  count)
    flaws | awk -F'\t' '
      { split($1, p, "/"); d = p[1] "/" p[2]; n[d]++; t++; if ($3 != "") a[d]++; if ($5 != "") c[d]++; ia += ($3 != ""); ic += ($5 != "") }
      END { for (d in n) printf "%-28s %4d flaws %4d with @id %4d with CWE\n", d, n[d], a[d] + 0, c[d] + 0
            printf "%-28s %4d flaws %4d with @id %4d with CWE\n", "TOTAL", t, ia, ic }' | LC_ALL=C sort ;;
  table)
    { printf 'file:line\tid\ttag\tcwe\ttext\n'
      flaws | awk -F'\t' '{ t = $6; if (length(t) > 70) t = substr(t, 1, 69) "…"; printf "%s:%s\t%s\t%s\t%s\t%s\n", $1, $2, ($3 == "" ? "-" : $3), ($4 == "" ? "-" : $4), ($5 == "" ? "-" : $5), t }'
    } | column -t -s "$(printf '\t')" ;;
esac
