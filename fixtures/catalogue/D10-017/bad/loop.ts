// catalogue D10-017, bad form. INTENTIONAL (CWE-834): loop bounded by user-controlled length.
app.post('/sum', (req, res) => {
  let total = 0;
  for (let i = 0; i < req.body.length; i++) {
    total += Number(req.body[i]);
  }
  res.json({ total });
});
