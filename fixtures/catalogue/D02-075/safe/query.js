// catalogue D02-075, safe form: type checked before string methods.
app.get('/find', (req, res) => {
  if (typeof req.query.name !== 'string') return res.sendStatus(400);
  const name = req.query.name.toLowerCase();
  res.json(users.filter((u) => u.name.toLowerCase().includes(name)));
});
