// catalogue D04-030, safe form: only local paths.
import type { Request, Response } from 'express';
export const afterLogin = (req: Request, res: Response) => {
  const next = String(req.query.next ?? '/');
  res.redirect(next.startsWith('/') && !next.startsWith('//') ? next : '/');
};
