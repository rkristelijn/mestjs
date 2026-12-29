// catalogue D02-058, bad form. INTENTIONAL (CWE-200): whole database object returned.
app.get('/me', async (req, res) => {
  const user = await User.findById(req.userId);
  res.json(user);
});
