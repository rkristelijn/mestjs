// catalogue D10-023, safe form: login route sits behind express-rate-limit.
import express from 'express';
import rateLimit from 'express-rate-limit';
import { checkPassword } from './auth';

const app = express();
const loginLimiter = rateLimit({ windowMs: 60_000, limit: 5 });
app.use(express.json());
app.post('/login', loginLimiter, async (req, res) => {
  const ok = await checkPassword(req.body.user, req.body.password);
  res.status(ok ? 200 : 401).end();
});
app.listen(3000);
