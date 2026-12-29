import { Body, Controller, Get, Post, Req, Res } from '@nestjs/common';
import type { Request, Response } from 'express';
import * as path from 'path';

/**
 * gaps.controller.ts — flaws the established Node.js scanners find and keur did
 * not (reflected XSS through res.send, res.sendFile with a request path, property
 * injection). Found by mining the scanner ground truth of the keur corpus; see
 * docs/gaps.md. The safe version of each lives in gaps/secure/gaps-secure.ts and
 * is the false-positive guard for the keur rules.
 *
 * mestjs — INTENTIONALLY INSECURE. Do NOT copy any of this into real code.
 *
 * KEUR-EXPECT: EX-SEC-020 EX-SEC-021 KEUR-NODE-013
 * KEUR-CATEGORY: security
 * KEUR-OWASP: A03-injection A01-broken-access-control
 * KEUR-NOTE: self-authored vulnerable fixture (mestjs gaps cluster). The three rules are
 *   new (keur-gaps worktree) and fire on the annotated lines; ./rule-test-gaps.sh checks
 *   they stay silent on gaps/secure.
 */

// Directory the file route is meant to serve from.
const FILES_DIR = path.join(process.cwd(), 'public-files');

// Settings object a client may change: only "theme" is meant to be writable.
const settings: Record<string, unknown> = { theme: 'light', role: 'user' };

@Controller('gaps')
export class GapsController {
  // --- reflected XSS through res.send -----------------------------------------
  @Get('echo')
  echo(@Req() req: Request, @Res() res: Response) {
    // @id MEST-VULN-GAPS-REFLECT
    // INTENTIONAL (EX-SEC-020, CWE-79): a string body is sent as text/html, so the
    // query value is rendered as markup.
    res.send(`<h1>Results for ${req.query.q}</h1>`);
  }

  // --- res.sendFile with a request path ---------------------------------------
  @Get('file')
  file(@Req() req: Request, @Res() res: Response) {
    // @id MEST-VULN-GAPS-SENDFILE
    // INTENTIONAL (EX-SEC-021, CWE-22): path.join resolves ../ before sendFile sees the
    // path, so any readable file on the server can be requested.
    res.sendFile(path.join(FILES_DIR, String(req.query.name)));
  }

  // --- property injection -----------------------------------------------------
  @Post('settings')
  set(@Body() body: { key: string; value: unknown }) {
    // @id MEST-VULN-GAPS-PROPINJ
    // INTENTIONAL (KEUR-NODE-013, CWE-915): the caller names the property, so role can be
    // overwritten, not just theme.
    settings[body.key] = body.value;
    return { ok: true };
  }

  @Get('settings')
  get() {
    return settings;
  }
}
