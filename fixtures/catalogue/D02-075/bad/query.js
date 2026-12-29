// catalogue D02-075, bad form. INTENTIONAL (CWE-843): query value assumed to be a string.
app.get('/find', (req, res) => {
  const name = req.query.name.toLowerCase();
  res.json(users.filter((u) => u.name.toLowerCase().includes(name)));
});
