// catalogue D01-083, safe form: view from an allowlist, locals by field.
const express = require('express');
const app = express();
const PAGES = new Set(['home', 'about']);

app.get('/page/:page', (req, res) => {
  if (!PAGES.has(req.params.page)) return res.sendStatus(404);
  res.render(req.params.page, { title: String(req.query.title) });
});
