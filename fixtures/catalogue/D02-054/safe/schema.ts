// catalogue D02-054, safe form: unknown keys are rejected.
import { z } from 'zod';
import type { Request, Response } from 'express';
const UpdateProfileBody = z.object({ name: z.string().max(100), bio: z.string().max(500) }).strict();
export const update = (req: Request, res: Response) => {
  const data = UpdateProfileBody.parse(req.body);
  res.json(data);
};
