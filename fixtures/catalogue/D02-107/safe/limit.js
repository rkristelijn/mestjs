// catalogue D02-107, safe form: parsed number is range checked before use.
app.get('/buf', (req, res) => {
  const n = Number(req.query.size);
  if (!Number.isSafeInteger(n) || n < 1 || n > 4096) return res.sendStatus(400);
  res.send(Buffer.alloc(n));
});
