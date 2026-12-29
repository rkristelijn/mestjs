// catalogue D06-064, bad form. INTENTIONAL (CWE-200): default cookie name reveals the framework.
import session from 'express-session';
import { RedisStore } from 'connect-redis';
export const sessions = (store: RedisStore) =>
  session({ store, secret: process.env.SESSION_SECRET!, resave: false, saveUninitialized: false,
    cookie: { secure: true, httpOnly: true, sameSite: 'lax' } });
