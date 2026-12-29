// catalogue D10-063, safe form: error handler comes last, after all routes and 404.
const express = require('express');
const app = express();

app.get('/ping', (_req, res) => res.send('pong'));
app.use((_req, res) => res.sendStatus(404));
app.use(function (err, _req, res, _next) {
  console.error(err);
  res.status(500).send('internal error');
});
