// catalogue KEUR-NODE-031, safe form: no shell, value validated, -- before the positional value.
import { execa } from 'execa';
import type { Request, Response } from 'express';

export async function checkout(req: Request, res: Response) {
  const branch = String(req.query.branch);
  if (!/^[\w./-]+$/.test(branch) || branch.startsWith('-')) return res.sendStatus(400);
  const { stdout } = await execa('git', ['log', '-1', '--', branch], { shell: false });
  res.send(stdout);
}
