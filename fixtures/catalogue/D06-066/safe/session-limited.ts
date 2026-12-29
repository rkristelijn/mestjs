// catalogue D06-066, safe form: idle maxAge plus absolute limit and store ttl.
import session from 'express-session';
export const sess = session({
  secret: process.env.SESSION_SECRET!,
  rolling: true,
  cookie: { maxAge: 30 * 60_000 },
  store: new RedisStore({ client: redis, ttl: 8 * 3600 }),
});
