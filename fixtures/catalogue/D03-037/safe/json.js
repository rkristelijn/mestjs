// catalogue D03-037, safe form: request data returned with res.json.
const express = require('express');
const app = express();

app.get('/greet', (req, res) => {
  res.json({ greeting: 'Hi ' + req.query.name });
});
