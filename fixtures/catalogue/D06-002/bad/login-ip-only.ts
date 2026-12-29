// catalogue D06-002, bad form. INTENTIONAL (CWE-307): login limited per IP only.
import rateLimit from 'express-rate-limit';
import express from 'express';
const app = express();
const loginLimiter = rateLimit({ windowMs: 60_000, max: 100, keyGenerator: (req) => req.ip });
app.post('/login', loginLimiter, async (req, res) => {
  const ok = await checkPassword(req.body.user, req.body.password);
  res.status(ok ? 200 : 401).end();
});
