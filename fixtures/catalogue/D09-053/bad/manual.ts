// catalogue D09-053, bad form. INTENTIONAL (CWE-693): header set to all by hand.
import type { Response } from 'express';

export function page(res: Response) {
  res.setHeader('X-Permitted-Cross-Domain-Policies', 'all');
  res.send('ok');
}
