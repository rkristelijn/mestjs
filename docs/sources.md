# Where the flaws come from

mestjs plants deliberate flaws. This page records, per cluster, which
documentation or advisory each flaw is based on, and which other sources could
extend the corpus. `./list-intentional.sh` lists every annotated flaw;
[research-map.md](./research-map.md) maps documented antipatterns to the place
where mestjs plants them.

## What the corpus contains

| Cluster | Where | Based on |
|---|---|---|
| Auth, items, login, insecure, slop, leaky filter | `apps/api/src/app/*` | keur rule ids (`SEC-0xx`, `KEUR-*`) and keur's research lists: JS/TS Top 50 (`jsts#N`), NestJS antipatterns (`nest#N`) |
| Lucky 13 | `apps/api/src/app/lucky13` | MITRE, "Unforgivable Vulnerabilities" (Christey, 2007): the 8 members that exist on a memory-safe stack |
| nodesec | `apps/api/src/app/nodesec` | OWASP Node.js Security Cheat Sheet and a coverage gap analysis: NoSQL injection, command injection, ReDoS, deserialization, parameter pollution, open redirect, data exposure, body limit |
| research | `apps/api/src/app/research` | items from the research lists with no fixture yet (see below) |
| gaps | `apps/api/src/app/gaps` | scanner comparison: flaws semgrep and njsscan find and keur did not (see [gaps.md](./gaps.md)) |
| orders (Fastify) | `apps/orders` | NestJS and Fastify CVEs: path-normalization authorization bypass, SSE injection; see [nestjs-typescript-security-issues.md](./nestjs-typescript-security-issues.md) |
| shop-shell (Next.js) | `apps/shop-shell` | keur's Next.js research list (`antipattern #N`) |
| stock (Express) | `apps/stock` | keur's Express rules (`EX-SEC-010` to `012`) |
| SSO and micro-frontends | `apps/sso`, `apps/customers`, `apps/order-ui`, `apps/products`, `apps/help-bot` | CWE-346 (postMessage without origin check), token handling; hand written |
| supply-chain-lab | `fixtures/supply-chain-lab` | OWASP npm Security Cheat Sheet, the Nx s1ngularity advisory |

## Documented antipatterns the corpus is measured against

keur keeps six research documents with 317 sourced antipatterns, each with a
best practice, a source URL and a "statically detectable" flag.

| Document | Antipatterns | Statically detectable |
|---|---|---|
| JavaScript / TypeScript (language level) | 50 | 44 |
| NestJS | 54 | 51 |
| Next.js | 53 | 46 |
| Nx | 63 | 52 |
| SQLite and better-sqlite3 | 52 | 42 |
| TanStack Query and Table | 45 | 43 |

Annotations point into these lists by number (`jsts#31`, `nest#29`). The number
makes coverage measurable: an item without a fixture is a gap, an item without a
keur rule is a rule to write.

## Check catalogue

The sources below, and about 40 more, have been read into one deduplicated list of
1532 checkable items with their detection method and sources:
[check-catalogue/](./check-catalogue/readme.md). Its [coverage.md](./check-catalogue/coverage.md)
shows per class how many items exist and how many flaws mestjs plants for it, which
is the quickest way to find the next fixture.

## Other sources for TypeScript and Node.js antipatterns

| Source | What it adds |
|---|---|
| [nodebestpractices](https://github.com/goldbergyoni/nodebestpractices) | 80+ Node.js practices, with a security section |
| [Node.js security best practices](https://nodejs.org/en/learn/getting-started/security-best-practices) | official threat list and mitigations |
| [CodeQL JS/TS queries](https://codeql.github.com/codeql-query-help/javascript-cwe/) | queries per CWE with good and bad examples |
| [njsscan](https://github.com/ajinabraham/njsscan) | semgrep rules for Node.js |
| [@microsoft/eslint-plugin-sdl](https://github.com/microsoft/eslint-plugin-sdl) | SDL rules such as postMessage with a star origin; check whether the repo is still maintained |
| [SonarJS security rules](https://docs.sonarsource.com/sonarqube-cloud/standards/managing-rules/security-related-rules) | security hotspots such as cookies without the secure flag |
| [typescript-eslint rules](https://typescript-eslint.io/rules/) | type-aware rules: floating promises, unsafe `any` |
| [Effective TypeScript](https://github.com/danvk/effective-typescript) | book with 83 items on type-system pitfalls |
| [Angular security guide](https://angular.dev/best-practices/security) | `bypassSecurityTrust*` APIs and sanitization |
| OWASP cheat sheets (Node.js, npm, Mass Assignment, JWT, CSRF) | the base of nodesec and supply-chain-lab |

## Adding a flaw

1. Pick an item from the [check catalogue](./check-catalogue/catalogue.md) or a source
   above that has no fixture yet, and cite its id (`catalogue D01-008`) in the annotation.
2. Put `INTENTIONAL (<rule or CWE>): <why>` above the flaw and the research
   number (`jsts#N`, `nest#N`) next to it. Add an `@id MEST-VULN-<AREA>-<NAME>`
   only if you can prove it over HTTP.
3. Add the `@proves` test, the write-up, and the `KEUR-EXPECT` marker for the
   rules that actually fire (check with `keur-rules --dir`, do not guess).
4. Run `./list-intentional.sh --count`, `./verify-markers.sh` and
   `./trace-coverage.sh`.
