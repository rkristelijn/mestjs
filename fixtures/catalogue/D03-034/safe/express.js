// catalogue D03-034, safe form: value HTML-encoded at the output site.
const express = require('express');
const escapeHtml = require('escape-html');
const app = express();

app.get('/search', (req, res) => {
  res.send(`<h2>Results for ${escapeHtml(req.query.q)}</h2>`);
});
