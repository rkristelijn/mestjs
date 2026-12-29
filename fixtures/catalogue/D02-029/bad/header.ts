// catalogue D02-029, bad form. INTENTIONAL (CWE-113): request data as header name.
import express from 'express';
const app = express();
app.get('/h', (req, res) => {
  res.setHeader(String(req.query.name), 'v');
  res.end();
});
