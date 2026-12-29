// catalogue D04-070, safe form: role read from the verified token claims.
import { Request, Response, NextFunction } from 'express';

export function adminOnly(req: any, res: Response, next: NextFunction) {
  if (req.auth.role === 'admin') return next();
  res.status(403).end();
}
