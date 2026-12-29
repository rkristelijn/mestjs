// catalogue D09-051, bad form. INTENTIONAL (CWE-693): X-DNS-Prefetch-Control on.
import type { Response } from 'express';

export function page(res: Response) {
  res.setHeader('X-DNS-Prefetch-Control', 'on');
  res.send('ok');
}
