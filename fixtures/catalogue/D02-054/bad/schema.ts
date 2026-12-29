// catalogue D02-054, bad form. INTENTIONAL (CWE-915): unknown keys such as role pass through.
import { z } from 'zod';
import type { Request, Response } from 'express';
const UpdateProfileBody = z.object({ name: z.string().max(100), bio: z.string().max(500) }).passthrough();
export const update = (req: Request, res: Response) => {
  const data = UpdateProfileBody.parse(req.body);
  res.json(data);
};
