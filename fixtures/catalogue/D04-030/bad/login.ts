// catalogue D04-030, bad form. INTENTIONAL (CWE-601): redirect target from the query string.
import type { Request, Response } from 'express';
export const afterLogin = (req: Request, res: Response) => res.redirect(req.query.next as string);
