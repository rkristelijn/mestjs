// catalogue D06-098, safe form: isRevoked callback checks the denylist.
import { expressjwt } from 'express-jwt';
export const auth = expressjwt({
  secret: process.env.JWT_SECRET!,
  algorithms: ['HS256'],
  isRevoked: async (req, token) => denylist.has((token?.payload as any).jti),
});
