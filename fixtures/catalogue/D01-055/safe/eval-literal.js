// catalogue D01-055, safe form: eval of a string literal only.
const express = require('express');
const app = express();

app.get('/calc', (req, res) => {
  const result = eval('2 + 2');
  res.send(String(result) + req.query.expr);
});
