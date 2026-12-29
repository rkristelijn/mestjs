// catalogue D10-048, safe form: transaction with SELECT FOR UPDATE around check and write.
app.post('/withdraw', async (req, res) => {
  await db.transaction(async (tx) => {
    const [acct] = await tx.query('SELECT balance FROM account WHERE id = $1 FOR UPDATE', [req.user.id]);
    if (acct.balance < req.body.amount) throw new HttpError(402);
    await tx.query('UPDATE account SET balance = balance - $1 WHERE id = $2', [req.body.amount, req.user.id]);
  });
  res.sendStatus(200);
});
