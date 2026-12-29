// catalogue KEUR-NODE-019, bad form. INTENTIONAL (CWE-204): password reset says the account does not exist.
const { accounts, sendResetMail } = require('./accounts');

module.exports = async (req, res) => {
  const account = await accounts.byEmail(req.body.email);
  if (!account) return res.status(404).send('Email not found');
  await sendResetMail(account, { passwordResetTtl: 900 });
  res.send('Reset mail sent');
};
