// catalogue D05-028, bad form. INTENTIONAL (CWE-918): req.query url to wkhtmltopdf.
const express = require('express');
const wkhtmltopdf = require('wkhtmltopdf');
const app = express();
app.get('/pdf', (req, res) => {
  wkhtmltopdf(req.query.url).pipe(res);
});
