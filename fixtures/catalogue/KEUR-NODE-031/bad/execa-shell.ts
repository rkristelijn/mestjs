// catalogue KEUR-NODE-031, bad form. INTENTIONAL (CWE-78): execa with shell true and a user branch name.
import { execa } from 'execa';
import type { Request, Response } from 'express';

export async function checkout(req: Request, res: Response) {
  const { stdout } = await execa('git', ['log', '-1', req.query.branch as string], { shell: true });
  res.send(stdout);
}
