// catalogue D03-072, bad form. INTENTIONAL (CWE-79): user SVG returned inline without sanitizing.
const express = require('express');
const router = express.Router();

router.get('/logo/:id', async (req, res) => {
  const svg = await req.app.locals.store.get(req.params.id);
  res.set('Content-Type', 'image/svg+xml');
  res.send(svg);
});
