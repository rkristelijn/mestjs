// catalogue D10-023, bad form. INTENTIONAL (CWE-770): login route has no rate limiter.
import express from 'express';
import { checkPassword } from './auth';

const app = express();
app.use(express.json());
app.post('/login', async (req, res) => {
  const ok = await checkPassword(req.body.user, req.body.password);
  res.status(ok ? 200 : 401).end();
});
app.listen(3000);
