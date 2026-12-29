// catalogue D06-017, safe form: a 404 for a missing resource that is not a login flow.
app.get('/users/:id', async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ error: 'user not found' });
  res.json(user);
});
