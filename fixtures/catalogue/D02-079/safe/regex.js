// catalogue D02-079, safe form: linear regex and a length cap on request data.
app.post('/bank', (req, res) => {
  const v = String(req.body.bankRouting);
  const ok = v.length <= 12 && /^[0-9]{9}$/.test(v);
  res.json({ ok });
});
