// catalogue D05-028, safe form: wkhtmltopdf on a fixed URL.
const express = require('express');
const wkhtmltopdf = require('wkhtmltopdf');
const app = express();
app.get('/pdf', (req, res) => {
  wkhtmltopdf('https://example.invalid/report').pipe(res);
});
