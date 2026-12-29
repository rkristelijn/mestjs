// catalogue D02-054, safe form: zod 4 strict object; .passthrough() is not used here.
import { z } from 'zod';
export const Profile = z.strictObject({ name: z.string() });
