// catalogue D06-067, safe form: options over several lines, a shared store.
import session from 'express-session';
import { RedisStore } from 'connect-redis';
export const sessions = (client: unknown) =>
  session({
    name: 'sid',
    secret: process.env.SESSION_SECRET!,
    resave: false,
    saveUninitialized: false,
    store: new RedisStore({ client }),
  });
