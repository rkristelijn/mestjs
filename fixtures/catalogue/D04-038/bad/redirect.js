// catalogue D04-038, bad form. INTENTIONAL (CWE-601): substring host check.
const express = require('express');
const app = express();

app.get('/out', (req, res) => {
  const target = req.query.to;
  if (target.includes('mysite.example.invalid')) {
    return res.redirect(target);
  }
  res.sendStatus(400);
});
