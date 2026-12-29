// catalogue D02-107, bad form. INTENTIONAL (CWE-1284): coerced number without int, min, max.
import { z } from 'zod';
export const Query = z.object({
  limit: z.coerce.number(),
  offset: z.coerce.number(),
});
