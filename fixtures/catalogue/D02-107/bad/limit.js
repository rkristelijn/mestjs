// catalogue D02-107, bad form. INTENTIONAL (CWE-1284): coerced number used as size, no checks.
app.get('/buf', (req, res) => {
  const n = parseInt(req.query.size);
  res.send(Buffer.alloc(n));
});
