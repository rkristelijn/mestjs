// catalogue D10-048, bad form. INTENTIONAL (CWE-362): balance read, checked, then written without a lock.
app.post('/withdraw', async (req, res) => {
  const acct = await db.account.findOne({ id: req.user.id });
  if (acct.balance < req.body.amount) return res.sendStatus(402);
  acct.balance = acct.balance - req.body.amount;
  await db.account.save(acct);
  res.sendStatus(200);
});
