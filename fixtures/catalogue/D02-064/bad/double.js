// catalogue D02-064, bad form. INTENTIONAL (CWE-174): value decoded twice.
app.get('/go', (req, res) => {
  const once = decodeURIComponent(req.query.next);
  const twice = decodeURIComponent(once);
  res.redirect(twice);
});
