// catalogue D05-026, safe form: req value only picks the output name after a check.
import express from 'express';
import wkhtmltoimage from 'wkhtmltoimage';
const app = express();
app.get('/img', (req, res) => {
  const ok = /^[a-z0-9]+$/.test(String(req.query.name));
  if (!ok) return res.sendStatus(400);
  wkhtmltoimage.generate('https://example.invalid/report', { output: `${req.query.name}.png` });
  res.sendStatus(202);
});
