// catalogue D06-053, safe form: Secure, HttpOnly, SameSite.
import type { Response } from 'express';
export const setSession = (res: Response, id: string) => res.cookie('sid', id, { httpOnly: true, secure: true, sameSite: 'lax' });
