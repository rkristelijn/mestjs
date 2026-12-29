// catalogue D01-083, safe form: view from an allowlist, locals by field.
const express = require('express');
const app = express();
const PAGES = new Set(['home', 'about']);

app.get('/page/:page', (req, res) => {
  const page = String(req.params.page);
  if (!PAGES.has(page)) return res.sendStatus(404);
  res.render(page, { title: String(req.query.title) });
});
