// catalogue D09-026, bad form. INTENTIONAL (CWE-330): nonce is a module constant.
import type { Request, Response, NextFunction } from 'express';

const NONCE = 'r4nd0mvalue';

export function csp(req: Request, res: Response, next: NextFunction) {
  res.setHeader('Content-Security-Policy', `script-src 'nonce-${NONCE}'`);
  next();
}
