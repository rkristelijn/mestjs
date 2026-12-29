// catalogue D02-054, safe form: a loose schema reads an upstream response body, not request input.
import { z } from 'zod';
const ErrorBody = z.looseObject({ error: z.string() });
export const readError = async (res: globalThis.Response) => ErrorBody.safeParse(await res.json());
