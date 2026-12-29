// catalogue D02-079, bad form. INTENTIONAL (CWE-1333): backtracking regex on request data.
app.post('/bank', (req, res) => {
  const ok = /([0-9]+)+\#/.test(req.body.bankRouting);
  res.json({ ok });
});
