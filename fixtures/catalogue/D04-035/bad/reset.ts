// catalogue D04-035, bad form. INTENTIONAL (CWE-644): reset link from Host header.
import { Request } from 'express';

export function resetLink(req: Request, token: string) {
  return `https://${req.headers.host}/reset?token=${token}`;
}
