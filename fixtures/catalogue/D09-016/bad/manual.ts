// catalogue D09-016, bad form. INTENTIONAL (CWE-693): only the report-only header.
import type { Response } from 'express';

export function page(res: Response) {
  res.setHeader('Content-Security-Policy-Report-Only', "default-src 'self'");
  res.send('ok');
}
