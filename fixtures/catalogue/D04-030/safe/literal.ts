// catalogue D04-030, safe form: a fixed target.
import type { Request, Response } from 'express';
export const done = (_req: Request, res: Response) => res.redirect('/account');
