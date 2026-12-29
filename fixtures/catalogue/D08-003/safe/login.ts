// catalogue D08-003, safe form: failure is logged without the password.
import express from 'express';
import logger from './logger';
const app = express();
app.post('/login', async (req, res) => {
  const user = await verify(req.body.user, req.body.password);
  if (!user) {
    logger.warn({ event: 'login', outcome: 'failure', user: req.body.user });
    return res.status(401).end();
  }
  res.json({ ok: true });
});
