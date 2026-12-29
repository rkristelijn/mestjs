// catalogue D06-016, bad form. INTENTIONAL (CWE-204): reset answers 404 for unknown account.
app.post('/reset', async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) return res.status(404).json({ error: 'user not found' });
  await mail.sendReset(user);
  res.json({ ok: true });
});
