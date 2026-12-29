// catalogue D02-067, safe form: raw mail from constants, user text only in the body.
import express from 'express';
const app = express();
app.post('/relay', async (req, res) => {
  const body = String(req.body.msg).replace(/[\r\n]+/g, ' ');
  await transport.sendMail({ raw: `To: support@example.invalid\r\nSubject: Contact\r\n\r\n${body}` });
  res.sendStatus(204);
});
