// catalogue D01-023, safe form: the filter is built from typed fields.
import type { Request, Response } from 'express';
import { User } from './user.model';
export const login = async (req: Request, res: Response) => {
  const email = typeof req.body.email === 'string' ? req.body.email : '';
  res.json(await User.findOne({ email }));
};
