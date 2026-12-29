// catalogue D01-083, bad form. INTENTIONAL (CWE-22): body spread into locals.
import express from 'express';
const app = express();

app.post('/show', (req, res) => {
  res.render('show', { ...req.body });
});
