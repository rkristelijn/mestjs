// catalogue D06-067, safe form: sessions live in a shared server-side store.
import session from 'express-session';
import { RedisStore } from 'connect-redis';
export const sessions = (store: RedisStore) =>
  session({ name: 'sid', store, secret: process.env.SESSION_SECRET!, resave: false, saveUninitialized: false,
    cookie: { secure: true, httpOnly: true, sameSite: 'lax' } });
