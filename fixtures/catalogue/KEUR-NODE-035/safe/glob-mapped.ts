// catalogue KEUR-NODE-035, safe form: the request picks a key, the pattern is fixed on the server.
import { glob } from 'glob';
import type { Request, Response } from 'express';

const PATTERNS: Record<string, string> = { images: '**/*.png', docs: '**/*.pdf' };
export async function list(req: Request, res: Response) {
  const pattern = PATTERNS[String(req.query.kind)];
  if (!pattern) return res.sendStatus(400);
  res.json(await glob(pattern, { cwd: '/srv/uploads', nodir: true }));
}
