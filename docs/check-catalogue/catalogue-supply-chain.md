# Check catalogue: supply-chain

[Index](./catalogue.md). Sources: [sources.md](./sources.md).

<a id="c60"></a>
## C60 Known vulnerable dependencies (CWE-1395, OWASP A06)

- **D11-001** Direct and transitive dependencies are scanned against published advisories continuously, and findings and outdated packages are reviewed.  
  Tech: node,js,ts,npm,pnpm,yarn. Method: dependency + process. Detect: npm audit, pnpm audit, yarn npm audit, osv-scanner --lockfile, Snyk, retire.js, Dependency-Check, cve-lite-cli over package-lock.json / pnpm-lock.yaml / yarn.lock; scheduled CI job; npm outdated; osv-scanner.toml IgnoredVulns needs id, reason, ignoreUntil; SBOM snapshots with Dependency-Track  
  Existing: typescript-audit component; typescript-audit; npm audit; osv-scanner; keur dependency audit rules. Sources: [1](./sources.md#s1) [4](./sources.md#s4) [6](./sources.md#s6) [9](./sources.md#s9) [12](./sources.md#s12) [17](./sources.md#s17)
- **D11-006** Automated dependency and security update pull requests are enabled, with monitoring of advisories.  
  Tech: npm,ci. Method: config + process + dependency. Detect: .github/dependabot.yml (package-ecosystem npm and docker, cooldown), renovate.json / renovate.json5 / .renovaterc / package.json renovate key with osvVulnerabilityAlerts true, GitLab dependency scanning include; scheduled npm audit; npm prune; vulnerable range pinned in package.json  
  Existing: keur dependency rules. Sources: [1](./sources.md#s1) [4](./sources.md#s4) [16](./sources.md#s16) [17](./sources.md#s17) [18](./sources.md#s18) [45](./sources.md#s45)
- **D11-003** The CI audit step fails the build above a severity threshold and the failure cannot be masked or bypassed.  
  Tech: npm,ci. Method: config + dependency + process. Detect: npm audit --audit-level=high, pnpm audit --prod, yarn npm audit, osv-scanner, snyk test in scripts.test; flag \|\| true, allow_failure, continue-on-error, npm audit --no-package-lock, npm audit fix --force; --audit-level set too high; allowlist without expiry; Nx target or better-npm-audit  
  Existing: keur CICD-018 (npm ci only). Sources: [1](./sources.md#s1) [13](./sources.md#s13) [19](./sources.md#s19) [34](./sources.md#s34)
- **D11-004** CI runs some audit command at all, and someone acts on its result.  
  Tech: node,npm,pnpm,yarn,express,ci. Method: config + process + dependency. Detect: npm audit, pnpm audit, yarn npm audit --recursive, bun audit, deno audit, npm audit signatures, osv-scanner in the pipeline; advisories for express and middleware watched  
  Existing: none. Sources: [10](./sources.md#s10) [15](./sources.md#s15) [21](./sources.md#s21)
- **D11-010** A vulnerable transitive version that cannot be bumped is forced with an override in the root manifest, and override replacements are reviewed.  
  Tech: npm,pnpm,yarn. Method: config + review. Detect: package.json overrides (npm, bun), resolutions (yarn, bun), pnpm.overrides in package.json or pnpm-workspace.yaml; override values using npm:other-package, file:, git+ URLs; overrides pinning a vulnerable range; override without comment  
  Existing: none. Sources: [1](./sources.md#s1) [15](./sources.md#s15) [19](./sources.md#s19)
- **D11-015** Front-end libraries, including vendored copies, CDN scripts and built bundles, are inventoried and kept free of known advisories.  
  Tech: js,react,next,web,npm,pnpm,yarn. Method: dependency + pattern. Detect: retire.js (npx retire) on public/js, vendor dirs, built bundle and script tags; public/js/jquery-*.min.js; CDN URLs with old jQuery, lodash, moment; npm audit on the frontend lockfile; dependency-check  
  Existing: none. Sources: [1](./sources.md#s1) [4](./sources.md#s4) [15](./sources.md#s15)
- **D11-014** Candidate projects and their transitive tree are assessed for security posture (Scorecard, deps.dev, advisories, response process) before use.  
  Tech: npm. Method: dependency metadata + dependency. Detect: deps.dev OpenSSF Scorecard score; deps.dev transitive list; npm audit result; SECURITY.md in repo; branch protection; advisories on current version  
  Existing: none. Sources: [16](./sources.md#s16) [18](./sources.md#s18)
- **D11-016** Container images and hosts are scanned for vulnerabilities, secrets and misconfiguration in CI and kept patched.  
  Tech: docker,node,ci. Method: config + process + external. Detect: trivy image --exit-code 1 --severity HIGH,CRITICAL, trivy config, grype, snyk container test, docker scout cves; gitleaks or trufflehog on image layers; automatic OS patching  
  Existing: none. Sources: [1](./sources.md#s1) [9](./sources.md#s9)
- **D11-028** Frameworks and adapters that bundle the RSC packages are on patched releases even when the app defines no Server Function.  
  Tech: next,react,cloudflare,npm. Method: dependency. Detect: next, react-router unstable RSC, waku, @parcel/rsc, @vitejs/plugin-rsc, rwsdk, react-server-dom-*, @opennextjs/cloudflare versions against advisories; Worker bundling the standalone Next.js server  
  Existing: none. Sources: [24](./sources.md#s24) [29](./sources.md#s29)
- **D11-002** A dependency inventory (SBOM or lockfile) exists and components stay within the allowed update time frames.  
  Tech: node,npm,pnpm,yarn,ci. Method: dependency + process. Detect: CI step generating CycloneDX or SPDX SBOM (cyclonedx-npm, syft); missing lockfile; npm audit / pnpm audit / osv-scanner findings high or critical  
  Existing: typescript-audit. Sources: [2](./sources.md#s2)
- **D11-005** Audit suppressions cover one advisory id only, carry a reason and expire.  
  Tech: npm. Method: config + review. Detect: .nsprc, audit-ci.jsonc allowlist, .snyk ignore, osv-scanner.toml IgnoredVulns: broad package ignore, no reason, no expiry  
  Existing: none. Sources: [1](./sources.md#s1)
- **D11-007** A vulnerable dependency is fixed by updating to the patched version and re-running tests.  
  Tech: npm. Method: dependency. Detect: npm audit --json, osv-scanner --lockfile against GHSA/OSV; fixedIn version available means flag as fixable  
  Existing: none. Sources: [1](./sources.md#s1)
- **D11-008** Findings are prioritised by known exploitation (CISA KEV), EPSS and reachability, not by CVSS alone.  
  Tech: npm. Method: dependency + process. Detect: advisory with KEV entry or high EPSS raised in priority; reachability analysis recorded in a triage file  
  Existing: none. Sources: [1](./sources.md#s1)
- **D11-009** VEX not-affected claims are authenticated and justified before they suppress a finding.  
  Tech: npm. Method: review. Detect: CycloneDX vulnerabilities[].analysis.state not_affected with justification and signed issuer  
  Existing: none. Sources: [1](./sources.md#s1)
- **D11-011** A metavulnerable chain to the root is resolved by a manual update, and audit fix --force is reviewed because it changes major versions.  
  Tech: npm. Method: review. Detect: npm audit --json vulnerabilities[].via with string entries; fixAvailable.isSemVerMajor true  
  Existing: none. Sources: [19](./sources.md#s19)
- **D11-012** The path from the root to a vulnerable or suspicious package is traced to find the direct dependency to change.  
  Tech: npm. Method: dynamic. Detect: npm explain <pkg>; npm ls <pkg> --all; npm ls --omit=dev --json  
  Existing: none. Sources: [19](./sources.md#s19)
- **D11-013** A private registry or proxy supports the bulk advisory endpoint so audits do not silently succeed with no data.  
  Tech: npm. Method: external + config. Detect: POST /-/npm/v1/security/advisories/bulk answers; npm audit against Artifactory, Verdaccio or Nexus returns advisories, not an error  
  Existing: none. Sources: [19](./sources.md#s19)
- **D11-017** HTML sanitizer packages are patched regularly because browser changes produce bypasses.  
  Tech: js,ts,npm. Method: dependency. Detect: dompurify, isomorphic-dompurify, sanitize-html, xss versus advisories; regex based custom sanitizers  
  Existing: none. Sources: [1](./sources.md#s1)
- **D11-018** Database drivers and ODMs are kept patched.  
  Tech: node,npm. Method: dependency. Detect: mongodb, mongoose, mongoose-* advisories in package-lock.json / pnpm-lock.yaml  
  Existing: npm audit; osv-scanner. Sources: [1](./sources.md#s1)
- **D11-019** Deserialization libraries are on versions without known advisories.  
  Tech: node,ts,npm. Method: dependency. Detect: node-serialize (any version), js-yaml < 3.13.1 or < 4, serialize-javascript < 3.1.0, yaml, xml2js in lockfile  
  Existing: npm audit; osv-scanner. Sources: [1](./sources.md#s1)
- **D11-020** Upload and image libraries are current.  
  Tech: node,npm. Method: dependency. Detect: multer < 1.4.4-lts.1 / < 2.0.0, formidable < 3, busboy, sharp, adm-zip advisories in lockfile  
  Existing: npm audit; osv-scanner. Sources: [1](./sources.md#s1)
- **D11-021** Authorization and authentication libraries are free of known advisories, since flaws there bypass the app's own checks.  
  Tech: npm,node. Method: dependency. Detect: npm audit or lockfile versus advisories for casl, accesscontrol, @nestjs/passport, passport, express-jwt, next-auth  
  Existing: none. Sources: [1](./sources.md#s1)
- **D11-022** express and path-to-regexp are on patched versions because ReDoS fixes ship in the routing library.  
  Tech: express. Method: dependency. Detect: path-to-regexp affected by CVE-2024-45296 and later (0.1.x below 0.1.10, 8.x below 8.0.0 fixes); express 4 below 4.20.0  
  Existing: none. Sources: [21g](./sources.md#s21g)
- **D11-023** NestJS packages and class-validator with known CVEs are updated.  
  Tech: nest,npm. Method: dependency. Detect: @nestjs/* and class-validator versions in lockfile against advisories  
  Existing: typescript-hardening H9 (deprecated only); npm audit in CI. Sources: [47](./sources.md#s47)
- **D11-024** @nestjs/core versions with the StreamableFile information exposure (CVE-2023-26108) are upgraded.  
  Tech: nest,npm. Method: dependency + pattern. Detect: @nestjs/core in lockfile below the fix; handlers returning new StreamableFile(...)  
  Existing: none. Sources: [49](./sources.md#s49)
- **D11-025** Known vulnerable direct packages are detected in the manifest or lockfile.  
  Tech: npm. Method: dependency. Detect: mongoose (buffer exposure), st (directory traversal), ms (ReDoS), marked (XSS) at advisory versions (GHSA, Snyk)  
  Existing: keur dependency rules; npm audit. Sources: [44](./sources.md#s44)
- **D11-026** Next.js versions affected by the x-middleware-subrequest bypass (CVE-2025-29927) are upgraded.  
  Tech: next,npm. Method: dependency + pattern. Detect: next below 15.2.3, 14.2.25, 13.5.9, 12.3.5; header name x-middleware-subrequest in code or proxy config  
  Existing: keur NJS-SEC-010 (header string only). Sources: [47](./sources.md#s47)
- **D11-027** react-server-dom-webpack, -parcel and -turbopack are not on the vulnerable 19.0.0, 19.1.0, 19.1.1 or 19.2.0 releases (CVE-2025-55182, unauthenticated RCE).  
  Tech: react,next,npm. Method: dependency. Detect: lockfile entries react-server-dom-webpack, -parcel, -turbopack below 19.0.1 / 19.1.2 / 19.2.1; react and react-dom of the same lines  
  Existing: none. Sources: [24](./sources.md#s24)
- **D11-029** Next.js is on a patched line release and not on a 14.3 canary.  
  Tech: next,npm. Method: dependency. Detect: next below 14.2.35, 15.0.8, 15.1.12, 15.2.9, 15.3.9, 15.4.11, 15.5.10, 16.0.11, 16.1.5 for its line; next@14.3.0-canary.77 or later  
  Existing: none. Sources: [24](./sources.md#s24)
- **D11-030** Patched versions also cover the follow-up DoS and source exposure advisories, so the first fix version alone may not be enough.  
  Tech: react,next,npm. Method: dependency. Detect: re-run audit for react-server-dom-* and next against CVE-2025-55184, CVE-2025-67779, CVE-2026-23864, CVE-2025-55183; do not pin to the first fixed number  
  Existing: none. Sources: [24](./sources.md#s24)
- **D11-031** A hosting provider or WAF mitigation for the RSC flaw is temporary and the dependency is still upgraded.  
  Tech: react,next,web. Method: process. Detect: evidence of an upgrade ticket or CI audit gate beyond a WAF rule  
  Existing: none. Sources: [24](./sources.md#s24)
- **D11-032** TypeScript and @types packages belong in devDependencies so they do not enlarge the production install.  
  Tech: ts,npm. Method: dependency metadata + config. Detect: package.json dependencies containing typescript or @types/*  
  Existing: none. Sources: [33](./sources.md#s33)
- **D11-033** Importing undeclared transitive packages hides phantom dependencies from audits.  
  Tech: node,npm. Method: config. Detect: Nx enforce-module-boundaries banTransitiveDependencies not true  
  Existing: none. Sources: [47](./sources.md#s47)

<a id="c61"></a>
## C61 Lockfile and reproducible installs (CWE-829, OWASP A08)

- **D11-036** Automated installs in CI and image builds use the strict lockfile form so lockfile and package.json mismatches fail.  
  Tech: npm,pnpm,yarn,node,ci. Method: config + pattern. Detect: npm ci; yarn install --frozen-lockfile (classic) or --immutable --immutable-cache (berry); pnpm install --frozen-lockfile (flag --no-frozen-lockfile); bun install --frozen-lockfile; deno install --frozen, deno.json lock.frozen; npm install in CI yml, Dockerfile, scripts; lockfile older than package.json  
  Existing: hardening H1, H50; hardening H50 (local branch); H1. Sources: [1](./sources.md#s1) [9](./sources.md#s9) [10](./sources.md#s10) [14](./sources.md#s14) [15](./sources.md#s15) [20](./sources.md#s20)
- **D11-041** Direct dependencies are saved with exact versions, and floating specifiers or stale lockfiles for critical packages are avoided.  
  Tech: node,npm,pnpm,yarn. Method: config + pattern + dependency. Detect: .npmrc save-exact=true; yarn defaultSemverRangePrefix: ""; bunfig.toml [install] exact = true; package.json using ^, ~, *, latest, x, empty string, git/URL/tag specifiers; vendored library copies under src/; lockfile older than manifest  
  Existing: H1; typescript-hardening H1. Sources: [10](./sources.md#s10) [13](./sources.md#s13) [15](./sources.md#s15) [16](./sources.md#s16) [34](./sources.md#s34)
- **D11-034** A lockfile of the package manager in use is committed next to package.json and in each workspace app.  
  Tech: npm,pnpm,yarn. Method: config. Detect: package-lock.json, npm-shrinkwrap.json, pnpm-lock.yaml, yarn.lock, bun.lock, deno.lock tracked in git and not in .gitignore; one lockfile per package root; no lockfile means flag  
  Existing: hardening H50 (local branch); keur lockfile rule (if any). Sources: [1](./sources.md#s1) [6](./sources.md#s6) [14](./sources.md#s14) [18](./sources.md#s18)
- **D11-044** Lockfile entries resolve only to trusted registry hosts over https and carry integrity hashes; lockfile changes are reviewed.  
  Tech: node,npm,yarn,pnpm. Method: config + dependency. Detect: lockfile-lint --allowed-hosts npm --validate-https --validate-integrity --validate-package-names; package-lock.json packages[*].resolved host other than registry.npmjs.org or the company registry; git+ssh, git://, http:, gist URLs; missing integrity  
  Existing: H36. Sources: [10](./sources.md#s10) [12](./sources.md#s12) [14](./sources.md#s14) [18](./sources.md#s18)
- **D11-038** CI and privileged environments run only npm commands that treat the lockfile as read-only; npm install can rewrite it.  
  Tech: npm,ci. Method: pattern. Detect: allowed: npm ci, npm install-ci-test; flagged: npm install, npm i, npm install -g, npm update, npm install-test, npm install --no-save, npm exec, npx, npm pkg set, npm set-script in CI yml, Dockerfile, release scripts; --production or NODE_ENV=production omits devDependencies; --install-links  
  Existing: hardening H50 (local branch). Sources: [18](./sources.md#s18) [19](./sources.md#s19)
- **D11-048** Install and build configuration does not fetch dependencies or updates over plain http, ftp or with TLS checks off.  
  Tech: js,ts,node,npm,ci. Method: pattern + config. Detect: package.json dependency or script URL "http://host/pkg.tgz"; .npmrc registry= with http://; strict-ssl=false; lockfile resolved URLs with http://; gem or maven sources using http://  
  Existing: codeql js/insecure-dependency. Sources: [7](./sources.md#s7) [39](./sources.md#s39)
- **D11-035** pnpm-lock.yaml is committed and scanners read both documents of the two-document lockfile.  
  Tech: pnpm. Method: config + review. Detect: SCA or SBOM tool that parses only the first YAML document reports zero dependencies without failing; check the dependency count is nonzero  
  Existing: none. Sources: [20](./sources.md#s20)
- **D11-037** npm ci runs with the same tree-shaping flags as the lockfile was built with, and package-lock.json exists and matches package.json.  
  Tech: npm,ci. Method: config + pattern. Detect: --legacy-peer-deps or --install-links also set in committed .npmrc (legacy-peer-deps=true); CI using npm install instead of npm ci  
  Existing: hardening H50 (local branch). Sources: [19](./sources.md#s19)
- **D11-039** Build scripts install packages from lockfiles and exact versions, not floating installs.  
  Tech: npm,pnpm,yarn,ci. Method: pattern. Detect: npm install <pkg>, npm install -g <pkg> without @version, pip install without hashes, curl\|sh, yarn install without --frozen-lockfile in Dockerfile RUN and shell scripts  
  Existing: none. Sources: [17](./sources.md#s17)
- **D11-040** The image installs deterministically from the lockfile with devDependencies omitted.  
  Tech: docker,npm. Method: config + pattern. Detect: RUN npm install (flag) versus RUN npm ci --omit=dev (also --only=production on old npm); yarn install --production --frozen-lockfile; pnpm install --prod --frozen-lockfile  
  Existing: none. Sources: [1](./sources.md#s1)
- **D11-042** Floating or latest ranges on nx and @nx plugins pull a maliciously republished version automatically.  
  Tech: node,npm. Method: pattern + dependency. Detect: ^, ~, latest or * version for nx and @nx/* in package.json  
  Existing: keur SCA-073 (wildcard only); typescript-hardening H44 (known bad versions). Sources: [47](./sources.md#s47)
- **D11-043** Scripts, plugins and libraries come from trusted sources with integrity verification.  
  Tech: node,react,npm,web. Method: pattern + config. Detect: <script src> to CDN without integrity attribute; npm packages from git URLs or tarballs; lockfile without integrity hashes; registry other than official; ^ or latest in production dependencies  
  Existing: typescript-hardening lockfile checks. Sources: [4](./sources.md#s4)
- **D11-045** Lockfile integrity hashes use sha512 and not sha1.  
  Tech: node,npm. Method: dependency. Detect: integrity fields starting with sha1- in package-lock.json  
  Existing: none. Sources: [12](./sources.md#s12)
- **D11-046** The lockfile is lockfileVersion 3, and every registry entry has resolved and integrity.  
  Tech: npm. Method: config. Detect: package-lock.json lockfileVersion 1 or missing means old npm; packages[*].resolved with git+ URLs or link: true; sha1 integrity  
  Existing: none. Sources: [19](./sources.md#s19)
- **D11-047** Lockfile validation runs in CI or as a package.json hook before installs.  
  Tech: npm,yarn,ci. Method: config. Detect: package.json scripts "lint:lockfile": "lockfile-lint ..." and "preinstall"; CI job step  
  Existing: none. Sources: [14](./sources.md#s14)
- **D11-049** A published library or CLI does not ship npm-shrinkwrap.json and uses semver ranges, unless a standalone CLI takes responsibility for rapid updates.  
  Tech: npm. Method: config + review. Detect: npm-shrinkwrap.json in repo root or in files list of a library (main, exports, types) or a CLI with bin entry; ^ or ~ ranges with minimum supported version; Dependabot or Renovate active  
  Existing: none. Sources: [18](./sources.md#s18)
- **D11-050** npm-shrinkwrap.json files are renamed to package-lock.json, and publishers needing a fixed tree use bundleDependencies.  
  Tech: npm. Method: config. Detect: npm-shrinkwrap.json in repo root; ignored by npm 12 when found inside a dependency tarball  
  Existing: none. Sources: [19](./sources.md#s19)
- **D11-051** Dependencies are not vendored into the repository without tooling.  
  Tech: npm. Method: pattern. Detect: committed node_modules/, vendor/ copies of packages, .yarn/cache committed without Yarn zero-install policy  
  Existing: none. Sources: [18](./sources.md#s18)
- **D11-052** node_modules is not edited by hand, since edits desync the hidden lockfile.  
  Tech: npm. Method: dynamic. Detect: compare node_modules/.package-lock.json with package-lock.json; npm ls reports extraneous or invalid; npm ci rebuilds from scratch  
  Existing: none. Sources: [19](./sources.md#s19)

<a id="c62"></a>
## C62 Malicious packages and install scripts (CWE-506, OWASP A08)

- **D11-053** Lifecycle scripts of dependencies are disabled by default in project and user config.  
  Tech: npm,yarn,pnpm,node. Method: config. Detect: .npmrc ignore-scripts=true at the repo root (an .npmrc inside a workspace folder is ignored); install commands with --ignore-scripts in CI and Dockerfile; .yarnrc.yml enableScripts: false (default from yarn 4.14); absence of the setting means flag  
  Existing: hardening H33; H33. Sources: [1](./sources.md#s1) [10](./sources.md#s10) [14](./sources.md#s14) [15](./sources.md#s15)
- **D11-055** Install scripts that are needed run from an auditable per-package allowlist (LavaMoat allow-scripts).  
  Tech: npm,yarn. Method: config. Detect: @lavamoat/allow-scripts in devDependencies with lavamoat.allowScripts in package.json; npm run allow-scripts after install; compare with packages having hasInstallScript in the lockfile  
  Existing: hardening H33 (accepts an allowlist). Sources: [1](./sources.md#s1) [14](./sources.md#s14)
- **D11-056** pnpm build scripts run only for an explicit reviewed allowlist, and an install with an unreviewed build script fails.  
  Tech: pnpm. Method: config. Detect: pnpm-workspace.yaml allowBuilds map (pnpm 10.26+), onlyBuiltDependencies / ignoredBuiltDependencies / neverBuiltDependencies; strictDepBuilds not false; flag dangerouslyAllowAllBuilds: true or a long onlyBuiltDependencies list  
  Existing: none. Sources: [14](./sources.md#s14) [20](./sources.md#s20)
- **D11-061** Installs run through a malicious-package firewall or package scanner wrapper.  
  Tech: npm,pnpm,yarn. Method: process + external + config. Detect: sfw npm install; sfw pnpm add; safe-chain; npq; CI wrapper step; bunfig.toml [install.security] scanner = "@socketsecurity/bun-security-scanner"; osv-scanner on lockfile  
  Existing: none. Sources: [14](./sources.md#s14) [15](./sources.md#s15)
- **D11-062** npx and npm exec do not fetch and run unpinned packages from the registry.  
  Tech: npm. Method: pattern. Detect: npx <pkg> or npm exec <pkg> without a version in scripts, CI, Makefile, .mcp.json; npx -y / --yes flagged; prefer npx --no --offline with a pre-installed workspace; packages not in devDependencies  
  Existing: none. Sources: [14](./sources.md#s14) [19](./sources.md#s19)
- **D11-067** Third-party packages are vetted before use: maintained, content matches repository, no suspicious network or filesystem behavior.  
  Tech: node,npm. Method: dependency metadata + review + process + dependency. Detect: new or unmaintained dependency, few downloads, no tests, unknown maintainer; published tarball differs from GitHub source; Socket static analysis flags network, fs, shell or eval use; no advisory watch or Dependabot  
  Existing: none. Sources: [6](./sources.md#s6) [10](./sources.md#s10)
- **D11-068** Hardened runtime isolation for critical dependencies (SES, LavaMoat) is used, with install scripts detected.  
  Tech: node,js. Method: review + config. Detect: ses package, lockdown() call, @lavamoat/node policy files (lavamoat/node/policy.json); @lavamoat/preinstall-always-fail or are-scripts-enabled in the install flow  
  Existing: none. Sources: [12](./sources.md#s12) [15](./sources.md#s15)
- **D11-090** Known malicious or compromised package versions are not installed.  
  Tech: node,npm. Method: dependency. Detect: nx 20.9.0, 20.10.0, 20.12.0, 21.5.0, 21.6.0 and listed @nx/devkit, js, workspace, node, eslint, key, enterprise-cloud versions; chalk, debug and related September 2025 compromised versions from the GitHub advisory database in package.json or lockfile  
  Existing: typescript-hardening H44; typescript-hardening H44 (Nx only). Sources: [47](./sources.md#s47) [49](./sources.md#s49)
- **D11-054** The project .npmrc carries a baseline of ignore-scripts, min-release-age and save-exact.  
  Tech: npm. Method: config. Detect: .npmrc contains ignore-scripts=true, min-release-age=3, save-exact=true  
  Existing: none. Sources: [15](./sources.md#s15)
- **D11-057** The npm 11+/12 granular script allowlist is used instead of enabling scripts globally.  
  Tech: npm. Method: config. Detect: package.json allowScripts {"sharp@0.35.2": true}; .npmrc allow-scripts=canvas,sharp; npm approve-scripts; ignore-scripts=true overrides allowScripts  
  Existing: none. Sources: [15](./sources.md#s15)
- **D11-058** Dependencies that run code at install time are inventoried and compared with an approved list.  
  Tech: npm. Method: dependency metadata + config. Detect: package-lock.json packages[*].hasInstallScript: true; preinstall, install, postinstall, prepare of dependencies run on npm install and npm ci unless ignore-scripts is set  
  Existing: none. Sources: [19](./sources.md#s19)
- **D11-059** The project's own package.json avoids preinstall, install and postinstall scripts except for native compilation, and builds in prepare.  
  Tech: npm. Method: config. Detect: scripts.preinstall, scripts.install, scripts.postinstall present; scripts running curl, wget, node -e, eval, base64 or sudo; binding.gyp implies default node-gyp install  
  Existing: none. Sources: [19](./sources.md#s19)
- **D11-060** npm_config_ environment variables in CI do not weaken security settings.  
  Tech: npm,ci. Method: config + pattern. Detect: npm_config_ignore_scripts=false, npm_config_registry=http://..., npm_config_strict_ssl=false, npm_config_audit=false, npm_config_fund; NPM_CONFIG_* in workflow files  
  Existing: none. Sources: [19](./sources.md#s19)
- **D11-063** Standalone CLI packages used in build steps are declared as project dependencies, not fetched ad hoc.  
  Tech: npm,ci. Method: pattern. Detect: CI steps with npx <tool> or npm install -g <tool> where the tool is absent from package.json devDependencies  
  Existing: none. Sources: [18](./sources.md#s18)
- **D11-064** CI and scripts do not blindly upgrade all dependencies to latest.  
  Tech: npm,pnpm,yarn,ci. Method: pattern. Detect: npm update, npx npm-check-updates -u, pnpm update, yarn up, bun update in CI yml, Makefile or package.json scripts without a review gate  
  Existing: none. Sources: [14](./sources.md#s14)
- **D11-065** A package is inspected from its real tarball, not from the npmjs.org page or repository view.  
  Tech: npm. Method: dynamic. Detect: npm pack <pkg> --dry-run; tar -tzf <pkg>.tgz; compare dependencies in the packed package.json (git/https specs hidden on the web page) with repository source  
  Existing: none. Sources: [14](./sources.md#s14)
- **D11-066** A new dependency is installed in isolation and its install scripts are checked for exfiltration of ~/.ssh and environment data and for unexpected indirect dependencies.  
  Tech: npm. Method: dynamic + review. Detect: package.json scripts preinstall, install, postinstall; code reading process.env, ~/.ssh, ~/.npmrc, child_process, network calls in install scripts; devDependencies leaking into production dependencies  
  Existing: none. Sources: [16](./sources.md#s16)
- **D11-069** Dependencies that duplicate built-in platform features are replaced by them.  
  Tech: node,npm. Method: dependency + review. Detect: axios, node-fetch, got vs fetch; jest, mocha vs node:test; nodemon vs node --watch; dotenv vs node --env-file; ts-node vs strip-types; knip finds unused dependencies  
  Existing: none. Sources: [15](./sources.md#s15)
- **D11-070** bin entry files start with a node shebang, and a dependency update does not add new bin names unexpectedly.  
  Tech: npm. Method: config. Detect: package.json bin map; file head must be #!/usr/bin/env node; new bin names after an update  
  Existing: none. Sources: [19](./sources.md#s19)
- **D11-071** Extraneous packages not in the lockfile are pruned from node_modules and the production tree has no devDependencies.  
  Tech: npm. Method: dynamic. Detect: npm prune --omit=dev before image copy; npm ls shows extraneous entries  
  Existing: none. Sources: [19](./sources.md#s19)
- **D11-072** Updates and downloads in build and runtime are verified by checksum or signature.  
  Tech: node,npm,docker. Method: pattern + config. Detect: curl \| sh or wget \| bash in Dockerfile and install scripts; download without checksum in postinstall; self-updating code that fetches and requires remote code; npm install in a production start script  
  Existing: none. Sources: [4](./sources.md#s4)
- **D11-073** CI installs are frozen, run without lifecycle scripts, and publishing enables provenance.  
  Tech: npm,ci. Method: config. Detect: npm install instead of npm ci; no --ignore-scripts; no --provenance on publish  
  Existing: typescript-hardening H33. Sources: [34](./sources.md#s34)
- **D11-074** Vendored or automatically synced dependencies are reviewed, since bot generated sync pull requests can carry hidden malicious code.  
  Tech: node,ci,npm. Method: process + review. Detect: auto-merge of dependency sync or update pull requests without human review; branch protection requiring review on bot PRs  
  Existing: none. Sources: [11](./sources.md#s11)
- **D11-075** A maintainer change or an unexpected release after a quiet period on a dependency is treated as a possible injected-code signal.  
  Tech: npm. Method: dependency metadata + review. Detect: maintainer list changes, new publisher on a popular package, version published after long inactivity in registry metadata of direct and transitive dependencies  
  Existing: none. Sources: [49](./sources.md#s49)
- **D11-076** Dependencies are scanned for malicious code patterns: unsafe import, unsafe statements, unsafe regex, encoded literals, obfuscation.  
  Tech: node,npm. Method: pattern + dependency. Detect: js-x-ray warnings (unsafe-import, unsafe-stmt, encoded-literal, obfuscated-code) on node_modules or a candidate package  
  Existing: none. Sources: [12](./sources.md#s12)
- **D11-077** A require or import whose target cannot be resolved statically is a typical way to hide a malicious module load.  
  Tech: node,js,ts,npm. Method: pattern. Detect: require, require.main.require, require.mainModule.require, require.resolve, eval('require')('x'), names built by concatenation or hex decoding, untraceable ESM import declarations  
  Existing: eslint security/detect-non-literal-require. Sources: [42](./sources.md#s42)
- **D11-078** Code produced by known obfuscators is a strong malware signal (experimental, severity critical).  
  Tech: node,js,ts,npm. Method: pattern. Detect: signature heuristics for freejsobfuscator, jjencode, jsfuck, obfuscator.io, morse-code decoders and Trojan Source  
  Existing: none. Sources: [42](./sources.md#s42)
- **D11-079** Very long strings without spaces and with many distinct characters are typical of packed or encrypted payloads.  
  Tech: node,js,ts,npm. Method: pattern. Detect: string literal over 45 characters without a space; suspicion score 1 (0 if a space appears in the first 45 chars), +1 over 200 chars, +1 per 750 chars, +2 over 70 unique characters  
  Existing: none. Sources: [42](./sources.md#s42)
- **D11-080** A file with more than ten encoded-literal findings is flagged as one critical finding instead of many.  
  Tech: node,js,ts,npm. Method: pattern. Detect: count of encoded-literal warnings per file greater than 10  
  Existing: none. Sources: [42](./sources.md#s42)
- **D11-081** String literals written as hex escapes, unicode escapes or base64 hide the real text from reviewers.  
  Tech: node,js,ts,npm. Method: pattern. Detect: raw Literal with \x72\x4b... sequences, \uXXXX sequences, or a base64 string detected by is-base64; severity information  
  Existing: none. Sources: [42](./sources.md#s42)
- **D11-082** Files where nearly all identifiers are one or two characters long are likely minified or obfuscated without declaring it.  
  Tech: node,js,ts,npm. Method: pattern. Detect: more than five identifiers (VariableDeclarator, ClassDeclaration, MethodDefinition, AssignmentExpression, FunctionDeclaration) with average name length below 1.5; skip known minified files  
  Existing: none. Sources: [42](./sources.md#s42)
- **D11-083** String literals pointing at suspicious TLDs or raw IP addresses indicate exfiltration or download endpoints.  
  Tech: node,js,ts,npm. Method: pattern. Detect: string literal URL such as http://foo.xyz with a suspicious extension, or a URL host that is a raw IPv4 address  
  Existing: none. Sources: [42](./sources.md#s42)
- **D11-084** Code that serialises machine details or reads credential files can be collecting data for exfiltration.  
  Tech: node,js,ts,npm. Method: pattern. Detect: JSON.stringify of os.userInfo(), os.networkInterfaces(), os.cpus(), dns.getServers(); string paths ~/.ssh, ~/.aws, ~/.npmrc, ~/.gitconfig, ~/.bashrc; aggressive mode any import of os or dns  
  Existing: none. Sources: [42](./sources.md#s42)
- **D11-085** Serialising the full process.env is a common environment variable stealing step.  
  Tech: node,js,ts,npm. Method: pattern. Detect: JSON.stringify(process.env) including process["env"], process['env'] and process[`env`] forms; aggressive mode any process.env access or alias assignment  
  Existing: none. Sources: [42](./sources.md#s42)
- **D11-086** Spawning system commands such as curl or uname from a package can indicate recon or payload download (experimental).  
  Tech: node,js,ts,npm. Method: pattern. Detect: child_process spawn, spawnSync, exec, execSync with csrutil, uname, ping, curl (conservative); any child_process execution in aggressive mode  
  Existing: eslint security/detect-child-process. Sources: [42](./sources.md#s42)
- **D11-087** A file the parser cannot read is itself a signal, since packers or broken syntax may hide code from analysis.  
  Tech: node,js,ts,npm. Method: pattern. Detect: meriyah parse failure or analysis exception; finding kind ast-error / parsing-error, severity information  
  Existing: none. Sources: [42](./sources.md#s42)
- **D11-088** Hexadecimal or encoded string literals that are decoded and then executed or required indicate obfuscated backdoor code.  
  Tech: js,ts,node,npm. Method: flow. Detect: sources: default source; sinks: default code injection sink, require argument sink; eval(Buffer.from("68656c6c6f", "hex").toString()); require(atob("..."))  
  Existing: codeql js/hardcoded-data-interpreted-as-code. Sources: [39](./sources.md#s39)
- **D11-089** Untrusted Nx plugins with postinstall scripts can harvest tokens and keys (s1ngularity attack).  
  Tech: node,npm. Method: dependency + config. Detect: third-party Nx plugin packages whose manifest has preinstall, install or postinstall; no ignore-scripts or allowlist  
  Existing: keur SC-SEC-011, SCA-010, SCA-075; typescript-hardening H33. Sources: [47](./sources.md#s47)

<a id="c63"></a>
## C63 Dependency confusion and registry scoping (CWE-427, OWASP A08)

- **D11-091** Internal packages use scoped names and each scope is routed to the private registry in a committed .npmrc that holds no credentials.  
  Tech: npm,pnpm,yarn. Method: config. Detect: package.json name "@org/pkg"; .npmrc @org:registry=https://npm.example.com/; .yarnrc.yml npmScopes.org.npmRegistryServer; flag unscoped internal names, scopes used without @scope:registry= mapping, committed _authToken lines; credentials injected in CI; npm config get registry; registry mirror with allowlist  
  Existing: hardening H51. Sources: [1](./sources.md#s1) [4](./sources.md#s4) [14](./sources.md#s14) [18](./sources.md#s18)
- **D11-093** Installs go through an approved private registry or proxy that caches, enforces policy and cannot be bypassed.  
  Tech: npm,pnpm,yarn,ci. Method: config. Detect: .npmrc registry= pointing to Verdaccio, Artifactory, Nexus, Cloudsmith; @scope:registry=; .yarnrc.yml npmRegistryServer; same registry in CI and Dockerfile; no direct registry.npmjs.org in CI when a proxy exists; GitHub Packages classic PAT in _authToken flagged  
  Existing: hardening H51. Sources: [1](./sources.md#s1) [15](./sources.md#s15)
- **D11-095** Internal package names are reserved on the public registry, or the scope is registered as an organisation, so a misconfigured build fails with 404.  
  Tech: npm. Method: dependency metadata. Detect: for each unscoped private name in package.json dependencies, query registry.npmjs.org (404 means unclaimed); @myorg scope org exists on npmjs.com  
  Existing: none. Sources: [14](./sources.md#s14) [18](./sources.md#s18)
- **D11-092** Registry overrides and package manager hooks in the project are checked before the first install.  
  Tech: npm,yarn. Method: config. Detect: .npmrc registry= lines or scoped registries outside an approved list; .yarnrc.yml npmRegistryServer and yarnPath (Yarn runs that file instead of itself)  
  Existing: hardening H51 (scope mapping), not yarnPath. Sources: [1](./sources.md#s1)
- **D11-094** The private registry does not merge manifests with upstream and never silently falls back to the public registry for private names.  
  Tech: npm. Method: external + config. Detect: Verdaccio packages uplink settings (no proxy: npmjs for @myorg/*), Artifactory virtual repo priority and exclude patterns, Nexus routing rules  
  Existing: none. Sources: [18](./sources.md#s18)
- **D11-096** Registry 404 build failures are not ignored or masked.  
  Tech: ci. Method: pattern. Detect: CI install step with \|\| true, continue-on-error: true, allow_failure: true; retry loops that switch registry on failure  
  Existing: none. Sources: [18](./sources.md#s18)
- **D11-097** Packages from more than one registry use named registry aliases so the lockfile records the origin registry.  
  Tech: pnpm. Method: config. Detect: pnpm-workspace.yaml namedRegistries; package specs with alias prefix; pnpm-lock.yaml keys <name>@<registryName>:<version>  
  Existing: none. Sources: [20](./sources.md#s20)
- **D11-098** Scoped packages are bound to a registry, an unscoped name never resolves to an unintended registry, and a missing @ does not make npm install from GitHub.  
  Tech: npm,ci. Method: config + pattern. Detect: .npmrc @scope:registry= lines; package.json dependency "org/repo" without @ resolves to GitHub; registry= must be https://  
  Existing: none. Sources: [19](./sources.md#s19)
- **D11-099** Dependencies come from the expected registry and are not open to dependency confusion.  
  Tech: node,npm,pnpm,yarn. Method: config + dependency metadata. Detect: .npmrc without scope-to-registry mapping for private @scope packages; unscoped internal names also present on npmjs; lockfile resolved URLs pointing at unexpected hosts; git and tarball URLs  
  Existing: typescript-hardening registry checks. Sources: [2](./sources.md#s2)

<a id="c64"></a>
## C64 Typosquatting, slopsquatting and release age (CWE-1357, OWASP A08)

- **D11-109** Dependency names that look like popular packages are flagged as possible typosquats, including case variants.  
  Tech: npm. Method: dependency metadata + dependency + review. Detect: edit distance 1-2 and homoglyph comparison against a top-N list (cross-env vs crossenv, event-stream, eslint-scope); case, hyphen or scope differences (JSONStream vs jsonstream); low downloads, young package age, recent first publish; advisory for malicious release; double-check name in diff  
  Existing: keur supply-chain typosquat rules (see keur SCA rules); keur SCA-072. Sources: [1](./sources.md#s1) [8](./sources.md#s8) [10](./sources.md#s10) [16](./sources.md#s16) [18](./sources.md#s18) [49](./sources.md#s49)
- **D11-107** New dependencies are vetted for health and credibility (maintenance, popularity, maintainers, maturity) before adoption.  
  Tech: npm. Method: dependency metadata + review + process. Detect: npm view data: age, last publish, release frequency, weekly downloads, maintainer count, repository link, open issues, security.snyk.io advisories; SECURITY.md; version not alpha/beta/0.x; flag very new, low-download, repository-less, deprecated, abandoned, one-maintainer packages, or unknown maintainers for trivial tasks  
  Existing: none. Sources: [1](./sources.md#s1) [7](./sources.md#s7) [13](./sources.md#s13) [14](./sources.md#s14) [34](./sources.md#s34)
- **D11-100** New package versions wait a minimum release age before install, configured for every package manager in use.  
  Tech: npm,pnpm,yarn. Method: config + dependency metadata. Detect: .npmrc min-release-age=7; pnpm minimumReleaseAge (minutes); .yarnrc.yml npmMinimalAgeGate: 7d; bunfig.toml [install] minimumReleaseAge; deno install --minimum-dependency-age=P7D; default at least 3 days; lockfile versions younger than the threshold  
  Existing: hardening H34; typescript-hardening H34. Sources: [1](./sources.md#s1) [15](./sources.md#s15) [49](./sources.md#s49)
- **D11-101** npm skips package versions younger than a minimum age.  
  Tech: npm. Method: config. Detect: .npmrc min-release-age=<days> (npm 11.10+); absence means flag; value below about 3 is weak; override only per command for urgent fixes  
  Existing: hardening H34. Sources: [10](./sources.md#s10) [14](./sources.md#s14)
- **D11-102** pnpm and Yarn enforce a release age gate with a short, reviewed exclude list.  
  Tech: pnpm,yarn. Method: config. Detect: pnpm-workspace.yaml minimumReleaseAge (minutes, 10.16+, 1440 or more; 0 disables) and minimumReleaseAgeExclude; .yarnrc.yml npmMinimalAgeGate (4.10+) and npmPreapprovedPackages; bunfig.toml install.minimumReleaseAge  
  Existing: none. Sources: [14](./sources.md#s14) [20](./sources.md#s20)
- **D11-110** Dependency names proposed by an AI assistant exist on the registry and look real, not hallucinated (slopsquatting).  
  Tech: npm. Method: dependency metadata. Detect: npm view <name>; registry lookup of each new dependency in a diff: 404, created recently, near-zero downloads, no repository or release history means flag; run in CI  
  Existing: none. Sources: [1](./sources.md#s1) [16](./sources.md#s16)
- **D11-103** Security fixes can bypass the cooldown through a documented exclusion that is reviewed.  
  Tech: pnpm. Method: config. Detect: pnpm audit --fix adds minimumReleaseAgeExclude entries in pnpm-workspace.yaml  
  Existing: none. Sources: [14](./sources.md#s14)
- **D11-104** Dependabot update PRs wait a cooldown period before proposing new versions.  
  Tech: ci. Method: config. Detect: .github/dependabot.yml updates[].cooldown.default-days, semver-major-days, semver-minor-days, semver-patch-days  
  Existing: none. Sources: [14](./sources.md#s14)
- **D11-105** Renovate waits a minimum release age before opening PRs.  
  Tech: ci. Method: config. Detect: renovate.json minimumReleaseAge e.g. "7 days"; pnpm exclusions created for audit fixes  
  Existing: none. Sources: [14](./sources.md#s14)
- **D11-106** Update bots and tools apply a cooldown.  
  Tech: ci. Method: config. Detect: renovate minimumReleaseAge; npm-check-updates --cooldown 7; dependabot cooldown block; StepSecurity npm package cooldown check in CI  
  Existing: none. Sources: [15](./sources.md#s15)
- **D11-108** Candidate packages are scored for health against a policy threshold before adoption.  
  Tech: npm. Method: dependency metadata + process. Detect: deps.dev, OpenSSF Scorecard, Socket score; reject below a policy value such as 80  
  Existing: none. Sources: [15](./sources.md#s15)
- **D11-111** The package is the authentic one from the authorized source, not a fork or a similarly named, more popular package.  
  Tech: npm. Method: dependency metadata. Detect: package.json repository.url matches the upstream project; compare downloads with similarly named packages; deps.dev lookup  
  Existing: none. Sources: [16](./sources.md#s16)
- **D11-112** Package metadata links to the real source repository and issue tracker.  
  Tech: npm. Method: config + dependency metadata. Detect: package.json repository.url, repository.directory, homepage, bugs.url; mismatch with registry metadata or missing means flag  
  Existing: none. Sources: [19](./sources.md#s19)
- **D11-113** New packages are pre-checked by an install gate (npq) for age, typosquatting, signatures, provenance, install scripts and deprecation.  
  Tech: npm,pnpm. Method: process + external. Detect: npq install <pkg>, npq-hero alias; package age under 22 days, version age under 7 days, new bin entries, expired maintainer email domain, missing README, LICENSE, repository  
  Existing: none. Sources: [14](./sources.md#s14)

<a id="c65"></a>
## C65 Package manager credentials and publishing hygiene (CWE-522, OWASP A08)

- **D11-114** A published package limits its tarball with a files allowlist (or ignore files), so env files and secrets are not published.  
  Tech: node,npm. Method: config + dynamic. Detect: package.json without a files array and without "private": true; files: ["dist", "LICENSE", "README.md"]; .npmignore replaces .gitignore and can publish secrets, falls back to .gitignore only if absent; npm pack --dry-run or npm publish --dry-run lists .env, .npmrc, *.pem, *.key, *.map, tests, src  
  Existing: hardening H52 (local branch). Sources: [1](./sources.md#s1) [9](./sources.md#s9) [10](./sources.md#s10) [15](./sources.md#s15) [19](./sources.md#s19)
- **D11-117** npm maintainer accounts require two-factor authentication for auth and writes, with phishing-resistant keys preferred.  
  Tech: npm. Method: external + process. Detect: npm profile enable-2fa auth-and-writes; npm access 2fa-required <pkg>; organisation setting requiring 2FA; security key; not visible in the repository  
  Existing: none. Sources: [1](./sources.md#s1) [14](./sources.md#s14) [15](./sources.md#s15) [49](./sources.md#s49)
- **D11-123** Publishing uses OIDC trusted publishing, which also creates provenance, and not a long-lived npm token.  
  Tech: npm,ci. Method: config + pattern. Detect: workflow permissions id-token: write; npm publish --provenance; no NODE_AUTH_TOKEN or NPM_TOKEN secret in the publish job; trusted publisher entry on npmjs.com  
  Existing: none. Sources: [1](./sources.md#s1) [14](./sources.md#s14) [15](./sources.md#s15) [47](./sources.md#s47)
- **D11-121** npm tokens are granular, scoped, read-only where possible, expiring, IP restricted and rotated; legacy and unused tokens are revoked.  
  Tech: npm. Method: config + pattern + external. Detect: literal _authToken in .npmrc; long-lived NPM_TOKEN in publish jobs; npm token list shows automation or publish legacy tokens; npm token revoke <id>; CIDR allowlist; CI secret inventory; tokens found in .npmrc or CI secrets rotated on exposure  
  Existing: hardening H35. Sources: [1](./sources.md#s1) [15](./sources.md#s15) [19](./sources.md#s19)
- **D11-115** The tarball contains no secret files, reviewed with a dry run.  
  Tech: npm. Method: dynamic. Detect: npm pack --dry-run --json, list the files, flag .env*, *.pem, *.key, .npmrc, credentials names  
  Existing: none. Sources: [1](./sources.md#s1)
- **D11-116** Publishing happens only after npm pack --dry-run review, and published versions are immutable.  
  Tech: npm,ci. Method: process + dynamic. Detect: release script saves npm pack --dry-run output; npm publish --workspace and --workspaces usage; name and version cannot be republished after unpublish; tarball sha512 integrity  
  Existing: hardening H52 (local branch). Sources: [19](./sources.md#s19)
- **D11-118** The npm organisation requires 2FA, has few members, and package teams have least permissions.  
  Tech: npm. Method: external. Detect: org settings: Require 2FA, developers team permission READ on packages, separate teams per package  
  Existing: none. Sources: [15](./sources.md#s15)
- **D11-119** Maintainers enable 2FA and consumers verify registry signatures.  
  Tech: npm,ci. Method: config + external. Detect: npm profile enable-2fa; CI step npm audit signatures (npm 8.15+)  
  Existing: none. Sources: [18](./sources.md#s18)
- **D11-120** Secret stores and publishing accounts have least privilege access, MFA and audit logging.  
  Tech: node,ci. Method: process + external. Detect: npm publish tokens and CI secrets readable by many roles; no MFA enforcement on registry accounts; no audit log for account changes  
  Existing: none. Sources: [11](./sources.md#s11)
- **D11-122** CI publishes with npm ci then npm publish using an automation or CIDR-scoped token stored as a secret.  
  Tech: npm,ci. Method: config. Detect: release workflow steps npm ci, npm publish; NODE_AUTH_TOKEN from secrets; granular token with IP range  
  Existing: none. Sources: [18](./sources.md#s18)
- **D11-124** Trusted publishing is configured for each published package with the narrowest permission and 2FA on the account.  
  Tech: npm,ci. Method: external + config. Detect: npm trust list <pkg>; npm trust github or gitlab with repository, workflow file and environment; --allow-publish or --allow-stage-publish; npm 11.15+; one trust config per package; npm trust revoke --id  
  Existing: none. Sources: [19](./sources.md#s19)
- **D11-125** Registry tokens are not baked into image layers through ARG, ENV or a written .npmrc, and multi-stage builds keep build tooling out of the final image.  
  Tech: docker,npm. Method: pattern. Detect: ARG NPM_TOKEN, ENV NPM_TOKEN, RUN echo "//registry.npmjs.org/:_authToken=$NPM_TOKEN" > .npmrc in a shipped stage; single FROM with gcc and build tools  
  Existing: none. Sources: [1](./sources.md#s1)
- **D11-126** Private registry credentials reach npm ci via a BuildKit secret mount.  
  Tech: docker,npm. Method: config. Detect: RUN --mount=type=secret,id=npmrc,target=/usr/src/app/.npmrc npm ci --omit=dev; docker build --secret id=npmrc,src=.npmrc  
  Existing: none. Sources: [1](./sources.md#s1)
- **D11-127** Credentials in .npmrc are scoped to a registry host and are not committed.  
  Tech: npm. Method: config + pattern. Detect: project .npmrc with bare _authToken=, _auth=, _password=, username= (no //host/: prefix); //registry.npmjs.org/:_authToken=<literal> instead of ${NPM_TOKEN}; fix is env substitution  
  Existing: none. Sources: [19](./sources.md#s19)
- **D11-128** Applications and internal packages set private: true or publishConfig.registry so they cannot be published to the public registry by accident.  
  Tech: npm. Method: config. Detect: package.json without "private": true for an app; publishConfig {registry, access, tag, provenance}; scoped internal package without publishConfig.registry  
  Existing: none. Sources: [19](./sources.md#s19)
- **D11-129** Publish targets the intended registry through scope-bound registry config or publishConfig, with explicit --access for scoped packages.  
  Tech: npm. Method: config. Detect: .npmrc @scope:registry; publishConfig.registry, publishConfig.access public or restricted; npm publish --access=public on a package meant to stay private  
  Existing: none. Sources: [19](./sources.md#s19)
- **D11-130** Scoped packages have the intended access level; unscoped packages are always public.  
  Tech: npm. Method: external. Detect: npm access get status <pkg>; scoped packages default to restricted; npm access list collaborators / packages  
  Existing: none. Sources: [19](./sources.md#s19)
- **D11-131** The owner list of each published package is minimal and reviewed.  
  Tech: npm. Method: external. Detect: npm owner ls <pkg>; unexpected owners or former employees  
  Existing: none. Sources: [19](./sources.md#s19)
- **D11-132** Dist-tags are controlled: latest points to a vetted version and prerelease tags are not latest.  
  Tech: npm. Method: external. Detect: npm dist-tag ls <pkg>; publishConfig.tag; installs resolve @latest by default (also npm update and audit fix)  
  Existing: none. Sources: [19](./sources.md#s19)
- **D11-133** An incident response routine exists for compromised packages: preserve lockfiles and logs, pin clean versions, purge caches, rotate tokens and keys.  
  Tech: npm. Method: process. Detect: runbook file present; lockfile diff reviewed for the compromised version range; npm tokens, GitHub PATs, SSH and cloud keys rotated after install of a compromised version  
  Existing: none. Sources: [15](./sources.md#s15)
- **D11-134** removeComments and stripInternal limit what ends up in emitted code and declarations, which matters for internal notes in published packages.  
  Tech: ts. Method: config. Detect: compilerOptions.removeComments false and stripInternal missing when publishing a package; @internal tags in declaration output  
  Existing: none. Sources: [36](./sources.md#s36)
- **D11-135** Packages are only published through the reviewed CI pipeline, with no local publish credentials.  
  Tech: ci,npm. Method: process + external. Detect: npm access and token inventory; no local publish credentials  
  Existing: none. Sources: [47](./sources.md#s47)

<a id="c66"></a>
## C66 SBOM, provenance and signing (CWE-494, OWASP A08)

- **D12-014** An SBOM in CycloneDX or SPDX format is generated automatically per build or release from the resolved dependencies and stored as an artifact.  
  Tech: npm,ci. Method: config + dependency. Detect: CI step npm sbom --sbom-format cyclonedx\|spdx (--package-lock-only, --omit=dev); @cyclonedx/cyclonedx-npm, cdxgen or syft; sbom.json, bom.json, *.spdx.json, *.cdx.json in repo or release assets; SCA run on the SBOM; scorecard probes hasSBOM and hasReleaseSBOM  
  Existing: none (matrix: hardening candidate). Sources: [1](./sources.md#s1) [7](./sources.md#s7) [17](./sources.md#s17) [19](./sources.md#s19)
- **D12-005** Installers, binaries and pipeline artifacts that are downloaded or passed between stages are verified with a checksum or signature before use.  
  Tech: docker,ci,npm,node,web. Method: config + pattern + review. Detect: curl or wget fetching installers in CI scripts and Dockerfiles without sha256sum -c or gpg --verify; curl \| sh installs; Dockerfile downloading node binaries or tarballs without verification; actions/download-artifact without digest check; missing cosign verify step; <script src=cdn> without integrity  
  Existing: none. Sources: [1](./sources.md#s1) [11](./sources.md#s11) [16](./sources.md#s16)
- **D12-007** Signatures or provenance attestations of installed packages and consumed artifacts are verified in CI before use.  
  Tech: npm,ci. Method: config + process + dependency metadata + external. Detect: CI step npm audit signatures (npm 8.15+; --json --include-attestations; pnpm/yarn equivalent); cosign verify or slsa-verifier before deploy; npm config verify not skipped; registry serves dist.signatures and /-/npm/v1/keys; registry attestations per package version  
  Existing: none. Sources: [1](./sources.md#s1) [19](./sources.md#s19) [47](./sources.md#s47)
- **D12-009** Packages are published from CI with npm provenance enabled.  
  Tech: npm,ci. Method: config. Detect: npm publish --provenance; NPM_CONFIG_PROVENANCE=true; .npmrc provenance=true; package.json publishConfig.provenance: true; workflow permissions id-token: write; actions/attest-build-provenance; slsa-github-generator; npm CLI 9.5+ on cloud-hosted runner  
  Existing: none. Sources: [1](./sources.md#s1) [14](./sources.md#s14) [15](./sources.md#s15)
- **D12-008** pnpm refuses package versions whose publish-time trust level dropped compared with earlier versions.  
  Tech: pnpm. Method: config. Detect: pnpm-workspace.yaml trustPolicy: no-downgrade (pnpm 10.21+); trustPolicyExclude entries reviewed as exceptions; trustPolicyIgnoreAfter in minutes  
  Existing: none. Sources: [14](./sources.md#s14) [20](./sources.md#s20)
- **D12-011** Release artifacts are signed or carry SLSA provenance and an SBOM.  
  Tech: npm,docker,ci. Method: config. Detect: cosign sign, slsa-github-generator, npm publish --provenance, SPDX or CycloneDX file in release assets; assets named *.sig, *.asc, *.minisig, *.sigstore, *.sigstore.json, *.intoto.jsonl; scorecard probes releasesAreSigned, releasesHaveProvenance, releasesHaveVerifiedProvenance, releasesAreImmutable  
  Existing: none. Sources: [16](./sources.md#s16) [17](./sources.md#s17)
- **D12-003** Vendor script hashes are refreshed through a controlled update process and vendor scripts are monitored for change.  
  Tech: web,ci. Method: process + dynamic. Detect: CI job that fetches each third-party script URL and compares sha384 with the committed integrity value; Integrity-Policy-Report-Only header with a reporting endpoint  
  Existing: none. Sources: [1](./sources.md#s1)
- **D12-006** Executables and other sensitive files are not downloaded over http.  
  Tech: js,ts,node,npm,ci. Method: flow. Detect: sources: sensitive file url; sinks: client request url, file write sink; fetch or http.get of "http://.../tool.exe", .sh, .jar, .tar.gz followed by fs write or execution, in install scripts and build code  
  Existing: codeql js/insecure-download. Sources: [39](./sources.md#s39)
- **D12-010** Signature or provenance verification pins the certificate issuer and an anchored identity regex instead of trusting values derived from the bundle.  
  Tech: npm. Method: config. Detect: verification step with certificateIssuer and anchored certificateIdentity (^...$ with escaped dots); publish with --provenance or trusted publishing  
  Existing: none. Sources: [1](./sources.md#s1)
- **D12-012** Container images are signed with provenance and SBOM, and signatures are verified before deployment.  
  Tech: docker,ci. Method: config. Detect: cosign sign and cosign verify in the pipeline; docker buildx build --provenance=true --sbom=true; admission policy verifying signatures  
  Existing: none. Sources: [1](./sources.md#s1)
- **D12-013** Releases are signed or attested, an SBOM is produced and dependency changes are reviewed.  
  Tech: node,npm,ci. Method: config + process. Detect: npm publish --provenance; cosign or sigstore step in CI; CycloneDX SBOM job; CODEOWNERS for package.json and lockfile; required review rules on lockfile changes  
  Existing: none. Sources: [4](./sources.md#s4)
- **D12-015** The SBOM is complete: names, versions, hashes, direct and transitive relations, author and generator metadata.  
  Tech: npm. Method: dynamic. Detect: validate against the CycloneDX JSON schema; components[].purl, hashes, dependencies[], metadata.tools, metadata.component  
  Existing: none. Sources: [1](./sources.md#s1)
- **D12-016** The SBOM matches the final container image including OS packages and bundled libraries.  
  Tech: docker. Method: dynamic. Detect: syft <image> compared with the lockfile SBOM; docker buildx build --sbom=true  
  Existing: none. Sources: [1](./sources.md#s1)
- **D12-017** The SBOM is bound to the artifact digest in a signed attestation and verified before deploy.  
  Tech: ci. Method: config. Detect: cosign attest --type cyclonedx; cosign verify-attestation with certificate-identity and issuer; gh attestation verify in the deploy job  
  Existing: none. Sources: [1](./sources.md#s1)
- **D12-018** The final build output (image, tarball, bundle) is scanned for secrets, unauthorized components and vulnerabilities.  
  Tech: docker,npm. Method: dynamic. Detect: trivy image, grype, npm pack --dry-run listing, secret scan on dist/ and .next/ output  
  Existing: none. Sources: [1](./sources.md#s1)
- **D12-019** Packages are fetched from the official registry over HTTPS with signatures or provenance where available.  
  Tech: npm,pnpm,yarn. Method: config + dependency metadata. Detect: .npmrc registry= http:// URL; lockfile resolved hosts other than the registry; npm audit signatures failures; packages lacking provenance attestations  
  Existing: none. Sources: [4](./sources.md#s4)
- **D12-020** Package integrity is verified with checksums during install and update.  
  Tech: npm. Method: config. Detect: lockfile integrity fields (sha512) present; npm audit signatures in CI; no --no-package-lock or integrity removal  
  Existing: none. Sources: [7](./sources.md#s7)
- **D12-021** A released source package contains only content from version control and production is rebuilt from it.  
  Tech: npm. Method: dynamic. Detect: npm pack --dry-run list compared with git ls-files; built dist/ not committed; generated files absent from the repo  
  Existing: none. Sources: [16](./sources.md#s16)
- **D12-022** The project publishes packages through an automated workflow.  
  Tech: npm,ci. Method: config. Detect: workflow with npm publish, actions/setup-node with registry-url, docker/build-push-action, GitHub packaging workflow  
  Existing: none. Sources: [17](./sources.md#s17)

<a id="c67"></a>
## C67 End-of-life, deprecated and unsupported components (CWE-1104, OWASP A06)

- **D12-029** The Node.js runtime and its base images and database versions are on a supported LTS release line.  
  Tech: node,docker,ci,npm. Method: config + external + review. Detect: engines.node, .nvmrc, Dockerfile FROM node:<odd or end-of-life major> (node:6, node:8); CI node-version past end of life; docker run mongo:3; EOL framework versions (Express 3, Nest 7, Next 12); Buffer()/new Buffer and deprecated API warnings (--throw-deprecation in tests); old Node with llhttp or invalid-header-char bugs  
  Existing: typescript-hardening runtime checks; H3. Sources: [1](./sources.md#s1) [4](./sources.md#s4) [9](./sources.md#s9) [13](./sources.md#s13) [21b](./sources.md#s21b) [44](./sources.md#s44)
- **D12-028** Dependencies and framework versions are kept patched and not far out of date, with an update tool configured.  
  Tech: npm. Method: dependency + config. Detect: npm outdated semver distance, major versions behind in express, next, nestjs; deprecated flag from the registry; npm audit findings; Express/Fastify/Nest majors out of support; renovate or dependabot config missing  
  Existing: typescript-outdated component; hardening H9; typescript-hardening runtime checks; keur dependency rules. Sources: [1](./sources.md#s1) [5](./sources.md#s5) [7](./sources.md#s7)
- **D12-032** Deprecated, archived or unmaintained dependencies are flagged for replacement.  
  Tech: npm,pnpm,yarn. Method: dependency metadata. Detect: registry deprecated field; last publish older than 12 months or 2 years; archived repository; single maintainer; version 0.x, alpha or beta; commits per week over 90 days; scorecard probes archived, hasRecentCommits, issueActivityByProjectMember, createdRecently; examples request, moment, node-sass, @types stubs  
  Existing: none. Sources: [4](./sources.md#s4) [16](./sources.md#s16) [17](./sources.md#s17)
- **D12-036** findDOMNode is not used because it breaks encapsulation and is removed in React 19; use refs.  
  Tech: react,js,ts. Method: lint + pattern. Detect: CallExpression callee Identifier findDOMNode or MemberExpression property findDOMNode (ReactDOM.findDOMNode); findDOMNode(...) or $DOM.findDOMNode(...)  
  Existing: ESLint react/no-find-dom-node; semgrep react-find-dom. Sources: [26](./sources.md#s26) [27](./sources.md#s27) [37](./sources.md#s37)
- **D12-037** Legacy lifecycle methods componentWillMount, componentWillReceiveProps and componentWillUpdate (and UNSAFE_ aliases) are not used.  
  Tech: react,js,ts. Method: lint + pattern. Detect: MethodDefinition or Property key named componentWillMount\|componentWillReceiveProps\|componentWillUpdate or UNSAFE_ prefixed, in a class extending React.Component or createReactClass  
  Existing: ESLint react/no-unsafe; semgrep react-legacy-component. Sources: [26](./sources.md#s26) [37](./sources.md#s37)
- **D12-030** The app runs on a supported Express major.  
  Tech: express,npm. Method: dependency + config. Detect: package.json express range below the supported majors (4 and 5 per the Express release policy); lockfile resolves to an end-of-life version  
  Existing: H9. Sources: [21](./sources.md#s21)
- **D12-031** Known vulnerable or end-of-life infrastructure components (proxy, web server, base image) are not in use.  
  Tech: web,docker. Method: config + dependency. Detect: Dockerfile FROM with EOL tags (node:14, node:16, old alpine 3.1x); nginx or haproxy versions in image tags or compose files; no scheduled image scan  
  Existing: none. Sources: [3](./sources.md#s3)
- **D12-033** A deprecated or vulnerable published version is marked deprecated with a message.  
  Tech: npm. Method: external. Detect: npm deprecate <pkg>@<range> "message"; npm view <pkg> deprecated  
  Existing: none. Sources: [19](./sources.md#s19)
- **D12-034** The Application Cache (html manifest attribute, .appcache files) is not used.  
  Tech: web. Method: pattern. Detect: <html manifest="..."> attribute; files named *.appcache; AppCache config in build tools; service workers replace it  
  Existing: none. Sources: [1](./sources.md#s1)
- **D12-035** Obsolete plugin technology (Flash, Java applet, embed, object) is not used.  
  Tech: web. Method: pattern. Detect: <object>, <embed>, <applet> tags; swfobject; CSP object-src not 'none'  
  Existing: none. Sources: [1](./sources.md#s1)
- **D12-038** Deprecated Node APIs, arguments.caller and callee, and delete on variables are banned.  
  Tech: node,js,ts. Method: lint + pattern. Detect: bundled rules node/no-deprecated-api, no-caller, no-delete-var  
  Existing: eslint node/no-deprecated-api; no-caller; no-delete-var. Sources: [43](./sources.md#s43)
- **D12-039** The moment package (maintenance mode) is replaced by a maintained date library such as dayjs.  
  Tech: ts,js,npm. Method: pattern. Detect: import 'moment'  
  Existing: semgrep moment-deprecated. Sources: [37](./sources.md#s37)
- **D12-040** The csurf package is deprecated and vulnerable and is not used for CSRF protection.  
  Tech: nest,express,npm. Method: dependency + pattern. Detect: csurf in package.json dependencies; require('csurf') or import from 'csurf'  
  Existing: typescript-hardening H9 (deprecated libraries, if csurf is on its list). Sources: [47](./sources.md#s47)
- **D12-041** The unmaintained notevil package is not used to evaluate expressions.  
  Tech: express,node,js,ts. Method: pattern. Detect: import or require of notevil, then calling the imported function on a non-literal or passing it to vm.runIn*Context / compileFunction  
  Existing: semgrep express-detect-notevil-usage. Sources: [37](./sources.md#s37)
- **D12-042** A dependency named eslint-plugin-react-security is a different project from the unmaintained Snyk plugin and is not assumed to be it.  
  Tech: react,npm,ts. Method: dependency metadata. Detect: package.json devDependency eslint-plugin-react-security (different maintainer; check age and downloads); prefer eslint-plugin-react rules plus Semgrep or CodeQL  
  Existing: none. Sources: [27](./sources.md#s27)
- **D12-043** The deprecated middleware.ts convention is migrated to proxy.ts in Next.js 16 so auth logic keeps working.  
  Tech: next,npm. Method: config. Detect: files named middleware.(ts\|js) at project root or src/ in an app with next >= 16; export function named middleware instead of proxy; codemod middleware-to-proxy  
  Existing: none. Sources: [28](./sources.md#s28)
- **D12-044** The deprecated images.domains allow-list is replaced by remotePatterns.  
  Tech: next. Method: config. Detect: images.domains key in next.config  
  Existing: keur NJS-SEC-011 (wildcard entry only). Sources: [47](./sources.md#s47)

<a id="c68"></a>
## C68 Git and tarball dependencies (CWE-829, OWASP A08)

- **D12-023** Dependencies are not declared as git URLs, GitHub shorthand, tarball URLs or file:/link: paths, since they run build scripts on install and may be unpinned.  
  Tech: npm,yarn. Method: config + pattern. Detect: dependencies, devDependencies, optionalDependencies values matching git://, git+ssh://, git+https://, github:, user/repo, http(s)://...tgz, file:, link:, ../path; lockfile git and tarball entries; missing commit-ish means default branch; #semver: ranges; npm major below 11 with a git dependency (git dependency prepare runs even with --ignore-scripts)  
  Existing: hardening H36 (git and tarball in lockfiles). Sources: [1](./sources.md#s1) [19](./sources.md#s19)
- **D12-025** Transitive dependencies cannot come from git repositories or tarball URLs.  
  Tech: pnpm. Method: config. Detect: pnpm-workspace.yaml blockExoticSubdeps must not be false (default true); lockfile resolutions with tarball: https://...tgz not on the registry or repo: git URLs  
  Existing: none. Sources: [14](./sources.md#s14) [20](./sources.md#s20)
- **D12-024** npm is configured to refuse git-sourced dependencies.  
  Tech: npm. Method: config. Detect: .npmrc allow-git=none (npm 11.10+) or root; flag git+https://, git+ssh://, github:user/repo specs in package.json dependencies  
  Existing: none. Sources: [14](./sources.md#s14)
- **D12-026** Bundled dependencies are intentional and reviewed because they bypass registry resolution for consumers.  
  Tech: npm. Method: config. Detect: package.json bundleDependencies or bundledDependencies (array or true); lockfile entries with inBundle: true  
  Existing: none. Sources: [19](./sources.md#s19)
- **D12-027** @opennextjs/cloudflare is installed from the npm registry at a released version, not from a pkg.pr.new prerelease URL.  
  Tech: next,cloudflare,npm. Method: dependency. Detect: package.json or lockfile dependency value starting with https://pkg.pr.new/ for @opennextjs/cloudflare  
  Existing: none. Sources: [29](./sources.md#s29)

<a id="c77"></a>
## C77 CI/CD pipeline security (CWE-1357, OWASP A08)

- **D12-092** Third-party actions, orbs, CI plugins and images are pinned to an immutable reference such as a full commit SHA.  
  Tech: ci,docker. Method: pattern + config + lint. Detect: uses: owner/action@v3, @main or any ref that is not a 40-hex SHA; GitLab include: remote without ref pin; Jenkins plugin without version; docker images in workflows; local ./ actions and docker:// refs need digest; zizmor on .github/workflows; pinact; IaC referencing latest tags  
  Existing: keur KEUR-CICD-001, SC-SEC-012, SCA-060. Sources: [1](./sources.md#s1) [15](./sources.md#s15) [16](./sources.md#s16) [17](./sources.md#s17) [47](./sources.md#s47)
- **D12-097** Every workflow declares read-only top-level permissions and tokens get minimum rights, denied by default; install and test jobs get no secrets.  
  Tech: ci. Method: config + pattern. Detect: workflow lacks top-level permissions: or has permissions: write-all; fix permissions: read-all, permissions: {} or contents: read at top with job-level overrides; GitLab job token allowlist (ci_job_token_scope_enabled)  
  Existing: keur KEUR-CICD-003. Sources: [1](./sources.md#s1) [17](./sources.md#s17) [18](./sources.md#s18) [47](./sources.md#s47)
- **D12-094** Workflows triggered by pull_request_target or workflow_run do not check out or run pull request code, and secrets are not exposed to fork PRs.  
  Tech: ci. Method: pattern + config. Detect: on: pull_request_target or workflow_run with actions/checkout ref: ${{ github.event.pull_request.head.sha }}, head.ref or github.head_ref; secrets passed to fork PR jobs; GitLab variables not protected  
  Existing: keur CICD-SEC-010, SCA-022. Sources: [1](./sources.md#s1) [17](./sources.md#s17) [47](./sources.md#s47)
- **D12-095** Untrusted GitHub context values and user-controlled build parameters are not interpolated into run: scripts.  
  Tech: ci. Method: pattern + config. Detect: run: blocks containing ${{ github.event.issue.title }}, issue.body, pull_request.title, pull_request.body, pull_request.head.ref, head.label, head_commit.message, comment.body, commits[*].message, author.email, github.head_ref; workflow_dispatch inputs as ${{ inputs.* }} inside run:; GitLab variables passed into script unquoted; fix is env: indirection then "$VAR"  
  Existing: keur KEUR-CICD-002, CICD-SEC-011, SCA-076. Sources: [1](./sources.md#s1) [17](./sources.md#s17) [47](./sources.md#s47)
- **D12-101** The default and release branches are protected: reviews required, no force push or deletion, status checks, signed commits.  
  Tech: ci. Method: external. Detect: GitHub branch protection or rulesets; GitLab protected branches and merge request approvals: allow_force_pushes false, allow_deletions false, required_approving_review_count >= 1 (2 for tier 4), require_code_owner_reviews, required_status_checks, dismiss_stale_reviews, enforce_admins, require_last_push_approval, required_signatures  
  Existing: none. Sources: [1](./sources.md#s1) [16](./sources.md#s16) [17](./sources.md#s17)
- **D12-004** Vendor reviews or contracts for marketing tags require evidence of code security and integrity monitoring.  
  Tech: web. Method: process. Detect: vendor register entries per third-party tag with owner, data shared, review date  
  Existing: none. Sources: [1](./sources.md#s1)
- **D12-093** Renovate is configured to convert Dockerfile and action pins to digests.  
  Tech: docker,ci. Method: config. Detect: renovate.json packageRules or extends with helpers:pinGitHubActionDigests, docker:pinDigests, pinDigests: true  
  Existing: none. Sources: [17](./sources.md#s17)
- **D12-096** Workflows do not log the github context or secrets.  
  Tech: ci. Method: pattern. Detect: run: echo ${{ toJSON(github) }}, echo ${{ secrets.* }}, env \| sort, set -x with secrets  
  Existing: none. Sources: [17](./sources.md#s17)
- **D12-098** The GITHUB_TOKEN default permission for the repository is read-only.  
  Tech: ci. Method: config + external. Detect: repository Actions setting for default workflow permissions; per workflow permissions: block present  
  Existing: keur KEUR-CICD-003 (workflow block only). Sources: [47](./sources.md#s47)
- **D12-099** Sensitive write permissions are limited to the jobs that need them.  
  Tech: ci. Method: config. Detect: job permissions with actions: write, checks: write, contents: write, deployments: write, packages: write, security-events: write, statuses: write outside packaging or SARIF upload jobs  
  Existing: none. Sources: [17](./sources.md#s17)
- **D12-100** Pipelines authenticate to cloud providers with short-lived OIDC tokens, not stored long-lived access keys.  
  Tech: ci. Method: config. Detect: CI variables or workflow env holding AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY; absence of id_tokens (GitLab) or permissions: id-token: write (GitHub) with aws-actions/configure-aws-credentials role-to-assume  
  Existing: none. Sources: [1](./sources.md#s1)
- **D12-102** Pipeline configuration and build scripts live in version control and changes to them need review.  
  Tech: ci. Method: config + process. Detect: .github/workflows/*.yml, .gitlab-ci.yml, Jenkinsfile tracked; CODEOWNERS entries for .github/, .gitlab-ci.yml, Jenkinsfile; protected variables only on protected branches  
  Existing: none. Sources: [1](./sources.md#s1)
- **D12-103** Repository rules define no bypass actors that weaken enforce_admins.  
  Tech: ci. Method: external. Detect: ruleset bypass_actors list non-empty  
  Existing: none. Sources: [17](./sources.md#s17)
- **D12-104** Recent merged changes had an approval or a merger different from the committer; bot reviews do not count.  
  Tech: ci. Method: external. Detect: last ~30 commits: PR approvals via GitHub/GitLab API, merger differs from committer, unreviewed human changes  
  Existing: none. Sources: [17](./sources.md#s17)
- **D12-105** Cache write tokens are not usable by anyone with direct push to a protected branch.  
  Tech: ci. Method: external. Detect: branch protection settings in the git provider  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-106** Auto-merge is not used and review before merge cannot be bypassed.  
  Tech: ci. Method: config + external. Detect: GitHub auto-merge enabled, branch rule without required reviewers, dependabot auto-merge workflow using gh pr merge --auto without checks  
  Existing: none. Sources: [1](./sources.md#s1)
- **D12-107** Builds run in fresh isolated environments, not reused self-hosted runners with shared caches.  
  Tech: ci,docker. Method: config. Detect: GitHub runs-on: self-hosted without ephemeral runner; shared cache keys across trust levels; docker build reusing a long-lived volume  
  Existing: none. Sources: [1](./sources.md#s1)
- **D12-108** Forking of private repos and making repos public is restricted and MFA is enforced.  
  Tech: ci. Method: external. Detect: organisation settings members_can_fork_private_repositories, members_can_change_repo_visibility, two_factor_requirement_enabled  
  Existing: none. Sources: [1](./sources.md#s1)
- **D12-109** Pipeline jobs do not run containers with the privileged flag.  
  Tech: ci,docker. Method: config + pattern. Detect: docker run --privileged; services with privileged: true in .gitlab-ci.yml; privileged = true in gitlab-runner config.toml; DinD without need  
  Existing: none. Sources: [1](./sources.md#s1)
- **D12-110** Production deployment needs manual approval and review.  
  Tech: ci. Method: config. Detect: GitHub environments with required_reviewers; GitLab when: manual on deploy:production; no unconditional deploy on push to main  
  Existing: none. Sources: [1](./sources.md#s1)
- **D12-111** CI platform communications use TLS 1.2 or higher and access is restricted by IP where possible.  
  Tech: ci. Method: external. Detect: SCM webhook URLs https only; runner API endpoints TLS config; IP allowlist on the CI server  
  Existing: none. Sources: [1](./sources.md#s1)
- **D12-112** Repository webhooks are configured with a secret token that the receiver verifies.  
  Tech: ci. Method: external. Detect: GitHub hooks API config.secret present for each hook; receiver verifies X-Hub-Signature-256 with timing-safe compare  
  Existing: none. Sources: [17](./sources.md#s17)
- **D12-113** Release and build pipelines are protected: only release roles change scripts, runners and hosting config, and artifacts are integrity checked.  
  Tech: node,ci. Method: process + external. Detect: write access to build or release repos limited to a small group; checksums or signatures published for release artifacts; pipeline definitions under code review  
  Existing: none. Sources: [11](./sources.md#s11)
- **D12-114** A workflow_dispatch trigger on a publish workflow lets an attacker publish from a chosen branch via the API.  
  Tech: ci. Method: pattern + review. Detect: workflow with workflow_dispatch trigger and a job that runs npm publish or deploy  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-115** Pipelines from external contributors require approval before running with secrets.  
  Tech: ci. Method: external. Detect: GitHub or GitLab setting for approving workflow runs from outside collaborators  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-116** No generated or opaque binary executables are committed to the repository.  
  Tech: ci,node. Method: pattern. Detect: git ls-files with ELF/Mach-O/PE magic, *.exe, *.dll, *.so, *.jar, *.class, *.wasm blobs, committed minified bundles; scorecard probes hasBinaryArtifacts and hasUnverifiedBinaryArtifacts  
  Existing: none. Sources: [17](./sources.md#s17)
- **D12-117** SCA tooling runs early in development and in the pipeline.  
  Tech: ci. Method: config + process. Detect: missing npm audit, osv-scanner, Dependabot or Snyk step in .gitlab-ci.yml or .github/workflows  
  Existing: none. Sources: [7](./sources.md#s7)
- **D12-118** Shell or script programs embedded in CI run blocks, Dockerfile RUN chains or host strings are not used, since they cannot be tested and are a command injection surface.  
  Tech: node,ci,docker. Method: pattern. Detect: multi-line run: scripts in CI files; sh -c with interpolated values; long RUN chains in Dockerfiles  
  Existing: keur QUAL-033, QUAL-034, SH-QUAL-021. Sources: [47](./sources.md#s47)
- **D12-121** CI/CD pipelines control access, separate duties and protect secrets and artifacts.  
  Tech: ci. Method: config. Detect: pull_request_target with checkout of PR code, actions not pinned to SHA, workflow permissions write-all, self-hosted runners for public repos, secrets echoed, unprotected deploy jobs in GitLab CI  
  Existing: keur CI rules. Sources: [4](./sources.md#s4)
- **D12-122** Message boundaries are consistent across proxy and app so request smuggling is not possible.  
  Tech: node,express,web. Method: config + dependency + dynamic. Detect: old Node.js versions with llhttp bugs; --insecure-http-parser flag; insecureHTTPParser:true in http.createServer; proxies not normalizing Transfer-Encoding and Content-Length  
  Existing: none. Sources: [2](./sources.md#s2)
- **D12-123** Read-write Nx Cloud tokens are not available to pull request or unprotected branch pipelines, and the shared remote cache is not writable by untrusted actors.  
  Tech: node,ci. Method: config + external + review. Detect: NX_CLOUD_ACCESS_TOKEN used in jobs that run for merge requests or forks; token scope read-only there; remote cache enabled with write tokens available to contributors outside the trusted set  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-124** The Nx Cloud workspace access level for unauthenticated users is not read-write.  
  Tech: ci. Method: external. Detect: Nx Cloud workspace settings, default access level  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-125** A cache directory is not moved to a network share, which breaks cache immutability and permits direct poisoning.  
  Tech: node,ci. Method: config + review. Detect: cacheDirectory in nx.json pointing outside the workspace or to a mounted share  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-126** NX_CLOUD_NO_TIMEOUTS is not set permanently, since it hides connectivity and trust problems with the cache.  
  Tech: ci. Method: pattern. Detect: NX_CLOUD_NO_TIMEOUTS=true in CI files, Dockerfiles or .env  
  Existing: none. Sources: [47](./sources.md#s47)
- **D12-127** Deploy jobs do not publish artifacts straight from the cache.  
  Tech: ci. Method: pattern. Detect: deploy or publish target in CI run without --skip-nx-cache or --no-cloud  
  Existing: none. Sources: [47](./sources.md#s47)

<a id="c82"></a>
## C82 Source integrity (Trojan Source, invisible characters) (CWE-1007, OWASP A08)

- **D12-082** Source files contain no unicode bidirectional control characters that reorder displayed code (Trojan Source).  
  Tech: node,js,ts. Method: lint + pattern. Detect: U+061C, U+200E, U+200F, U+202A to U+202E, U+2066 to U+2069 in strings, comments, templates; zero width characters in .js/.ts files; eslint-plugin-anti-trojan-source  
  Existing: eslint security/detect-bidi-characters. Sources: [12](./sources.md#s12) [40](./sources.md#s40)
- **D12-083** Source files contain no invisible characters that render as empty space and can hide identifiers or logic.  
  Tech: node,js,ts. Method: lint + pattern. Detect: tokens scanned for U+3164 (Hangul filler) and U+FFA0 (halfwidth Hangul filler); escaped forms like "\u3164" in text are not flagged  
  Existing: eslint security/detect-invisible-characters. Sources: [40](./sources.md#s40)
