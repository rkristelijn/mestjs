// catalogue KEUR-NODE-035, bad form. INTENTIONAL (CWE-22, CWE-400): the caller sends the glob pattern.
import { glob } from 'glob';
import type { Request, Response } from 'express';

export async function list(req: Request, res: Response) {
  res.json(await glob(req.query.pattern as string, { cwd: '/srv/uploads' }));
}
