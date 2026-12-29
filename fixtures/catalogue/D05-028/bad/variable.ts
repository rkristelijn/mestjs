// catalogue D05-028, bad form. INTENTIONAL (CWE-918): req.body field via a variable.
import express from 'express';
import wkhtmltopdf from 'wkhtmltopdf';
const app = express();
app.post('/pdf', (req, res) => {
  const html = req.body.page.html;
  wkhtmltopdf(html, { pageSize: 'A4' }).pipe(res);
});
