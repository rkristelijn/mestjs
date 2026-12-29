// catalogue D02-031, safe form: Map keyed by request key.
const counts = new Map();
app.get('/hit', (req, res) => {
  const key = String(req.query.key);
  counts.set(key, (counts.get(key) || 0) + 1);
  res.json(Object.fromEntries(counts));
});
