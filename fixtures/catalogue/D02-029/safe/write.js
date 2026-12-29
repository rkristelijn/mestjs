// catalogue D02-029, safe form: key allow-list checked on the same line as the write.
const ALLOWED = new Set(['theme', 'lang']);
app.post('/prefs', (req, res) => {
  if (ALLOWED.has(req.query.key)) prefs[req.query.key] = req.query.value;
  res.sendStatus(204);
});
