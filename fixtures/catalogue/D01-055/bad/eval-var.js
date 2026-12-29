// catalogue D01-055, bad form. INTENTIONAL (CWE-95): eval of a variable.
const express = require('express');
const app = express();

app.get('/calc', (req, res) => {
  const result = eval(req.query.expr);
  res.send(String(result));
});
