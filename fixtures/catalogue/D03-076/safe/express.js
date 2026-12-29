// catalogue D03-076, safe form: plain text type and nosniff set before sending user text.
const express = require('express');
const app = express();

app.get('/hello/:name', (req, res) => {
  res.set('X-Content-Type-Options', 'nosniff');
  res.type('text/plain').send('Hello ' + req.params.name);
});
