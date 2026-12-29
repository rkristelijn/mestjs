// catalogue D03-076, bad form. INTENTIONAL (CWE-79): user text sent as default HTML type.
const express = require('express');
const app = express();

app.get('/hello/:name', (req, res) => {
  res.send(`<p>Hello ${req.params.name}</p>`);
});
