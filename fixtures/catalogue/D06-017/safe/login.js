// catalogue D06-017, safe form: one generic message for both failures.
app.post('/login', async (req, res) => {
  const user = await User.findOne({ name: req.body.name });
  const ok = user && (await user.check(req.body.password));
  if (!ok) return res.status(401).json({ error: 'invalid credentials' });
  res.json({ ok: true });
});
