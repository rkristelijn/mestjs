// catalogue D05-064, safe form: debug route behind admin check, no env dump.
import express from 'express';
import { isAdmin } from './auth';
const app = express();
app.get('/debug', isAdmin, (req, res) => {
  res.json({ uptime: process.uptime() });
});
app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.listen(3000);
