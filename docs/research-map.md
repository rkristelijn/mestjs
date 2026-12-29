# Research map: documented antipatterns and where mestjs plants them

Maps items of keur's research lists to the flaw in mestjs that demonstrates
them. `jsts#N` is the JavaScript / TypeScript list, `nest#N` the NestJS list.
Items planted in new code carry their number in an annotation; this page covers
the older code, where adding a tag to each comment would touch many files.

## JavaScript / TypeScript

| Item | Antipattern | Planted at |
|---|---|---|
| jsts#1 | `eval` on user input | `apps/api/src/app/items/items.controller.ts:38`, `nodesec/nodesec.controller.ts` (`revive`) |
| jsts#2 | `child_process.exec` with concatenation | `nodesec/nodesec.controller.ts` (`ping`, MEST-VULN-NODESEC-CMDI) |
| jsts#5 | `JSON.parse` of untrusted input with no try/catch | `nodesec/nodesec.controller.ts` (`restore`, MEST-VULN-NODESEC-DESER) |
| jsts#6 | spread or `Object.assign` of the request body | `items/items.service.ts` (mass assignment, prototype pollution) |
| jsts#8 | `Math.random()` for tokens | `auth/auth.service.ts:42`, `lucky13/lucky13.controller.ts` |
| jsts#9 | `require(variable)` | `lucky13/lucky13.controller.ts:149` |
| jsts#11 | catastrophic regex literal | `nodesec/nodesec.controller.ts` (MEST-VULN-NODESEC-REDOS) |
| jsts#14 | secret as a string literal | `auth/auth.service.ts:21-31` |
| jsts#17 | `any` | `slop/slop.service.ts:112` |
| jsts#50 | `console.log` as the logging strategy, password logged | `auth/auth.service.ts:50` |

## NestJS

| Item | Antipattern | Planted at |
|---|---|---|
| nest#1, nest#2 | no helmet, `X-Powered-By` left on | `apps/api/src/main.ts` |
| nest#5 | `enableCors({ origin: '*' })` | `apps/api/src/main.ts` |
| nest#9 | route without a guard | `nodesec/nodesec.controller.ts`, `insecure/insecure.controller.ts` |
| nest#13 | `ValidationPipe` without `whitelist` | `apps/api/src/main.ts` |
| nest#18, nest#19 | raw document with the password returned | `nodesec/nodesec.controller.ts` (MEST-VULN-NODESEC-OVEREXPOSE) |
| nest#21 | login without throttling | `auth/auth.controller.ts:23` |
| nest#22, nest#27 | hard-coded, short JWT secret | `auth/auth.service.ts:21`, `:67` |
| nest#23 | `jwt.sign` with no `expiresIn` | `auth/auth.service.ts:67` |
| nest#24 | `ignoreExpiration: true` | `auth/auth.service.ts:73` |
| nest#25 | `jwt.verify` without pinned algorithms | `auth/auth.service.ts:73` |
| nest#26 | `jwt.decode()` trusted | `auth/auth.service.ts:79` |
| nest#45 | no request body size limit (500 MB) | `apps/api/src/main.ts` (MEST-VULN-NODESEC-BODYLIMIT) |
| nest#47 | `eval` or `exec` with request-derived input | `items/items.controller.ts`, `nodesec/nodesec.controller.ts` |
| nest#48 | HTTP parameter pollution | `nodesec/nodesec.controller.ts` (MEST-VULN-NODESEC-HPP) |
| nest#54 | ReDoS on user input | `nodesec/nodesec.controller.ts` (MEST-VULN-NODESEC-REDOS) |

Items added later are tagged in their own annotations and listed in
`docs/research.md`.
