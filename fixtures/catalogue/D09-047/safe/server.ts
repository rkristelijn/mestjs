// catalogue D09-047, safe form: COOP and COEP set together for isolation.
import type { Response } from 'express';

export function page(res: Response) {
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.setHeader('Cross-Origin-Embedder-Policy', 'require-corp');
  res.send('<script>const b = new SharedArrayBuffer(1024);</script>');
}
