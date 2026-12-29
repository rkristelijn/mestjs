// catalogue D10-023, safe form: global limiter; only the health route is unlimited by design.
import express from 'express';
import { rateLimit } from 'express-rate-limit';

const app = express();
app.use(rateLimit({ windowMs: 60_000, limit: 100 }));
app.get('/healthz', (_req, res) => res.send('ok'));
app.post('/login', (_req, res) => res.sendStatus(401));
app.listen(3000);
