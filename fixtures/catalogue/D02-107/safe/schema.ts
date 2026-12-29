// catalogue D02-107, safe form: coerce with int, min and max bounds.
import { z } from 'zod';
export const Query = z.object({
  limit: z.coerce.number().int().min(1).max(100),
  offset: z.coerce.number().int().min(0).max(10000),
});
