import { Body, Controller, Get, Headers, Post, Query } from '@nestjs/common';
import Database from 'better-sqlite3';
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'crypto';
import * as jwt from 'jsonwebtoken';
import { getDb } from '../db/database';

/**
 * research.controller.ts — flaws taken from the documented antipattern lists
 * (keur research: `nest#N` NestJS, `sqlite#N` SQLite, `jsts#N` JavaScript and
 * TypeScript) that had no fixture yet. See docs/research.md and
 * docs/research-map.md.
 *
 * mestjs — INTENTIONALLY INSECURE. Do NOT copy any of this into real code.
 *
 * Pattern: an INTENTIONAL marker above the flaw names the CWE and the research
 * item; the id tag (MEST-VULN-RESEARCH- plus a name) declares the concept; the
 * proof lives in apps/api-e2e/src/research/research.spec.ts.
 *
 * KEUR-EXPECT: KEUR-SQLI-001
 * KEUR-CATEGORY: security
 * KEUR-OWASP: A03-injection A02-cryptographic-failures A05-security-misconfiguration
 * KEUR-NOTE: self-authored vulnerable fixture (mestjs research cluster), measured with
 *   keur-rules --dir 2026-12-28. KEUR-SQLI-001 fires on the ORDER BY concatenation (TP).
 *   KEUR-NEST-004 and BE-SEC-014 also fire in this file but not on the planted flaws.
 * KEUR-NOTE: authored FN targets, no keur rule fires: ATTACH (sqlite#20, sqlite#28), BLANKSECRET
 *   (nest#44), JWTPII (nest#28), UNSALTED (weak password hash). semgrep reports only a generic
 *   API key on the hash literal; the forced ESLint security plugins report nothing here.
 */

// INTENTIONAL (nest#44, CWE-1188): the secret falls back to an empty string when
// the environment variable is missing, so the app boots and signs with no key.
const COOKIE_SECRET = process.env.RESEARCH_COOKIE_SECRET ?? '';
const TOKEN_KEY = randomBytes(32).toString('hex');

const accounts = new Map<string, string>();

@Controller('research')
export class ResearchController {
  // --- user input as an ORDER BY identifier (nest#39) -------------------------
  @Get('items')
  items(@Query('sort') sort: string) {
    // @id MEST-VULN-RESEARCH-ORDERBY
    // INTENTIONAL (nest#39, CWE-89): parameters cannot bind identifiers, so the
    // sort value is concatenated. A CASE expression turns the ordering into a
    // yes/no oracle for any query ("blind" SQL injection).
    return getDb()
      .prepare('SELECT id, name, price FROM items WHERE id <= 3 ORDER BY ' + sort)
      .all();
  }

  // --- ATTACH DATABASE on an untrusted path (sqlite#20) -----------------------
  @Get('attach')
  attach(@Query('db') db: string) {
    const scratch = new Database(':memory:');
    // INTENTIONAL (sqlite#28, CWE-89): writable_schema lets ordinary DML corrupt
    // sqlite_schema. No @id: nothing can be proven over HTTP without a second
    // database file, the annotation is for the scanners.
    scratch.pragma('writable_schema = ON');
    // @id MEST-VULN-RESEARCH-ATTACH
    // INTENTIONAL (sqlite#20, CWE-73): the path comes from the caller. A path
    // that does not exist is created, so the caller chooses where a file is
    // written; an existing database file is opened and readable through ext.
    scratch.prepare('ATTACH DATABASE ? AS ext').run(db);
    const tables = scratch.prepare('SELECT name FROM ext.sqlite_master').all();
    scratch.close();
    return { attached: db, tables };
  }

  // --- secret that defaults to blank (nest#44) --------------------------------
  @Post('session')
  issue(@Body() body: { user: string }) {
    return { session: `${body.user}.${this.sign(body.user)}` };
  }

  @Get('whoami')
  whoami(@Headers('x-session') session: string) {
    // @id MEST-VULN-RESEARCH-BLANKSECRET
    // INTENTIONAL (nest#44, CWE-1188): with COOKIE_SECRET unset, anyone can
    // compute the signature of any user name (HMAC with an empty key).
    const [user, sig] = String(session ?? '').split('.');
    const expected = Buffer.from(this.sign(user ?? ''));
    const given = Buffer.from(sig ?? '');
    const ok = expected.length === given.length && timingSafeEqual(expected, given);
    return ok ? { user } : { user: null };
  }

  private sign(user: string): string {
    return createHmac('sha256', COOKIE_SECRET).update(user).digest('hex');
  }

  // --- personal data inside a JWT payload (nest#28) ---------------------------
  @Get('token')
  token(@Query('user') user: string) {
    // @id MEST-VULN-RESEARCH-JWTPII
    // INTENTIONAL (nest#28, CWE-312): a JWT is signed, not encrypted; the
    // password hash and a national id (placeholder value) are readable by anyone
    // who holds the token.
    return {
      token: jwt.sign(
        { sub: user, passwordHash: '5f4dcc3b5aa765d61d8327deb882cf99', nationalId: '000-00-0000' },
        TOKEN_KEY,
        { algorithm: 'HS256', expiresIn: '1h' }
      ),
    };
  }

  // --- fast unsalted hash for passwords ---------------------------------------
  @Post('register')
  register(@Body() body: { username: string; password: string }) {
    // @id MEST-VULN-RESEARCH-UNSALTED
    // INTENTIONAL (CWE-916): one round of SHA-256 with no salt. Equal passwords
    // give equal digests and a precomputed table recovers common ones. The
    // response echoes the digest only so the exploit test can compare them.
    const digest = createHash('sha256').update(body.password).digest('hex');
    accounts.set(body.username, digest);
    return { username: body.username, algorithm: 'sha256', digest };
  }
}
