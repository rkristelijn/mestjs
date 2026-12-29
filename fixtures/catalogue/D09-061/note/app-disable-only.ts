// catalogue D09-061, safe form.
import express from 'express';
export const app = express();
app.disable('x-powered-by');
app.get('/health', (_req, res) => res.json({ ok: true }));
