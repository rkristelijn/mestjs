// catalogue EX-SEC-021, safe form (near-miss): same request value, but sendFile gets a root, so send rejects paths outside it. FICTIONAL.
import path from 'node:path';
import type { Request, Response } from 'express';

const UPLOAD_DIR = path.join(__dirname, 'uploads');

export function getUpload(req: Request, res: Response): void {
  res.sendFile(req.params.name, { root: UPLOAD_DIR });
}
