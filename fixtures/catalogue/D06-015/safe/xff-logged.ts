// catalogue D06-015, safe form: x-forwarded-for only logged, key is req.ip.
import rateLimit from 'express-rate-limit';
export const limiter = rateLimit({
  max: 20,
  keyGenerator: (req) => req.ip,
  handler: (req, res) => { log.info(req.headers['x-forwarded-for']); res.sendStatus(429); },
});
