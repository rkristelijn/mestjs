// catalogue D06-016, safe form: identical response, work done in background.
app.post('/reset', async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (user) queue.add('sendReset', { id: user.id });
  res.json({ ok: true });
});
