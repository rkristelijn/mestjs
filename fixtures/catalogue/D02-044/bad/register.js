// catalogue D02-044, bad form. INTENTIONAL (CWE-915): request body spread into create.
app.post('/register', async (req, res) => {
  const user = await User.create({ ...req.body });
  res.status(201).json({ id: user.id });
});
