// catalogue D06-024, safe form: limiter and Turnstile check before sign-up.
import express from 'express';
const app = express();
app.post('/signup', signupLimiter, async (req, res) => {
  if (!(await verifyTurnstile(req.body.token))) return res.sendStatus(400);
  await users.create(req.body);
  res.sendStatus(201);
});
