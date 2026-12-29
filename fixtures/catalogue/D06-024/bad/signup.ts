// catalogue D06-024, bad form. INTENTIONAL (CWE-799): sign-up without limiter or captcha.
import express from 'express';
const app = express();
app.post('/signup', async (req, res) => {
  await users.create(req.body);
  await mailer.send(req.body.email, 'welcome');
  res.sendStatus(201);
});
