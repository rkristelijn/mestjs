// catalogue D02-054, bad form. INTENTIONAL (CWE-915): zod 4 loose object keeps unknown keys.
import { z } from 'zod';
import type { FastifyRequest } from 'fastify';
const signup = z.looseObject({ email: z.string(), password: z.string() });
export const handler = (request: FastifyRequest) => signup.parse(request.body);
