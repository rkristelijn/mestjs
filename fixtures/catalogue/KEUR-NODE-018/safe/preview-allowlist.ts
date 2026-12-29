// catalogue KEUR-NODE-018, safe form: the URL is parsed and its host checked against an allow-list.
import axios from 'axios';
import type { Request, Response } from 'express';

const ALLOWED_HOSTS = new Set(['news.example.test', 'blog.example.test']);
export async function preview(req: Request, res: Response) {
  const target = new URL(String(req.body.link));
  if (target.protocol !== 'https:' || !ALLOWED_HOSTS.has(target.hostname)) return res.sendStatus(400);
  const page = await axios.get(target.href, { timeout: 3000 });
  res.json({ length: String(page.data).length });
}
