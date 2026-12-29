// catalogue D07-020, safe form: genid from CSPRNG.
import session from 'express-session';
import { randomBytes } from 'node:crypto';

export const mw = session({
  secret: process.env.SESSION_SECRET!,
  genid: () => randomBytes(32).toString('hex'),
});
