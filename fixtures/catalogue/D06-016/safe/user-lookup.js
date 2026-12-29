// catalogue D06-016, safe form: a 404 for a missing resource that is not a login flow.
app.get('/accounts/:id', async (req, res) => {
  const account = await Account.findById(req.params.id);
  if (!account) return res.status(404).json({ error: 'account not found' });
  res.json(account);
});
