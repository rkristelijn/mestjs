// catalogue D05-026, bad form. INTENTIONAL (CWE-918): req.query url to wkhtmltoimage.
const express = require('express');
const wkhtmltoimage = require('wkhtmltoimage');
const app = express();
app.get('/img', (req, res) => {
  wkhtmltoimage.generate(req.query.url, { output: 'out.png' });
  res.sendStatus(202);
});
