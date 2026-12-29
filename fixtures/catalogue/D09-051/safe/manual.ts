// catalogue D09-051, safe form: X-DNS-Prefetch-Control off.
import type { Response } from 'express';

export function page(res: Response) {
  res.setHeader('X-DNS-Prefetch-Control', 'off');
  res.send('ok');
}
