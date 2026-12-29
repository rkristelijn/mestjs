// catalogue D06-016, bad form. INTENTIONAL (CWE-204): registration reveals existing email.
import express from 'express';
const app = express();
app.post('/register', async (req, res) => {
  if (await users.findByEmail(req.body.email)) return res.status(409).json({ error: 'email already registered' });
  res.sendStatus(201);
});
