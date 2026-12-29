// catalogue D04-038, bad form. INTENTIONAL (CWE-601): startsWith check on url.
import { Request, Response } from 'express';

export function go(req: Request, res: Response) {
  const url = String(req.query.next);
  if (url.startsWith('/')) {
    return res.redirect(url);
  }
  res.status(400).end();
}
