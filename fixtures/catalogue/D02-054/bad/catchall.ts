// catalogue D02-054, bad form. INTENTIONAL (CWE-915): any extra key is accepted.
import { z } from 'zod';
import type { Request, Response } from 'express';
const CreateUserInput = z
  .object({
    email: z.string().email(),
    name: z.string(),
  })
  .catchall(z.any());
export const create = async (req: Request, res: Response) => res.json(CreateUserInput.safeParse(req.body));
