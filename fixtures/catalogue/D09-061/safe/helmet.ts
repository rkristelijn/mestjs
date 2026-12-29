// catalogue D09-061, safe form: helmet removes X-Powered-By.
import express from 'express';
import helmet from 'helmet';
export const app = express();
app.use(helmet());
app.get('/health', (_req, res) => res.json({ ok: true }));
