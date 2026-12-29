// catalogue D08-009, bad form. INTENTIONAL (CWE-209): 5xx without reference and with log path.
import express from 'express';
const app = express();
app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message, log: '/var/log/app/error.log' });
});
