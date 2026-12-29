// catalogue D10-017, safe form: type and length are checked before the loop.
app.post('/sum', (req, res) => {
  if (!Array.isArray(req.body) || req.body.length > 1000) return res.sendStatus(400);
  let total = 0;
  for (let i = 0; i < req.body.length; i++) {
    total += Number(req.body[i]);
  }
  res.json({ total });
});
