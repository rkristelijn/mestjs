// catalogue D08-003, bad form. INTENTIONAL (CWE-532): submitted password written to the log.
import express from 'express';
import logger from './logger';
const app = express();
app.post('/login', async (req, res) => {
  const user = await verify(req.body.user, req.body.password);
  if (!user) {
    logger.warn('login failed', req.body.user, req.body.password);
    return res.status(401).end();
  }
  res.json({ ok: true });
});
