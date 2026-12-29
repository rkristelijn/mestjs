// catalogue D01-061, bad form. INTENTIONAL (CWE-94): request-chosen method.
const express = require('express');
const obj = { start() {}, stop() {} };
const app = express();

app.get('/do', (req, res) => {
  const result = obj[req.query.method](req.query.arg);
  res.send(String(result));
});
