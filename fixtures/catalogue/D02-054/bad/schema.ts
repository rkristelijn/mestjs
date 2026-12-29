// catalogue D02-054, bad form. INTENTIONAL (CWE-915): unknown keys such as role pass through.
import { z } from 'zod';
export const Profile = z.object({ name: z.string().max(100), bio: z.string().max(500) }).passthrough();
