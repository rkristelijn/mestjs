// catalogue D09-061, bad form. INTENTIONAL (CWE-200): X-Powered-By stays on.
import express from 'express';
export const app = express();
app.get('/health', (_req, res) => res.json({ ok: true }));
