// catalogue D06-098, safe form: another library with a jwt() helper, no revocation option in this item.
import { jwt } from 'hono/jwt';
export const auth = jwt({ secret: process.env.JWT_SECRET!, alg: 'HS256' });
