# Check catalogue

A list of what can be wrong in a TypeScript, Node.js, npm, React, Next.js, NestJS or
Express codebase, and how each problem can be detected. It is the to-do list for
mestjs: every item is a candidate for a planted flaw with an exploit test, and then
for a keur rule, a lint setting, a SAST query or an AI review instruction.

Built on 2026-12-29 from about 50 public sources: OWASP cheat sheets, ASVS, WSTG and
Top 10 lists, framework and tool documentation, rule sets (semgrep, njsscan, CodeQL,
ESLint plugins), vulnerable training apps and keur's research lists.

## Files

| File | What |
|---|---|
| [catalogue.md](./catalogue.md) | the readable catalogue: an index, and one page per class group (`catalogue-injection.md`, `-access`, `-auth`, `-crypto`, `-data`, `-config`, `-dos`, `-quality`, `-supply-chain`, `-new`); items with the most sources come first |
| [coverage.md](./coverage.md) | per class: items, how they can be detected, how many have no detector yet, and the flaws mestjs already plants |
| [sources.md](./sources.md) | the numbered sources `[n]`, with URL, license, commit, and how much each source adds |
| `canonical.tsv` | the 1532 canonical items (machine readable) |
| `checks.tsv` | the 2776 rows extracted from the sources, before merging |
| `classes.tsv` | the class list (C01 to C84, with CWE and OWASP Top 10 2021 category) |

## How it was built

1. **Fetch.** Each source was downloaded at a fixed commit (repositories through a
   sparse clone, web pages converted to markdown).
2. **Extract.** Each source file became rows: what is checked, the class, the
   technology, the detection method, the concrete shape to match, and the detectors
   that already exist. Extraction paraphrases; it copies no source text or rule bodies.
3. **Deduplicate.** Rows that describe the same weakness with the same mechanism were
   merged into one canonical item that keeps every source. Rows with a different
   sink, setting or framework API stay separate items. 2776 rows became 1532 items;
   32 percent of the items are confirmed by two or more sources.
4. **Measure saturation.** `sources.md` shows, per source, how many items no earlier
   source had. General security standards add little by now (ASVS 30 percent new,
   OWASP Top 10 22 percent, NodeGoat 16 percent). Tool and configuration documentation
   still adds a lot (tsconfig 88 percent, npm CLI 83 percent, typescript-eslint
   81 percent): each tool has its own options and traps that are written down nowhere
   else. More completeness will come from library documentation and real advisories,
   not from more general checklists.

## Columns of canonical.tsv

| Column | Meaning |
|---|---|
| cid | stable item id, `D<job>-<nnn>` |
| category | class from `classes.tsv`, or `NEW <name>` when no class fits yet |
| tech | node, express, fastify, nest, next, react, ts, js, npm, pnpm, docker, ci, cloudflare, web |
| checks | what is wrong or must hold, one sentence |
| method | pattern, config, flow, lint, lint (typed), review, dynamic, runtime header, dependency, dependency metadata, external, process |
| detail | the concrete shapes to match: sinks, sources, sanitizers, options, files, header values |
| sources | the `[n]` tags of every source that states it |
| members | the `checks.tsv` row ids merged into this item |
| existing | detectors the sources name for it (keur, ESLint, semgrep, CodeQL, typescript-hardening `Hnn`), or `none` |
| n | number of merged rows |

## How to use it for mestjs and keur

- Pick a class in [coverage.md](./coverage.md) with items and few fixtures, or an item
  with `existing: none` and several sources.
- `method` says where it belongs: `pattern` or `config` is a keur rule candidate,
  `lint (typed)` belongs in typescript-eslint configuration, `flow` needs a SAST
  taint query (keur only for the simple shapes), `review` goes into an AI review
  instruction, `dynamic` and `runtime header` need a running app (ZAP, e2e).
- For a static item, add a bad and safe pair under `fixtures/catalogue/<cid>/` and run
  `./verify-catalogue.sh`: it shows whether an existing keur rule already detects it (TP)
  or a rule has to be written (FN). See `fixtures/catalogue/readme.md`.
- Plant the flaw with the usual convention (`KEUR-EXPECT`, `INTENTIONAL (<rule>)`, an
  `@id` with an exploit test, a safe counterpart) and cite the catalogue id in the
  annotation, for example `catalogue D01-008`.

## Limits

- The `existing` column is best effort from the sources and a keyword search of keur;
  it is not a measurement. Treat `none` as "not known", not as "proven missing".
- Deduplication ran per group of related classes, so a duplicate across two groups
  was not merged. The true number of distinct items is somewhat lower.
- The saturation numbers depend on the order in which sources are taken (largest
  first here).
- `NEW` holds 58 items without a class. Most are code quality items from keur's Nx
  and TanStack research; a few are real new security classes (prompt injection of LLM
  calls, subresource integrity, host header poisoning, format string injection).

## Licenses

The catalogue paraphrases its sources and links to them; it copies no passages or rule
bodies. Several sources are CC BY-SA 4.0 (OWASP, nodebestpractices); `sources.md` lists
each license. The Semgrep rules license does not allow redistribution of the rules, so
only what a rule detects is described here.
