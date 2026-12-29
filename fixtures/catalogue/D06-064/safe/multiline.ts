// catalogue D06-064, safe form: options over several lines, a neutral name further down.
import session from 'express-session';
export const sessions = (store: session.Store) =>
  session({
    store,
    secret: process.env.SESSION_SECRET!,
    resave: false,
    saveUninitialized: false,
    name: '__Host-sid',
    cookie: { secure: true, httpOnly: true, sameSite: 'lax' },
  });
