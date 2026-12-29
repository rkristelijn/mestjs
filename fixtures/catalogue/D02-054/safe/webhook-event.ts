// catalogue D02-054, safe form: a loose schema for third-party data that is read, never persisted as is.
import { z } from 'zod';
export const GithubPushEvent = z.looseObject({ ref: z.string(), repository: z.looseObject({ full_name: z.string() }) });
