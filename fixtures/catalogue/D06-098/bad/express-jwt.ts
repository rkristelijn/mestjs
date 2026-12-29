// catalogue D06-098, bad form. INTENTIONAL (CWE-613): express-jwt without isRevoked.
import { expressjwt } from 'express-jwt';
export const auth = expressjwt({
  secret: process.env.JWT_SECRET!,
  algorithms: ['HS256'],
});
