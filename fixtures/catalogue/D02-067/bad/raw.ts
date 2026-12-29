// catalogue D02-067, bad form. INTENTIONAL (CWE-93): raw message built from input.
import express from 'express';
const app = express();
app.post('/relay', async (req, res) => {
  await transport.sendMail({ raw: `To: ${req.body.to}\r\nSubject: ${req.body.subject}\r\n\r\nhi` });
  res.sendStatus(204);
});
