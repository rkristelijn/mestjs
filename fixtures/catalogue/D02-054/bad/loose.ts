// catalogue D02-054, bad form. INTENTIONAL (CWE-915): zod 4 loose object keeps unknown keys.
import { z } from 'zod';
export const Profile = z.looseObject({ name: z.string() });
