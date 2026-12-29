// catalogue D03-037, bad form. INTENTIONAL (CWE-79): request data echoed with res.send.
const express = require('express');
const app = express();

app.get('/greet', (req, res) => {
  res.send('<p>Hi ' + req.query.name + '</p>');
});
