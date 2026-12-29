// catalogue D02-064, safe form: decoded once, then validated, then used.
app.get('/go', (req, res) => {
  const v = decodeURIComponent(String(req.query.next));
  if (!/^\/[a-z0-9/_-]*$/.test(v)) return res.sendStatus(400);
  res.redirect(v);
});
