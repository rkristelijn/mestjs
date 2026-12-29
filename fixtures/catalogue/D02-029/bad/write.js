// catalogue D02-029, bad form. INTENTIONAL (CWE-915): request data as property name.
app.post('/prefs', (req, res) => {
  prefs[req.query.key] = req.query.value;
  res.sendStatus(204);
});
