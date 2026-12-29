// catalogue D01-042, safe form: only https URLs, ext disabled, -- before the positional URL.
import { spawn } from 'node:child_process';
import type { Request, Response } from 'express';

export function importRepo(req: Request, res: Response) {
  const url = String(req.body.repo);
  if (!/^https:\/\/[\w.-]+\/[\w./-]+$/.test(url)) return res.sendStatus(400);
  const child = spawn('git', ['-c', 'protocol.allow=never', '-c', 'protocol.https.allow=always', 'clone', '--', url, '/srv/repos/import']);
  child.on('close', (code) => res.json({ code }));
}
