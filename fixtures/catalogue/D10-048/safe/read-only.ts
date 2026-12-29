// catalogue D10-048, safe form: read-only balance lookup, no write after the read.
app.get('/balance', async (req, res) => {
  const acct = await db.account.findOne({ id: req.user.id });
  if (acct.balance < 0) return res.sendStatus(500);
  res.json({ balance: acct.balance });
});
