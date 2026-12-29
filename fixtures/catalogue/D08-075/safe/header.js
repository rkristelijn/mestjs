// catalogue D08-075, safe form: token read from the Authorization header.
const express = require('express');
const app = express();
app.get('/data', (req, res) => {
  const token = req.headers.authorization;
  res.json(check(token));
});
