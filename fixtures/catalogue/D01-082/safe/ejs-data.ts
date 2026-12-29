// catalogue D01-082, safe form: fixed template, input passed as data.
import ejs from 'ejs';
import type { Request, Response } from 'express';

const TEMPLATE = '<p>Hello <%= name %></p>';
export function preview(req: Request, res: Response) {
  res.send(ejs.render(TEMPLATE, { name: req.body.name }));
}
