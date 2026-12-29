// catalogue D02-063, bad form. INTENTIONAL (CWE-113): request value copied into header.
app.get('/lang', (req, res) => {
  res.setHeader('X-Lang', req.query.lang);
  res.end();
});
