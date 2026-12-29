// catalogue D02-054, bad form. INTENTIONAL (CWE-915): any extra key is accepted.
import { z } from 'zod';
export const Profile = z.object({ name: z.string() }).catchall(z.any());
