// catalogue D04-038, safe form: startsWith on a fixed local path, no user url.
const express = require('express');
const app = express();

app.get('/out', (req, res) => {
  const path = '/dashboard';
  if (path.startsWith('/')) {
    return res.redirect(path);
  }
  res.sendStatus(400);
});
