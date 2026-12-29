// catalogue D09-017, bad form. INTENTIONAL (CWE-693): CSP without report endpoint.
import type { Response } from 'express';

export function page(res: Response) {
  res.setHeader('Content-Security-Policy', "default-src 'self'; frame-ancestors 'none'");
  res.send('ok');
}
