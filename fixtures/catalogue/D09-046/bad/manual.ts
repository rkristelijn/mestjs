// catalogue D09-046, bad form. INTENTIONAL (CWE-693): COOP set to unsafe-none.
import type { Response } from 'express';

export function page(res: Response) {
  res.setHeader('Cross-Origin-Opener-Policy', 'unsafe-none');
  res.type('html').send('<h1>home</h1>');
}
