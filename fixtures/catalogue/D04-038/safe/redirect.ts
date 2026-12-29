// catalogue D04-038, safe form: parse url, compare origin to allowlist.
import { Request, Response } from 'express';

const ALLOWED = new Set(['https://mysite.example.invalid']);

export function go(req: Request, res: Response) {
  const url = new URL(String(req.query.next), 'https://mysite.example.invalid');
  if (ALLOWED.has(url.origin)) {
    return res.redirect(url.toString());
  }
  res.status(400).end();
}
