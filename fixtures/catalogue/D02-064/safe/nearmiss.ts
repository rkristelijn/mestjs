// catalogue D02-064, safe form: two different values each decoded once.
import express from 'express';
const app = express();
app.get('/h', (req, res) => {
  const a = decodeURIComponent(String(req.query.a));
  const b = decodeURIComponent(String(req.query.b));
  if (/[\r\n]/.test(a + b)) return res.sendStatus(400);
  res.setHeader('X-Info', a);
  res.end();
});
