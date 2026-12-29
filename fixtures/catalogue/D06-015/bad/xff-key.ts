// catalogue D06-015, bad form. INTENTIONAL (CWE-348): raw X-Forwarded-For as key.
import rateLimit from 'express-rate-limit';
export const limiter = rateLimit({
  windowMs: 60_000,
  max: 20,
  keyGenerator: (req) => String(req.headers['x-forwarded-for']).split(',')[0],
});
