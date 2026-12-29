// catalogue D05-026, bad form. INTENTIONAL (CWE-918): req.body html to wkhtmltoimage.
import express from 'express';
import wkhtmltoimage from 'wkhtmltoimage';
const app = express();
app.post('/img', (req, res) => {
  wkhtmltoimage.generate(req.body.html, { output: 'out.png' });
  res.sendStatus(202);
});
