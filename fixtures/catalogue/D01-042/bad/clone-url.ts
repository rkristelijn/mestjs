// catalogue D01-042, bad form. INTENTIONAL (CWE-88): git clone of a caller-chosen URL, no --.
import { spawn } from 'node:child_process';
import type { Request, Response } from 'express';

export function importRepo(req: Request, res: Response) {
  const url = String(req.body.repo);
  const child = spawn('git', ['clone', url, '/srv/repos/import']);
  child.on('close', (code) => res.json({ code }));
}
