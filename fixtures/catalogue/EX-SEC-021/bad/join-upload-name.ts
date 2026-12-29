// catalogue EX-SEC-021, bad form. INTENTIONAL (CWE-22): request value joined into a file path; ../ escapes the upload folder. FICTIONAL.
import path from 'node:path';
import type { Request, Response } from 'express';

export function getUpload(req: Request, res: Response): void {
  res.sendFile(path.join(__dirname, 'uploads', req.params.name));
}
