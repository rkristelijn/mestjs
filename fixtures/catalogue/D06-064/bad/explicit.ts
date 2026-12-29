// catalogue D06-064, bad form. INTENTIONAL (CWE-200): the express-session default name set explicitly.
import session from 'express-session';
export const sessions = (store: session.Store) =>
  session({ name: 'connect.sid', store, secret: process.env.SESSION_SECRET!, resave: false, saveUninitialized: false });
