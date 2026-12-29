// catalogue D06-016, bad form. INTENTIONAL (CWE-204): sign-up tells whether the name exists.
import express from 'express';
const app = express();
app.post('/signup', async (req, res) => {
  const existing = await users.byName(req.body.username);
  if (existing) throw new Error('username already taken');
  res.sendStatus(201);
});
