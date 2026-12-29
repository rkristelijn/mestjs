// catalogue D01-083, safe form: fixed view, fields copied one by one.
import express from 'express';
const app = express();

app.post('/show', (req, res) => {
  res.render('show', { name: String(req.body.name), age: Number(req.body.age) });
});
