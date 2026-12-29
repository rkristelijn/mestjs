// catalogue D02-110, safe form: content type checked, 415 otherwise.
const express = require('express');
const app = express();
app.use(express.json());
app.post('/transfer', (req, res) => {
  if (!req.is('application/json')) return res.sendStatus(415);
  res.json(req.body);
});
