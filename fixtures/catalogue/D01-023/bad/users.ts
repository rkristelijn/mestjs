// catalogue D01-023, bad form. INTENTIONAL (CWE-943): the request body is the query filter.
import type { Request, Response } from 'express';
import { User } from './user.model';
export const login = async (req: Request, res: Response) => res.json(await User.findOne(req.body));
