// catalogue D06-035, bad form. INTENTIONAL (CWE-640): recovery by mother's maiden name.
app.post('/recover', async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (user.mothersMaidenName === req.body.answer) return res.json({ reset: true });
  res.sendStatus(401);
});
