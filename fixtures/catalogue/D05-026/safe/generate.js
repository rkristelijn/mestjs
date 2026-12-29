// catalogue D05-026, safe form: wkhtmltoimage on a fixed URL.
const express = require('express');
const wkhtmltoimage = require('wkhtmltoimage');
const app = express();
app.get('/img', (req, res) => {
  wkhtmltoimage.generate('https://example.invalid/report', { output: 'out.png' });
  res.sendStatus(202);
});
