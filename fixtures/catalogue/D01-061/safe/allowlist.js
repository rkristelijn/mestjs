// catalogue D01-061, safe form: method name checked against an allowlist, then looked up by a variable.
const express = require('express');
const obj = { start() {}, stop() {} };
const ALLOWED = new Set(['start', 'stop']);
const app = express();

app.get('/do', (req, res) => {
  const method = String(req.query.method);
  if (!ALLOWED.has(method)) return res.sendStatus(400);
  res.send(String(obj[method](req.query.arg)));
});
