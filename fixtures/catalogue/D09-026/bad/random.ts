// catalogue D09-026, bad form. INTENTIONAL (CWE-330): nonce from Math.random.
import type { Request, Response, NextFunction } from 'express';

export function csp(req: Request, res: Response, next: NextFunction) {
  const nonce = Math.random().toString(36).slice(2);
  res.setHeader('Content-Security-Policy', `script-src 'nonce-${nonce}'`);
  next();
}
