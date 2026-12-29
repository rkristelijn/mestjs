// catalogue D10-019, safe form: page size capped with Math.min.
app.get('/items', async (req, res) => {
  const limit = Math.min(Number(req.query.limit) || 20, 100);
  const items = await repo.find({ take: limit });
  res.json(items);
});
