// catalogue D01-082, bad form. INTENTIONAL (CWE-1336): user string as template.
import ejs from 'ejs';
import type { Request, Response } from 'express';

export function preview(req: Request, res: Response) {
  res.send(ejs.render(req.body.template, { user: req.user }));
}
