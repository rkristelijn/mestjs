// catalogue D04-070, bad form. INTENTIONAL (CWE-807): role read from a header.
import { Request, Response, NextFunction } from 'express';

export function adminOnly(req: Request, res: Response, next: NextFunction) {
  if (req.headers['x-role'] === 'admin') return next();
  res.status(403).end();
}
