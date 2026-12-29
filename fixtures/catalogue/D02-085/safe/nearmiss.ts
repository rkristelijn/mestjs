// catalogue D02-085, safe form: a regex literal in a validator, routes stay strings.
import express from 'express';
const app = express();
const slug = /^[a-z0-9-]+$/;
app.get('/files/:name', (req, res) => {
  if (!slug.test(req.params.name)) return res.sendStatus(400);
  res.send('ok');
});
