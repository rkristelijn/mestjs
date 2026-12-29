// catalogue D02-031, bad form. INTENTIONAL (CWE-1321): plain object keyed by request key.
const counts = {};
app.get('/hit', (req, res) => {
  const key = req.query.key;
  counts[key] = (counts[key] || 0) + 1;
  res.json(counts);
});
