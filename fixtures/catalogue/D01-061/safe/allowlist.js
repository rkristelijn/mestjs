// catalogue D01-061, safe form: method name checked against an allowlist.
const express = require('express');
const obj = { start() {}, stop() {} };
const ALLOWED = new Set(['start', 'stop']);
const app = express();

app.get('/do', (req, res) => {
  if (!ALLOWED.has(req.query.method)) return res.sendStatus(400);
  res.send(String(obj[req.query.method](req.query.arg)));
});
