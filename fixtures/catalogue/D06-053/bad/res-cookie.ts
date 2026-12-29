// catalogue D06-053, bad form. INTENTIONAL (CWE-614): the session cookie has no Secure flag.
import type { Response } from 'express';
export const setSession = (res: Response, id: string) => res.cookie('sid', id, { httpOnly: true, sameSite: 'lax' });
