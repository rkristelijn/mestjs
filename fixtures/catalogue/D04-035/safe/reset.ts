// catalogue D04-035, safe form: reset link from configured canonical host.
import { Request } from 'express';

export function resetLink(req: Request, token: string) {
  return `${process.env.PUBLIC_BASE_URL}/reset?token=${token}`;
}
