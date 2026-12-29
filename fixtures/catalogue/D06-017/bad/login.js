// catalogue D06-017, bad form. INTENTIONAL (CWE-204): different errors for user and password.
app.post('/login', async (req, res) => {
  const user = await User.findOne({ name: req.body.name });
  if (!user) return res.status(404).json({ error: 'user not found' });
  if (!(await user.check(req.body.password))) return res.status(401).json({ error: 'wrong password' });
  res.json({ ok: true });
});
