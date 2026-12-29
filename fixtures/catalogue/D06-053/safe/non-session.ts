// catalogue D06-053, safe form: a UI preference cookie is not a credential.
import type { Response } from 'express';
export const setTheme = (res: Response, theme: string) => res.cookie('theme', theme, { maxAge: 31536000000, sameSite: 'lax' });
