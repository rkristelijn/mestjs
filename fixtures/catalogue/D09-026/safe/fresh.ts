// catalogue D09-026, safe form: fresh random nonce per response.
import { randomBytes } from 'node:crypto';
import type { Request, Response, NextFunction } from 'express';

export function csp(req: Request, res: Response, next: NextFunction) {
  const nonce = randomBytes(16).toString('base64');
  res.locals.nonce = nonce;
  res.setHeader('Content-Security-Policy', `script-src 'nonce-${nonce}'`);
  next();
}
