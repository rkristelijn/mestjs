// catalogue D06-053, safe form: Secure in production, plain http only on localhost.
import type { Response } from 'express';
export const setSession = (res: Response, id: string) =>
  res.cookie('sid', id, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax' });
