// catalogue D10-019, bad form. INTENTIONAL (CWE-770): page size taken from the query without a cap.
app.get('/items', async (req, res) => {
  const limit = Number(req.query.limit);
  const items = await repo.find({ take: limit });
  res.json(items);
});
