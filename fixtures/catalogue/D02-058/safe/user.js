// catalogue D02-058, safe form: only needed fields are selected and returned.
app.get('/me', async (req, res) => {
  const user = await User.findById(req.userId).select('name email');
  res.json({ name: user.name, email: user.email });
});
