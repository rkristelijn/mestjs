// catalogue D06-064, bad form. INTENTIONAL (CWE-200): options over several lines, no name.
import session from 'express-session';
export const sessions = (store: session.Store) =>
  session({
    store,
    secret: process.env.SESSION_SECRET!,
    resave: false,
    saveUninitialized: false,
    cookie: { secure: true, httpOnly: true, sameSite: 'lax' },
  });
