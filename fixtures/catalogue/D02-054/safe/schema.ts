// catalogue D02-054, safe form: unknown keys are rejected.
import { z } from 'zod';
export const Profile = z.object({ name: z.string().max(100), bio: z.string().max(500) }).strict();
