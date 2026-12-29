// catalogue D02-070, safe form: forwarded host checked against an allow-list.
import express from 'express';
const app = express();
const HOSTS = new Set(['app.example.invalid']);
app.get('/login', (req, res) => {
  const h = String(req.get('x-forwarded-host'));
  if (!HOSTS.has(h)) return res.sendStatus(400);
  res.redirect(`https://${h}/home`);
});
