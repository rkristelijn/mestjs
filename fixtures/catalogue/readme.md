# catalogue fixtures

Static fixture pairs for items of the [check catalogue](../../docs/check-catalogue/readme.md).
Each item `<cid>/` has a `bad/` folder with the flaw and a `safe/` folder with the correct
form, with the same file names. The files are not wired into any app and are never run;
they exist so that keur (and other static scanners) can be measured against them.

> Intentionally insecure. Do not deploy, do not copy.

## How it is measured

`./verify-catalogue.sh` runs keur once over this folder and compares the halves per item:

| Result | Meaning |
|---|---|
| TP | a security rule fires in `bad/` and not in `safe/`: keur detects the item |
| FN | no security rule tells `bad/` from `safe/`: a keur rule to write |
| also in safe | a security rule fires in `safe/` too: either a real property of the small safe fixture (no helmet, no HEALTHCHECK) or a false positive of that rule |

Quality rules (line length, parameter count, docs) are not counted as detection; they are
shown as `other`. Rules that fire on both halves cancel out.

`index.tsv` lists every item: cid, class, CWE, title and `expect`, the rules that must
keep telling bad from safe (`-` for a known FN). `./verify-catalogue.sh --check` fails when
an expected rule no longer does, and reports rules that newly do.

## First batch (2026-12-29)

24 items, chosen from the catalogue items without a known keur rule that are visible in one
file: 10 TP, 14 FN.

Detected (TP): Dockerfile without USER (D09-073), cookie `secure: false` (D06-053), wildcard
versions (D11-041), serve-index (D05-067), X-Powered-By left on (D09-061), EJS raw output
(D03-046), MD5 for a token (D07-025), open redirect from the query (D04-030), SQL by template
interpolation (D01-001), request body as a Mongo filter (D01-023).

Missed (FN, rule candidates): CSP with `'unsafe-inline'` (D09-018), `npm install` instead of
`npm ci` in a Dockerfile (D11-036), an end-of-life Node base image (D12-029), the default
session cookie name (D06-064), a session without a store (D06-067), a lint config without a
security plugin (D10-137), a published package without `files` (D11-114), `.npmrc` without
`ignore-scripts` (D11-053), multer without limits (D10-008), `trust proxy` set to true
(D05-073), `node:vm` as a sandbox (D01-062), personal data in a JWT payload (D08-073), a zod
schema with `.passthrough()` (D02-054), a signature compared with `===` (D07-046).

False positives seen in `safe/`: `KEUR-SECRET-010` flags any committed `.npmrc`, also one
without a token (D11-053); `BE-SEC-025` flags `express.static` with `index: false` (D05-067).
Partial: `SCA-073` catches `*` and `latest`, not `^` ranges (D11-041).

## Adding an item

1. Take a cid from the catalogue, create `<cid>/bad/` and `<cid>/safe/` with the same file
   names. Start code files with `// catalogue <cid>, bad form. INTENTIONAL (<CWE>): <why>.`
   and `// catalogue <cid>, safe form: <what is right>.` (config files cannot carry comments).
2. Add a row to `index.tsv` with `expect` set to `-`.
3. Run `./verify-catalogue.sh <cid>`; for a TP put the rules in `expect`.
