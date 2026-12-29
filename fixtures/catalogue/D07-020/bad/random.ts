// catalogue D07-020, bad form. INTENTIONAL (CWE-330): session id from Math.random and time.
import session from 'express-session';

export const mw = session({
  secret: process.env.SESSION_SECRET!,
  genid: () => String(Math.random()) + Date.now(),
});
