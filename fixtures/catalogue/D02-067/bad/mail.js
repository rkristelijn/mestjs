// catalogue D02-067, bad form. INTENTIONAL (CWE-93): request values in mail headers.
const nodemailer = require('nodemailer');
app.post('/contact', async (req, res) => {
  await transport.sendMail({ from: req.body.email, to: req.body.to, subject: req.body.subject, text: req.body.msg });
  res.sendStatus(204);
});
