// catalogue D02-029, safe form: key allow-list before the write.
const ALLOWED = new Set(['theme', 'lang']);
app.post('/prefs', (req, res) => {
  if (!ALLOWED.has(req.query.key)) return res.sendStatus(400);
  prefs[req.query.key] = req.query.value;
  res.sendStatus(204);
});
