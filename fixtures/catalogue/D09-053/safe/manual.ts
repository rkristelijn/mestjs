// catalogue D09-053, safe form: header set to none by hand.
import type { Response } from 'express';

export function page(res: Response) {
  res.setHeader('X-Permitted-Cross-Domain-Policies', 'none');
  res.send('ok');
}
