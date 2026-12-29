# research — flaws taken from the documented antipattern lists

`apps/api/src/app/research/` closes items of keur's research lists that had no
fixture (see [sources.md](./sources.md) and [research-map.md](./research-map.md)).
Routes are under `/api/research` on the Express API (port 3000). Each id below has an
exploit test in `apps/api-e2e/src/research/research.spec.ts`.

> Intentionally insecure. Do not deploy, do not copy.

| Id | Route | Research item | CWE | What is wrong | Fix |
|---|---|---|---|---|---|
| `MEST-VULN-RESEARCH-ORDERBY` | `GET /items?sort=` | nest#39 | CWE-89 | the sort value is concatenated into `ORDER BY`; a `CASE` expression is a yes/no oracle for any query | map the value to a fixed list of columns |
| `MEST-VULN-RESEARCH-ATTACH` | `GET /attach?db=` | sqlite#20 | CWE-73 | `ATTACH DATABASE` on a caller supplied path creates or opens any file the process can reach | never take the path from a request; use fixed, known files |
| `MEST-VULN-RESEARCH-BLANKSECRET` | `POST /session`, `GET /whoami` | nest#44 | CWE-1188 | the signing secret defaults to `''` when the variable is missing, so any session can be forged | fail at start when the secret is missing or short |
| `MEST-VULN-RESEARCH-JWTPII` | `GET /token?user=` | nest#28 | CWE-312 | password hash and a national id (placeholder) sit in the JWT payload | keep only an id in the payload |
| `MEST-VULN-RESEARCH-UNSALTED` | `POST /register` | - | CWE-916 | one round of SHA-256, no salt | a password hash with a salt and a work factor (argon2, scrypt, bcrypt) |

Annotated, no id (not provable over HTTP in this suite):

- `sqlite#28` in `research.controller.ts`: `PRAGMA writable_schema = ON`.
- `apps/help-bot/src/app/dom-sinks.ts`: `innerHTML` (jsts#3), `document.write`
  (jsts#4), `postMessage(data, '*')` (jsts#13), `fetch` without a timeout
  (jsts#12), `@ts-ignore` (jsts#17), non-null assertion (jsts#18), `parseInt`
  without a radix (jsts#20). A DOM sink needs a browser to prove.

## Detectors measured (2026-12-28)

| Flaw | keur | semgrep (auto) | ESLint (forced security plugins) |
|---|---|---|---|
| ORDER BY identifier | `KEUR-SQLI-001` | no | no |
| ATTACH DATABASE path | no | no | no |
| blank secret | no | no | no |
| personal data in a JWT | no | generic API key on the hash literal | no |
| unsalted SHA-256 | no | no | no |
| `innerHTML`, `document.write` | `SEC-041`, `WEB-SEC-014` | no | no |
| `postMessage(data, '*')` | `WEB-SEC-015` | `wildcard-postmessage-configuration` | no |
| `@ts-ignore` | `SEC-011` | no | no |
| `fetch` without timeout, `!` assertion, `parseInt` | no | no | no |

Four of the five exploit-proven flaws are found by none of the three tools; the
`KEUR-NOTE` in each file lists them as authored false negatives, new rule targets.
