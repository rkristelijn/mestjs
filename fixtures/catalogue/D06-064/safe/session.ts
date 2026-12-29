// catalogue D06-064, safe form: a neutral cookie name.
import session from 'express-session';
import { RedisStore } from 'connect-redis';
export const sessions = (store: RedisStore) =>
  session({ name: 'sid', store, secret: process.env.SESSION_SECRET!, resave: false, saveUninitialized: false,
    cookie: { secure: true, httpOnly: true, sameSite: 'lax' } });
