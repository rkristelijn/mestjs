// catalogue D06-002, safe form: limiter keyed by user and ip, shared store.
import rateLimit from 'express-rate-limit';
export const loginLimiter = rateLimit({
  windowMs: 15 * 60_000,
  max: 5,
  store: new RedisStore({ client: redis }),
  keyGenerator: (req) => `${req.body.user}:${req.ip}`,
});
