// catalogue D03-034, bad form. INTENTIONAL (CWE-79): request data in HTML body without encoding.
const express = require('express');
const app = express();

app.get('/search', (req, res) => {
  res.send(`<h2>Results for ${req.query.q}</h2>`);
});
