// catalogue D08-003, bad form. INTENTIONAL (CWE-778): failed login branch not logged.
import express from 'express';
const app = express();
app.post('/login', async (req, res) => {
  const user = await verify(req.body.user, req.body.password);
  if (!user) return res.status(401).end();
  res.json({ ok: true });
});
