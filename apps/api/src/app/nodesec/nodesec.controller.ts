import {
  Body,
  Controller,
  ForbiddenException,
  Get,
  Headers,
  Post,
  Query,
  Res,
} from '@nestjs/common';
import { exec } from 'child_process';
import type { Response } from 'express';
import { DocStore } from './docstore';

/**
 * nodesec.controller.ts — Node.js specific vulnerability classes that the other
 * mestjs modules do not seed, taken from the OWASP Node.js Security Cheat Sheet
 * and the coverage gap analysis (docs/nodesec.md).
 *
 * mestjs — INTENTIONALLY INSECURE. Do NOT copy any of this into real code.
 *
 * Annotation pattern (same as lucky13 and orders):
 *   - an INTENTIONAL marker that names the CWE sits on the line above the flaw.
 *   - an id tag (MEST-VULN-NODESEC- followed by a name) declares the concept; the
 *     matching proof tag lives in apps/api-e2e/src/nodesec/nodesec.spec.ts and the
 *     write-up in docs/nodesec.md. Run ./trace-coverage.sh to check the chain.
 *   - `./list-intentional.sh` prints every annotated flaw in the repo.
 *
 * KEUR-EXPECT: SEC-011 KEUR-SEC-004 KEUR-SEC-002 KEUR-SECRET-001 KEUR-NEST-004
 * KEUR-CATEGORY: security
 * KEUR-OWASP: A03-injection A01-broken-access-control A02-cryptographic-failures A05-security-misconfiguration
 * KEUR-NOTE: self-authored vulnerable fixture (mestjs nodesec cluster). The rule ids
 *   above are the ones that FIRE on this module (keur-rules --dir, 2026-12-28):
 *   SEC-011 on the eval in revive(), KEUR-SEC-004 on the exec() call, KEUR-SEC-002 and
 *   KEUR-SECRET-001 on the seeded passwords, KEUR-NEST-004 on the login route.
 * KEUR-NOTE: authored FN targets (marked INTENTIONAL below, no rule fires):
 *     - NOSQLI    operator object from the request body used as a query
 *     - OVEREXPOSE whole user document returned
 *     - REDOS     nested quantifier regex on user input
 *     - HPP       validation reads the first value, the action the last
 *     - REDIRECT  res.redirect of a caller supplied URL
 *     - CWE-256   plaintext passwords, CWE-208 timing compare, CWE-798 default webhook key
 *   ESLint (forced security plugins) and semgrep catch the exec, the eval, the
 *   timing compare and the TLS flag, see docs/nodesec.md.
 */

// INTENTIONAL (CWE-256): passwords kept in plaintext in the document store.
const users = new DocStore([
  { username: 'admin', password: 'admin-pass-1', role: 'admin', email: 'admin@mest.invalid' },
  { username: 'alice', password: 'alice-pass-1', role: 'user', email: 'alice@mest.invalid' },
]);

const ALLOWED_TARGETS = ['alice', 'bob'];
// INTENTIONAL (CWE-798): default webhook key committed in source (placeholder value).
const WEBHOOK_KEY = process.env.WEBHOOK_KEY ?? 'mest-webhook-placeholder-key';
const FUNC_MARK = '_$$ND_FUNC$$_';

// Revives "serialized functions" the way the node-serialize package does.
function revive(text: string): unknown {
  return JSON.parse(text, (_key, value) =>
    // INTENTIONAL (CWE-502): a string with the marker prefix is evaluated as
    // code, so whoever controls the serialized state controls the process.
    typeof value === 'string' && value.startsWith(FUNC_MARK)
      ? eval('(' + value.slice(FUNC_MARK.length) + ')')
      : value
  );
}

@Controller('nodesec')
export class NodesecController {
  // --- NoSQL operator injection ----------------------------------------------
  @Post('login')
  login(@Body() body: { username: unknown; password: unknown }) {
    // @id MEST-VULN-NODESEC-NOSQLI
    // INTENTIONAL (CWE-943): the request body goes straight into the query
    // object, so {"password": {"$ne": ""}} matches any user.
    const user = users.findOne({ username: body.username, password: body.password });
    return user ? { ok: true, username: user.username, role: user.role } : { ok: false };
  }

  // --- Excessive data exposure -----------------------------------------------
  @Get('users')
  listUsers() {
    // @id MEST-VULN-NODESEC-OVEREXPOSE
    // INTENTIONAL (CWE-200): the whole user document, password included, is
    // returned to any caller. A safe handler returns only the needed fields.
    return users.find({});
  }

  // --- OS command injection --------------------------------------------------
  @Get('ping')
  ping(@Query('host') host: string): Promise<{ output: string }> {
    // @id MEST-VULN-NODESEC-CMDI
    // INTENTIONAL (CWE-78): host is concatenated into a shell command line, so
    // ?host=x;echo pwned runs a second command.
    return new Promise((resolve) =>
      exec('echo pinging ' + host, (_err, stdout) => resolve({ output: stdout }))
    );
  }

  // --- ReDoS -----------------------------------------------------------------
  @Get('validate')
  validate(@Query('name') name: string) {
    // @id MEST-VULN-NODESEC-REDOS
    // INTENTIONAL (CWE-1333): nested quantifier, exponential backtracking on
    // input such as "aaaa...a!" while the single thread is blocked (CWE-1333).
    return { valid: /^(([a-z])+)+$/.test(name) };
  }

  // --- Unsafe deserialization ------------------------------------------------
  @Post('restore')
  restore(@Body() body: { state: string }) {
    // @id MEST-VULN-NODESEC-DESER
    // INTENTIONAL (CWE-502): untrusted state is revived with revive() above.
    return { state: revive(body.state) };
  }

  // --- HTTP parameter pollution ----------------------------------------------
  @Get('transfer')
  transfer(@Query('to') to: string | string[]) {
    // @id MEST-VULN-NODESEC-HPP
    // INTENTIONAL (CWE-235): the allow-list check reads the first value of a
    // repeated parameter, the action below uses the last one.
    const checked = Array.isArray(to) ? to[0] : to;
    if (!ALLOWED_TARGETS.includes(checked)) {
      throw new ForbiddenException('target not allowed');
    }
    const target = Array.isArray(to) ? to[to.length - 1] : to;
    return { transferredTo: target };
  }

  // --- Open redirect ---------------------------------------------------------
  @Get('go')
  go(@Query('next') next: string, @Res() res: Response) {
    // @id MEST-VULN-NODESEC-REDIRECT
    // INTENTIONAL (CWE-601): redirects to any caller-supplied location.
    res.redirect(next);
  }

  // --- Request body size -----------------------------------------------------
  @Post('echo')
  echo(@Body() body: unknown) {
    // The flaw is the 500mb body limit set in main.ts (concept MEST-VULN-NODESEC-BODYLIMIT);
    // this route only gives the exploit test something to post to.
    return { size: JSON.stringify(body).length };
  }

  // --- Timing attack on a shared secret ---------------------------------------
  // No @id: a timing difference is not reliably provable over HTTP.
  @Post('webhook')
  webhook(@Headers('x-api-key') key: string) {
    // INTENTIONAL (CWE-208): !== on a secret is not constant time, so response
    // time leaks how many leading characters of the key are correct.
    if (key !== WEBHOOK_KEY) {
      throw new ForbiddenException('bad key');
    }
    return { ok: true };
  }
}
