// catalogue D01-083, bad form. INTENTIONAL (CWE-22): view name from request.
const express = require('express');
const app = express();

app.get('/page/:page', (req, res) => {
  res.render(req.params.page);
});
app.get('/profile', (req, res) => res.render('profile', req.query));
