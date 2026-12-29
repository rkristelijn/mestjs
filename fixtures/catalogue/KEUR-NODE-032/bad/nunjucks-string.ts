// catalogue KEUR-NODE-032, bad form. INTENTIONAL (CWE-1336): nunjucks renders a user-written template.
import nunjucks from 'nunjucks';
import type { Request, Response } from 'express';

const env = new nunjucks.Environment();
export function preview(req: Request, res: Response) {
  res.send(env.renderString(req.body.template, { site: 'demo' }));
}
