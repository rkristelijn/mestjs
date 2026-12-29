// catalogue D05-064, bad form. INTENTIONAL (CWE-200): public debug and env routes.
import express from 'express';
const app = express();
app.get('/debug', (req, res) => {
  res.json({ env: process.env, mem: process.memoryUsage() });
});
app.get('/actuator/env', (_req, res) => res.json(process.env));
app.listen(3000);
