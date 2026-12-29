// catalogue D04-030, bad form. INTENTIONAL (CWE-601): redirect target from the form body.
import type { Request, Response } from 'express';
export const done = (req: Request, res: Response) => res.redirect(req.body.returnTo);
