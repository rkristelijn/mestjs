// catalogue D09-047, bad form. INTENTIONAL (CWE-693): isolation needed, COEP missing.
import type { Response } from 'express';

export function page(res: Response) {
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.send('<script>const b = new SharedArrayBuffer(1024);</script>');
}
