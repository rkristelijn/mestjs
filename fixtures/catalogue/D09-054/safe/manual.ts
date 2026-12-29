// catalogue D09-054, safe form: X-XSS-Protection set to 0.
import type { Response } from 'express';

export function page(res: Response) {
  res.setHeader('X-XSS-Protection', '0');
  res.send('ok');
}
