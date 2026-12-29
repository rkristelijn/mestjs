// catalogue KEUR-NODE-019, bad form. INTENTIONAL (CWE-204): different answers for unknown user and wrong password.
import type { Request, Response } from 'express';
import { users, verifyPassword } from './users';

export async function login(req: Request, res: Response) {
  const user = await users.findByEmail(req.body.email);
  if (!user) return res.status(401).json({ error: 'Unknown user' });
  if (!(await verifyPassword(req.body.password, user.passwordHash))) {
    return res.status(401).json({ error: 'Wrong password' });
  }
  res.json({ ok: true });
}
