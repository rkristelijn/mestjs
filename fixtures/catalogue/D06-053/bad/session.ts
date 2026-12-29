// catalogue D06-053, bad form. INTENTIONAL (CWE-614): the session cookie is sent over plain http.
import session from 'express-session';
import { RedisStore } from 'connect-redis';
export const sessions = (store: RedisStore) =>
  session({ name: 'sid', store, secret: process.env.SESSION_SECRET!, resave: false, saveUninitialized: false,
    cookie: { secure: false, httpOnly: true, sameSite: 'lax' } });
