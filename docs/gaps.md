# gaps — flaws that established scanners find and keur did not

`apps/api/src/app/gaps/` plants flaws taken from a comparison of keur with the
Node.js scanners semgrep and njsscan. The comparison ran keur on the vulnerable
repos of its evaluation corpus and counted, per scanner rule, the findings in
files where keur reported nothing. Only the concept is borrowed; the keur rules
and the fixtures are written here.

Routes are under `/api/gaps` on the Express API (port 3000). Each id below has an
exploit test in `apps/api-e2e/src/gaps/gaps.spec.ts`.

> Intentionally insecure. Do not deploy, do not copy.

| Id | Route | keur rule | CWE | Borrowed concept | What is wrong | Fix |
|---|---|---|---|---|---|---|
| `MEST-VULN-GAPS-REFLECT` | `GET /echo?q=` | `EX-SEC-020` | CWE-79 | njsscan `express_xss`, semgrep `raw-html-format` | a string body is sent as `text/html`, the query value becomes markup | `res.json`, or escape the value |
| `MEST-VULN-GAPS-SENDFILE` | `GET /file?name=` | `EX-SEC-021` | CWE-22 | semgrep `express-res-sendfile`, njsscan `express_lfr` | `path.join` resolves `../`, so any readable file is served | `sendFile(basename, { root })` |
| `MEST-VULN-GAPS-PROPINJ` | `POST /settings` | `KEUR-NODE-013` | CWE-915 | semgrep `remote-property-injection` | the caller names the property, so `role` can be overwritten | allow-list of keys, or a `Map` |

Two more rules are tested against flaws that live in the research cluster
(`apps/api/src/app/research`): `KEUR-NODE-014` (a secret that falls back to `''`,
`MEST-VULN-RESEARCH-BLANKSECRET`) and `KEUR-NODE-015` (a password hashed with one
round of SHA-2, `MEST-VULN-RESEARCH-UNSALTED`).

## The safe counterparts

`apps/api/src/app/gaps/secure/gaps-secure.ts` holds the correct form of all five
(escaped output, `sendFile` with a root, an allow-listed key, a secret that must
be set, scrypt). It is not wired into the app. It is the false-positive guard:
`./rule-test-gaps.sh` fails when one of the five rules fires there.

Known limit of the property-injection rule: the guard has to sit on the same line
as the assignment (`if (ALLOWED.includes(k)) obj[k] = v;`). keur's line engine
cannot see an early return on a previous line.

## Checking the rules

```bash
./rule-test-gaps.sh        # TP on the planted flaws, FP on gaps/secure
```

The rules are authored in the keur repository (`rules/security`). The script reads
them from the `keur-gaps` worktree by default; set `KEUR_RULES` to test a
promoted copy.

