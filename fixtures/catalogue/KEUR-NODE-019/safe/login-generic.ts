// catalogue KEUR-NODE-019, safe form: one generic message for every failure.
import type { Request, Response } from 'express';
import { users, verifyPassword } from './users';

const FAILED = 'Invalid username or password';
export async function login(req: Request, res: Response) {
  const user = await users.findByEmail(req.body.email);
  const ok = user ? await verifyPassword(req.body.password, user.passwordHash) : false;
  if (!ok) return res.status(401).json({ error: FAILED });
  res.json({ ok: true });
}
