#!/usr/bin/env bash
# gitleaks adapter: secret scanner on the files (not the git history).
#
# Contract: see keur.sh.
# Tool: `gitleaks dir` (v8.19+) with a JSON report on stdout (--report-path -), --no-banner.
# gitleaks only looks for secrets, so most catalogue items are out of its reach by design; the
# benchmark shows that as low recall on code classes and its score on the secret items.
set -euo pipefail
dir=${1:?usage: gitleaks.sh DIR}
command -v gitleaks >/dev/null || exit 3

cd "$dir"
gitleaks dir . --report-format json --report-path - --no-banner --exit-code 0 2>/dev/null \
  | jq -r '.[] | [(.File | ltrimstr("./")), (.StartLine | tostring), .RuleID] | @tsv' || true
