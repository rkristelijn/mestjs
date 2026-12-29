// catalogue D06-058, bad form. INTENTIONAL (CWE-614): session cookie without __Host- prefix.
import session from 'express-session';
export const sess = session({
  name: 'sid',
  secret: process.env.SESSION_SECRET!,
  cookie: { secure: true, httpOnly: true },
});
