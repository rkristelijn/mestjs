// catalogue D09-054, bad form. INTENTIONAL (CWE-79): legacy XSS auditor enabled.
import type { Response } from 'express';

export function page(res: Response) {
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.send('ok');
}
