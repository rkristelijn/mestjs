# supply-chain-lab

Repository configuration with deliberate flaws: package manager settings,
lockfiles, CI workflows, a Dockerfile, environment files and framework config.
It is a target for configuration, supply-chain, CI and container scanners (keur
supply-chain and IaC rules, trivy, checkov, hadolint, osv-scanner and the like).
Everything here is a placeholder: no real secret, no real host (`*.invalid`),
nothing is meant to be installed or run.

> Intentionally insecure. Do not copy. Do not run `npm install` here.

Each flaw carries an `INTENTIONAL (<id>, <CWE>)` comment (JSON files use a
`"//"` key). The id is the keur rule that fires on it, or the item of the
[OWASP npm Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/NPM_Security_Cheat_Sheet.html)
it breaks (`OWASP-NPM-2` is item 2, "Enforce the lockfile"). Flaws without a
named id carry the CWE only.

```bash
./list-intentional.sh fixtures   # every annotated flaw in this directory
```

The lab is not part of the Nx workspace and has no `node_modules`.
