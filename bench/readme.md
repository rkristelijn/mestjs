# Scanner benchmark

How many of the intentional flaws in `fixtures/catalogue` does each scanner catch, and how often
does it fire on the safe forms? One adapter per scanner, one scoring script, the same commands
locally and in CI.

## Run it locally

```bash
bench/run.sh                       # all adapters, results in bench/out/
bench/run.sh keur semgrep eslint   # a subset
bench/score.sh bench/out           # score again without re-running the scanners
bench/compare.sh OUT_A OUT_B        # detection difference between two scored runs (for example keur main vs a PR)
```

Tools that are not installed are skipped. The ESLint adapter installs its pinned plugins into
`bench/.cache/eslint` on first use (with `--ignore-scripts`).

keur: the release binary has no built-in rules; it reads `rules/` and `defaults/` from
`KEUR_HOME`. To measure the same release as CI, unpack that tag's rules and point at them:

```bash
mkdir -p /tmp/keur-v0.2.0
git -C <keur checkout> archive v0.2.0 rules defaults | tar x -C /tmp/keur-v0.2.0
KEUR_HOME=/tmp/keur-v0.2.0 bench/run.sh keur
```

To compare an unreleased keur rules tree with the release, set `KEUR_DEV_RULES` (the `rules/`
dir of a keur checkout) and, if needed, `KEUR_DEV_BIN` (its `keur-rules` binary); the `keur-dev`
adapter then runs too.

## Run it in CI

`.github/workflows/scanner-bench.yml` runs on a manual trigger only (Actions, scanner-bench, Run
workflow). One job per scanner, then a `score` job writes the table to the run summary and
uploads `bench/out`. keur comes from the published `rkristelijn/keur` action, with the rules of
the same tag checked out as `KEUR_HOME`. Run the benchmark locally first; the workflow is for a
reproducible, shareable result, not for development.

Two workarounds for keur v0.2.0, to drop once a release fixes them:

- the linux-amd64 binary links libre2 dynamically, so the job installs `libre2-10` first;
- the binary ships no rules and exits 0 with "no rules found", so the job checks out the rules
  and the adapter fails when keur finds no rules.

Tested locally with `act` (the keur job passes up to the artifact upload, which act's local
artifact server does not support for upload-artifact v4) and in a clean ubuntu:24.04 container.

## How it scores

Ground truth is the catalogue: every item in `fixtures/catalogue/index*.tsv` has `bad/` files
(the flaw, in several spellings) and `safe/` files (the correct form and near misses).
Items in `fixtures/catalogue/out-of-scope.tsv` are skipped, as in `verify-catalogue.sh`.
Scoring is per file. A scanner fires on a file when it reports at least one finding there.

| | scanner fires | scanner silent |
|---|---|---|
| bad file | TP | FN |
| safe file | FP | TN |

- precision = TP / (TP + FP), recall = TP / (TP + FN), F1 = their harmonic mean,
  specificity = TN / (TN + FP).
- unique TP: bad files that only this scanner catches. Variants of one tool (keur and keur-dev,
  semgrep and semgrep-packs) count as one family, so they do not cancel each other out.
- clean items: items where every bad file is caught and no safe file is flagged.
- any tool: the union of all scanners that ran, which shows what a combination reaches.
- per class: bad files caught per catalogue class, in `bench/out/classes.tsv` and `scores.md`.

Rules that keep the numbers honest:

- Rule ids differ per tool, so the score does not check which rule fired, only whether the tool
  fired on a bad file and stayed silent on a safe one. The bad/safe pairs do the work: a rule
  that fires on everything gets FPs on the near misses.
- Line 1 of every source fixture is its `// catalogue <id>, bad|safe form` header, so no flaw
  can sit there. Findings on that line are file-level side findings (for example "no helmet in
  this file") and are dropped for every tool alike. Files without the header (JSON, config)
  keep their line-1 findings.
- keur: only its own rules, no line-0 project findings, no quality, style, build, performance,
  a11y, docs, test or architecture categories.
- Some FPs are real side issues of a small fixture (an Express app without helmet in a file that
  is safe for its own item). They count as FP anyway: a scanner that reports them is noisier on
  this corpus, and the safe forms are meant to be clean.

For the keur rules of one item, `./verify-catalogue.sh` scores only the rules in the item's
`expect` column; that is the test for keur rule authors. This benchmark is the comparison
between tools.

## Versions

Pinned to what was measured locally: keur v0.2.0 (action input `keur-version`), semgrep
1.190.0 (`--config auto` and named packs), njsscan 1.0.1, ESLint 10.15.0 with
eslint-plugin-security 4.2.1, eslint-plugin-node-security 6.6.2, eslint-plugin-no-unsanitized
4.1.5 and typescript-eslint 8.74.0 as parser, gitleaks 8.30.1, trufflehog 3.97.9.

## Not in the benchmark (yet)

- Dependency scanners (npm/pnpm audit, osv-scanner, trivy): they judge lockfiles, not code
  files, so they need their own ground truth (the pinned `vulnerable-deps` cluster).
- opengrep: same engine as semgrep but no registry; it needs a rule set to be meaningful.
- External corpora (Juice Shop, NodeGoat, DVNA) at pinned commits: they have no safe forms, so
  they can only give recall on known flaw lines.

## Adding a scanner

Write `bench/adapters/<tool>.sh`: it takes the target dir, prints `file<TAB>line<TAB>rule` rows
with paths relative to that dir, and exits 3 when the tool is not installed. Add a job to the
workflow that runs it and uploads `bench/out/<tool>.tsv` as an artifact named `bench-<tool>`.
