# Coverage per class

1532 canonical items from 2776 extracted rows. Static = pattern or config (a keur rule can do it), flow = needs data flow (SAST), lint = an existing lint rule, review = needs judgement (AI or human), dynamic = needs a running app. An item can count in several columns. No detector = the sources name no existing rule for it (best effort). Fixtures = flaws mestjs plants for the class (FN = keur misses them).

| Class | Name | Items | 2+ sources | Static | Flow | Lint | Review | Dynamic | No detector | Fixtures (FN) |
|---|---|---|---|---|---|---|---|---|---|---|
| [C01](./catalogue-injection.md#c01) | SQL injection | 22 | 9 | 21 | 15 | 0 | 5 | 0 | 7 | 6 (2) |
| [C02](./catalogue-injection.md#c02) | NoSQL injection | 11 | 4 | 8 | 7 | 0 | 2 | 0 | 6 | 1 (1) |
| [C03](./catalogue-injection.md#c03) | OS command injection | 17 | 6 | 13 | 13 | 1 | 2 | 0 | 2 | 1 (0) |
| [C04](./catalogue-injection.md#c04) | Code injection (eval, new Function) | 28 | 10 | 25 | 16 | 6 | 1 | 0 | 2 | 1 (0) |
| [C05](./catalogue-injection.md#c05) | Dynamic require or import of user input | 3 | 1 | 2 | 2 | 2 | 0 | 0 | 1 | 1 (0) |
| [C06](./catalogue-injection.md#c06) | Path traversal and arbitrary file access | 23 | 9 | 17 | 14 | 1 | 5 | 2 | 10 | 4 (1) |
| [C07](./catalogue-injection.md#c07) | Cross-site scripting | 121 | 30 | 101 | 34 | 21 | 14 | 10 | 30 | 6 (0) |
| [C08](./catalogue-injection.md#c08) | Server-side template injection | 4 | 2 | 4 | 4 | 0 | 0 | 0 | 2 | 0 |
| [C09](./catalogue-injection.md#c09) | Prototype pollution | 19 | 7 | 13 | 7 | 2 | 5 | 2 | 9 | 1 (0) |
| [C10](./catalogue-injection.md#c10) | Mass assignment | 17 | 7 | 13 | 8 | 0 | 5 | 0 | 10 | 3 (0) |
| [C11](./catalogue-injection.md#c11) | Unsafe deserialization | 5 | 3 | 4 | 3 | 0 | 3 | 0 | 2 | 1 (0) |
| [C12](./catalogue-injection.md#c12) | Log, header and SSE injection (CRLF) | 15 | 7 | 9 | 10 | 0 | 4 | 3 | 10 | 1 (0) |
| [C13](./catalogue-dos.md#c13) | ReDoS (regular expression denial of service) | 8 | 4 | 7 | 4 | 4 | 0 | 1 | 3 | 1 (1) |
| [C14](./catalogue-injection.md#c14) | HTTP parameter pollution | 3 | 1 | 3 | 1 | 0 | 1 | 1 | 3 | 1 (1) |
| [C15](./catalogue-injection.md#c15) | XML and LDAP injection (XXE, XML bomb) | 12 | 6 | 8 | 8 | 0 | 1 | 3 | 5 | 0 |
| [C20](./catalogue-access.md#c20) | Insecure direct object reference | 18 | 8 | 6 | 8 | 0 | 13 | 6 | 17 | 1 (0) |
| [C21](./catalogue-access.md#c21) | Missing function-level access control | 58 | 17 | 33 | 10 | 2 | 39 | 17 | 51 | 3 (0) |
| [C22](./catalogue-access.md#c22) | Cross-site request forgery | 29 | 9 | 19 | 4 | 1 | 14 | 8 | 21 | 1 (0) |
| [C23](./catalogue-access.md#c23) | Open redirect | 14 | 4 | 8 | 7 | 1 | 5 | 1 | 7 | 2 (1) |
| [C24](./catalogue-access.md#c24) | Server-side request forgery | 39 | 12 | 27 | 19 | 0 | 10 | 3 | 19 | 1 (0) |
| [C25](./catalogue-auth.md#c25) | Session management (fixation, cookie flags, stores) | 32 | 18 | 26 | 6 | 1 | 12 | 16 | 18 | 4 (1) |
| [C26](./catalogue-auth.md#c26) | JWT and token misuse | 35 | 15 | 31 | 5 | 1 | 15 | 2 | 19 | 4 (1) |
| [C27](./catalogue-auth.md#c27) | Brute force, rate limiting and user enumeration | 50 | 19 | 33 | 9 | 0 | 26 | 15 | 43 | 1 (0) |
| [C28](./catalogue-crypto.md#c28) | Weak password storage | 16 | 12 | 15 | 6 | 0 | 6 | 0 | 12 | 4 (1) |
| [C29](./catalogue-crypto.md#c29) | Insecure randomness | 8 | 5 | 8 | 4 | 2 | 1 | 1 | 3 | 1 (0) |
| [C30](./catalogue-crypto.md#c30) | Weak cryptographic algorithm or mode | 21 | 11 | 19 | 3 | 0 | 4 | 3 | 9 | 1 (1) |
| [C31](./catalogue-crypto.md#c31) | Timing attack on secret comparison | 3 | 2 | 2 | 2 | 1 | 2 | 1 | 2 | 1 (1) |
| [C32](./catalogue-data.md#c32) | Sensitive data exposure (cleartext, PII, token in URL) | 53 | 17 | 40 | 8 | 3 | 24 | 10 | 42 | 3 (1) |
| [C33](./catalogue-data.md#c33) | Hardcoded secrets and committed credentials | 44 | 14 | 41 | 4 | 0 | 7 | 2 | 20 | 6 (1) |
| [C34](./catalogue-data.md#c34) | Sensitive data in logs | 9 | 2 | 9 | 4 | 0 | 0 | 1 | 6 | 3 (0) |
| [C35](./catalogue-config.md#c35) | Verbose errors and information disclosure | 28 | 9 | 22 | 2 | 2 | 4 | 17 | 16 | 2 (0) |
| [C40](./catalogue-config.md#c40) | Missing security headers (helmet, CSP, HSTS) | 70 | 35 | 55 | 1 | 0 | 7 | 54 | 39 | 5 (0) |
| [C41](./catalogue-config.md#c41) | CORS misconfiguration | 21 | 7 | 21 | 3 | 1 | 3 | 9 | 7 | 2 (0) |
| [C42](./catalogue-crypto.md#c42) | TLS certificate verification disabled | 12 | 2 | 12 | 0 | 0 | 0 | 1 | 4 | 2 (0) |
| [C43](./catalogue-dos.md#c43) | Resource exhaustion, request limits and event loop | 46 | 17 | 38 | 5 | 1 | 17 | 6 | 33 | 4 (2) |
| [C44](./catalogue-config.md#c44) | Race conditions and file permissions | 8 | 3 | 6 | 2 | 0 | 3 | 1 | 5 | 2 (0) |
| [C45](./catalogue-config.md#c45) | Unnecessary routes and attack surface | 27 | 12 | 24 | 0 | 0 | 9 | 10 | 23 | 0 |
| [C46](./catalogue-config.md#c46) | Container and image hardening | 24 | 8 | 24 | 0 | 1 | 2 | 0 | 22 | 2 (0) |
| [C47](./catalogue-config.md#c47) | postMessage without origin validation | 6 | 2 | 5 | 4 | 2 | 0 | 0 | 2 | 2 (0) |
| [C48](./catalogue-quality.md#c48) | Error handling (unhandled, swallowed, floating promises) | 26 | 9 | 19 | 2 | 9 | 7 | 1 | 12 | 3 (2) |
| [C49](./catalogue-config.md#c49) | Node.js permission model and runtime least privilege | 4 | 1 | 4 | 0 | 0 | 1 | 0 | 4 | 0 |
| [C50](./catalogue-data.md#c50) | Security logging and monitoring | 14 | 6 | 8 | 0 | 0 | 8 | 2 | 12 | 0 |
| [C60](./catalogue-supply-chain.md#c60) | Known vulnerable dependencies | 33 | 9 | 12 | 0 | 0 | 4 | 1 | 23 | 0 |
| [C61](./catalogue-supply-chain.md#c61) | Lockfile and reproducible installs | 19 | 6 | 17 | 0 | 0 | 2 | 1 | 10 | 3 (1) |
| [C62](./catalogue-supply-chain.md#c62) | Malicious packages and install scripts | 38 | 8 | 29 | 1 | 0 | 6 | 3 | 30 | 4 (2) |
| [C63](./catalogue-supply-chain.md#c63) | Dependency confusion and registry scoping | 9 | 3 | 8 | 0 | 0 | 0 | 0 | 5 | 1 (0) |
| [C64](./catalogue-supply-chain.md#c64) | Typosquatting, slopsquatting and release age | 14 | 6 | 8 | 0 | 0 | 2 | 0 | 11 | 1 (1) |
| [C65](./catalogue-supply-chain.md#c65) | Package manager credentials and publishing hygiene | 22 | 4 | 12 | 0 | 0 | 0 | 3 | 19 | 2 (1) |
| [C66](./catalogue-supply-chain.md#c66) | SBOM, provenance and signing | 19 | 6 | 13 | 1 | 0 | 1 | 5 | 18 | 0 |
| [C67](./catalogue-supply-chain.md#c67) | End-of-life, deprecated and unsupported components | 17 | 5 | 14 | 0 | 3 | 1 | 0 | 7 | 2 (2) |
| [C68](./catalogue-supply-chain.md#c68) | Git and tarball dependencies | 5 | 2 | 4 | 0 | 0 | 0 | 0 | 4 | 1 (1) |
| [C71](./catalogue-injection.md#c71) | Input validation at trust boundaries | 62 | 15 | 39 | 17 | 7 | 29 | 8 | 44 | 1 (0) |
| [C72](./catalogue-data.md#c72) | Secrets exposed to the client bundle | 14 | 5 | 10 | 3 | 0 | 5 | 3 | 8 | 2 (1) |
| [C73](./catalogue-quality.md#c73) | Type safety and strict mode (any, ts-ignore, casts) | 56 | 12 | 33 | 1 | 25 | 6 | 1 | 23 | 5 (3) |
| [C74](./catalogue-quality.md#c74) | Runtime and version drift | 26 | 1 | 23 | 0 | 0 | 6 | 1 | 25 | 0 |
| [C75](./catalogue-quality.md#c75) | Static analysis and security linting in place | 18 | 4 | 16 | 0 | 5 | 2 | 1 | 17 | 0 |
| [C76](./catalogue-access.md#c76) | Framework authorization bypass via path normalization | 10 | 2 | 8 | 2 | 0 | 5 | 1 | 6 | 1 (0) |
| [C77](./catalogue-supply-chain.md#c77) | CI/CD pipeline security | 35 | 5 | 24 | 0 | 1 | 3 | 1 | 28 | 1 (0) |
| [C78](./catalogue-config.md#c78) | Electron and desktop shell hardening | 8 | 1 | 8 | 0 | 1 | 0 | 0 | 0 | 0 |
| [C79](./catalogue-config.md#c79) | API specification security (OpenAPI) | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 0 |
| [C80](./catalogue-config.md#c80) | Cloud and host privilege (IAM wildcards, become) | 10 | 2 | 10 | 0 | 0 | 5 | 1 | 7 | 0 |
| [C81](./catalogue-config.md#c81) | Browser link and frame hygiene | 14 | 3 | 13 | 0 | 3 | 1 | 4 | 5 | 0 |
| [C82](./catalogue-supply-chain.md#c82) | Source integrity (Trojan Source, invisible characters) | 2 | 1 | 2 | 0 | 2 | 0 | 0 | 0 | 0 |
| [C83](./catalogue-quality.md#c83) | Security policy and project hygiene | 11 | 4 | 4 | 0 | 0 | 2 | 1 | 10 | 0 |
| [C84](./catalogue-dos.md#c84) | GraphQL hardening (depth, cost, introspection) | 8 | 3 | 7 | 0 | 0 | 2 | 2 | 8 | 0 |
| [NEW](./catalogue-new.md#new) | Not yet in the class list | 58 | 1 | 51 | 7 | 7 | 4 | 1 | 27 | 0 |

Classes with catalogue items and no mestjs fixture (16): C08, C15, C45, C49, C50, C60, C66, C74, C75, C78, C79, C80, C81, C82, C83, C84.
