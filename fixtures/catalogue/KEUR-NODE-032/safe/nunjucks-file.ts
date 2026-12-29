// catalogue KEUR-NODE-032, safe form: a template file on disk, request data only as context.
import nunjucks from 'nunjucks';
import type { Request, Response } from 'express';

const env = new nunjucks.Environment(new nunjucks.FileSystemLoader('views'));
export function preview(req: Request, res: Response) {
  res.send(env.render('preview.njk', { query: req.query.q }));
}
