// catalogue D09-016, safe form: enforced header plus a report-only trial policy.
import type { Response } from 'express';

export function page(res: Response) {
  res.setHeader('Content-Security-Policy', "default-src 'self'");
  res.setHeader('Content-Security-Policy-Report-Only', "default-src 'none'");
  res.send('ok');
}
