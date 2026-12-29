// catalogue D08-075, bad form. INTENTIONAL (CWE-598): token read from query string.
const express = require('express');
const app = express();
app.get('/data', (req, res) => {
  const token = req.query.token;
  res.json(check(token));
});
