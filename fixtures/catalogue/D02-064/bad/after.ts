// catalogue D02-064, bad form. INTENTIONAL (CWE-174): decode after the validation step.
import express from 'express';
const app = express();
app.get('/h', (req, res) => {
  const v = String(req.query.v);
  if (v.includes('\r\n')) return res.sendStatus(400);
  res.setHeader('X-Info', decodeURIComponent(v));
  res.end();
});
