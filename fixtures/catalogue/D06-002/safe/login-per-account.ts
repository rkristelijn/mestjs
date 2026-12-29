// catalogue D06-002, safe form: per account counter, lockout and logging.
import express from 'express';
const app = express();
app.post('/login', async (req, res) => {
  const key = `fail:${req.body.user}:${req.ip}`;
  if ((await store.get(key)) >= 5) return res.status(429).end();
  const ok = await checkPassword(req.body.user, req.body.password);
  if (!ok) { await store.incr(key, 900); logger.warn('login failed', { user: req.body.user }); }
  res.status(ok ? 200 : 401).end();
});
