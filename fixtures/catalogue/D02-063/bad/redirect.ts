// catalogue D02-063, bad form. INTENTIONAL (CWE-113): redirect and cookie from query.
import express from 'express';
const app = express();
app.get('/r', (req, res) => {
  res.cookie('last', req.query.last as string);
  res.redirect(req.query.url as string);
});
