// catalogue D05-028, safe form: request value only used for the page size option.
import express from 'express';
import wkhtmltopdf from 'wkhtmltopdf';
const app = express();
app.post('/pdf', (req, res) => {
  const size = req.body.size === 'Letter' ? 'Letter' : 'A4';
  wkhtmltopdf('<p>fixed</p>', { pageSize: size }).pipe(res);
});
