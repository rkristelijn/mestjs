# nodesec and supply-chain-lab — the gap-driven fixtures

Two clusters added to mestjs because a coverage analysis (fixtures, checklists
and detectors compared per vulnerability class) found classes that no fixture
planted or that no detector reported. Source of the classes: the OWASP Node.js
and npm security cheat sheets and the NodeGoat tutorial. The analysis lives in
the personal notes repo (`docs/knowledge/security-coverage`); this page only
documents what was added here.

> Intentionally insecure. Do not deploy, do not copy.

## nodesec (runnable, in `apps/api`)

`apps/api/src/app/nodesec/` is a NestJS module on the Express API (port 3000,
prefix `/api/nodesec`). Each `@id` below has an exploit test in
`apps/api-e2e/src/nodesec/nodesec.spec.ts`.

| `@id` | Route | CWE | What is wrong | Fix |
|---|---|---|---|---|
| `MEST-VULN-NODESEC-NOSQLI` | `POST /login` | CWE-943 | the request body goes into the query object, `{"$ne": ""}` matches any password | accept only strings, build the query from fields |
| `MEST-VULN-NODESEC-OVEREXPOSE` | `GET /users` | CWE-200 | whole user documents with passwords are returned | map to a response type with only the needed fields |
| `MEST-VULN-NODESEC-CMDI` | `GET /ping` | CWE-78 | host concatenated into a shell command | `execFile` with an argument array and an allow-list |
| `MEST-VULN-NODESEC-REDOS` | `GET /validate` | CWE-1333 | nested quantifier regex, exponential on `aaaa...!` | a linear pattern or a length limit before matching |
| `MEST-VULN-NODESEC-DESER` | `POST /restore` | CWE-502 | revives serialized functions with `eval` | `JSON.parse` only, validate the shape |
| `MEST-VULN-NODESEC-HPP` | `GET /transfer` | CWE-235 | the check reads the first `to`, the action the last | reject arrays, validate once and use the validated value |
| `MEST-VULN-NODESEC-REDIRECT` | `GET /go` | CWE-601 | redirects to any `next` | allow-list of paths or hosts |
| `MEST-VULN-NODESEC-BODYLIMIT` | any JSON route (`main.ts`) | CWE-770 | 500 MB JSON body limit, parsed in memory on one thread | keep the 100 KB default, raise per route when needed |

Annotated but without `@id` (no reliable proof over HTTP), still listed by
`./list-intentional.sh`: plaintext passwords in the store (CWE-256), a default
webhook key in source (CWE-798), `!==` on a secret (CWE-208, `POST /webhook`)
and `rejectUnauthorized: false` in `partner.client.ts` (CWE-295).

### What detects them (measured 2026-12-28)

| Flaw | keur | semgrep (auto) | ESLint (forced security plugins) |
|---|---|---|---|
| NoSQL injection | no | no | no |
| Excessive data exposure | no | no | no |
| Command injection | `KEUR-SEC-004` | `detect-child-process` | `detect-child-process`, `no-shell-injection` |
| ReDoS | no | no | `detect-unsafe-regex` |
| Unsafe deserialization (eval) | `SEC-011` | `eval-detected` | `detect-eval-with-expression` |
| Parameter pollution | no | no | no |
| Open redirect | no | no | no |
| Body size limit | no | no | no |
| TLS verification off | `SEC-037`, `SEC-039` | `bypass-tls-verification` | `no-self-signed-certs` |
| Timing attack | no | no | `no-timing-unsafe-compare` |

Five of the ten flaws (NoSQL injection, data exposure, parameter pollution, open
redirect, body limit) are not found by any of the three tools. They are, with the
authored false negatives in the `KEUR-NOTE` of `nodesec.controller.ts`, new rule targets.

## supply-chain-lab (config only, `fixtures/supply-chain-lab`)

A repository that is wrong on purpose: two lockfiles, no release age, no
install-script policy, a literal registry token, `npm install` in CI and in the
Dockerfile, a git dependency, an unmapped private scope, a publish config with
`.npmignore` and no `files`, an old Node, Express without helmet, a workflow
with `pull_request_target`, and more. All values are placeholders and hosts end
in `.invalid`. It is not part of the Nx workspace.

Each flaw names the keur rule that fires on it or the OWASP npm cheat sheet item it
breaks. keur reports the CI, Dockerfile, `.npmrc`, lockfile and wildcard-version
findings (CICD-SEC-010, SCA-022, SCA-052, SCA-055, SCA-063, SCA-073, KEUR-IAC-002 and others).

## Scripts

| Script | Does |
|---|---|
| `./list-intentional.sh [--tsv\|--count\|--expect] [DIR...]` | lists every `INTENTIONAL` flaw with file, line, `@id`, tag and CWE |
| `./verify-markers.sh [DIR]` | keur TP / FN / EXTRA against the `KEUR-EXPECT` markers |
| `./trace-coverage.sh` | per `@id`: exploit test, docs mention and keur detection |

## Running the exploit tests

`npx nx e2e api-e2e` needs a `node_modules` built for your platform. A tree
installed on another platform fails on `esbuild` and `better-sqlite3`. A clean
install in a container works anywhere:

```bash
docker run --rm -v "$PWD:/work" -w /work -e CI=true -e NX_DAEMON=false node:24 \
  sh -c 'corepack enable && pnpm install && npx nx e2e api-e2e --skip-nx-cache'
```

Last run: 16 of 16 tests passed (8 of them the exploits above).
