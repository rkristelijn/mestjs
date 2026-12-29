// catalogue D02-067, safe form: fixed recipient, subject checked for CR LF.
const nodemailer = require('nodemailer');
app.post('/contact', async (req, res) => {
  const subject = String(req.body.subject);
  if (/[\r\n]/.test(subject)) return res.sendStatus(400);
  await transport.sendMail({ from: 'noreply@example.invalid', to: 'support@example.invalid', replyTo: req.body.email, subject, text: req.body.msg });
  res.sendStatus(204);
});
