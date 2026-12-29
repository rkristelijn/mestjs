# Check catalogue: TypeScript, Node.js, npm, React, Next.js, NestJS, Express

What can be wrong in a codebase on this stack, and how it can be detected. 1532 items, grouped by class, one page per class group. Each item: what is checked, the technology, the detection method, the concrete shape to match, the detectors that already exist, and its sources (`[n]`, see [sources.md](./sources.md)). Items confirmed by more sources come first within a class.

## [injection](./catalogue-injection.md) (362)

- [C01 SQL injection](./catalogue-injection.md#c01) (22)
- [C02 NoSQL injection](./catalogue-injection.md#c02) (11)
- [C03 OS command injection](./catalogue-injection.md#c03) (17)
- [C04 Code injection (eval, new Function)](./catalogue-injection.md#c04) (28)
- [C05 Dynamic require or import of user input](./catalogue-injection.md#c05) (3)
- [C06 Path traversal and arbitrary file access](./catalogue-injection.md#c06) (23)
- [C07 Cross-site scripting](./catalogue-injection.md#c07) (121)
- [C08 Server-side template injection](./catalogue-injection.md#c08) (4)
- [C09 Prototype pollution](./catalogue-injection.md#c09) (19)
- [C10 Mass assignment](./catalogue-injection.md#c10) (17)
- [C11 Unsafe deserialization](./catalogue-injection.md#c11) (5)
- [C12 Log, header and SSE injection (CRLF)](./catalogue-injection.md#c12) (15)
- [C14 HTTP parameter pollution](./catalogue-injection.md#c14) (3)
- [C15 XML and LDAP injection (XXE, XML bomb)](./catalogue-injection.md#c15) (12)
- [C71 Input validation at trust boundaries](./catalogue-injection.md#c71) (62)

## [dos](./catalogue-dos.md) (62)

- [C13 ReDoS (regular expression denial of service)](./catalogue-dos.md#c13) (8)
- [C43 Resource exhaustion, request limits and event loop](./catalogue-dos.md#c43) (46)
- [C84 GraphQL hardening (depth, cost, introspection)](./catalogue-dos.md#c84) (8)

## [access](./catalogue-access.md) (168)

- [C20 Insecure direct object reference](./catalogue-access.md#c20) (18)
- [C21 Missing function-level access control](./catalogue-access.md#c21) (58)
- [C22 Cross-site request forgery](./catalogue-access.md#c22) (29)
- [C23 Open redirect](./catalogue-access.md#c23) (14)
- [C24 Server-side request forgery](./catalogue-access.md#c24) (39)
- [C76 Framework authorization bypass via path normalization](./catalogue-access.md#c76) (10)

## [auth](./catalogue-auth.md) (117)

- [C25 Session management (fixation, cookie flags, stores)](./catalogue-auth.md#c25) (32)
- [C26 JWT and token misuse](./catalogue-auth.md#c26) (35)
- [C27 Brute force, rate limiting and user enumeration](./catalogue-auth.md#c27) (50)

## [crypto](./catalogue-crypto.md) (60)

- [C28 Weak password storage](./catalogue-crypto.md#c28) (16)
- [C29 Insecure randomness](./catalogue-crypto.md#c29) (8)
- [C30 Weak cryptographic algorithm or mode](./catalogue-crypto.md#c30) (21)
- [C31 Timing attack on secret comparison](./catalogue-crypto.md#c31) (3)
- [C42 TLS certificate verification disabled](./catalogue-crypto.md#c42) (12)

## [data](./catalogue-data.md) (134)

- [C32 Sensitive data exposure (cleartext, PII, token in URL)](./catalogue-data.md#c32) (53)
- [C33 Hardcoded secrets and committed credentials](./catalogue-data.md#c33) (44)
- [C34 Sensitive data in logs](./catalogue-data.md#c34) (9)
- [C50 Security logging and monitoring](./catalogue-data.md#c50) (14)
- [C72 Secrets exposed to the client bundle](./catalogue-data.md#c72) (14)

## [config](./catalogue-config.md) (221)

- [C35 Verbose errors and information disclosure](./catalogue-config.md#c35) (28)
- [C40 Missing security headers (helmet, CSP, HSTS)](./catalogue-config.md#c40) (70)
- [C41 CORS misconfiguration](./catalogue-config.md#c41) (21)
- [C44 Race conditions and file permissions](./catalogue-config.md#c44) (8)
- [C45 Unnecessary routes and attack surface](./catalogue-config.md#c45) (27)
- [C46 Container and image hardening](./catalogue-config.md#c46) (24)
- [C47 postMessage without origin validation](./catalogue-config.md#c47) (6)
- [C49 Node.js permission model and runtime least privilege](./catalogue-config.md#c49) (4)
- [C78 Electron and desktop shell hardening](./catalogue-config.md#c78) (8)
- [C79 API specification security (OpenAPI)](./catalogue-config.md#c79) (1)
- [C80 Cloud and host privilege (IAM wildcards, become)](./catalogue-config.md#c80) (10)
- [C81 Browser link and frame hygiene](./catalogue-config.md#c81) (14)

## [quality](./catalogue-quality.md) (137)

- [C48 Error handling (unhandled, swallowed, floating promises)](./catalogue-quality.md#c48) (26)
- [C73 Type safety and strict mode (any, ts-ignore, casts)](./catalogue-quality.md#c73) (56)
- [C74 Runtime and version drift](./catalogue-quality.md#c74) (26)
- [C75 Static analysis and security linting in place](./catalogue-quality.md#c75) (18)
- [C83 Security policy and project hygiene](./catalogue-quality.md#c83) (11)

## [supply-chain](./catalogue-supply-chain.md) (213)

- [C60 Known vulnerable dependencies](./catalogue-supply-chain.md#c60) (33)
- [C61 Lockfile and reproducible installs](./catalogue-supply-chain.md#c61) (19)
- [C62 Malicious packages and install scripts](./catalogue-supply-chain.md#c62) (38)
- [C63 Dependency confusion and registry scoping](./catalogue-supply-chain.md#c63) (9)
- [C64 Typosquatting, slopsquatting and release age](./catalogue-supply-chain.md#c64) (14)
- [C65 Package manager credentials and publishing hygiene](./catalogue-supply-chain.md#c65) (22)
- [C66 SBOM, provenance and signing](./catalogue-supply-chain.md#c66) (19)
- [C67 End-of-life, deprecated and unsupported components](./catalogue-supply-chain.md#c67) (17)
- [C68 Git and tarball dependencies](./catalogue-supply-chain.md#c68) (5)
- [C77 CI/CD pipeline security](./catalogue-supply-chain.md#c77) (35)
- [C82 Source integrity (Trojan Source, invisible characters)](./catalogue-supply-chain.md#c82) (2)

## [new](./catalogue-new.md) (58)

- [NEW Not yet in the class list](./catalogue-new.md#new) (58)
