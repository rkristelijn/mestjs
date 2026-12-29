// catalogue D07-066, bad form. INTENTIONAL (CWE-798): literal through a variable.
import { expressjwt } from 'express-jwt';

const secret = 'my-jwt-secret';
const options = { secret, algorithms: ['HS256' as const] };
export const auth = expressjwt(options);
