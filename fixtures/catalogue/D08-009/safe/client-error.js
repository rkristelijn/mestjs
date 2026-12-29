// catalogue D08-009, safe form: 4xx response, no reference needed.
const express = require('express');
const app = express();
app.use((req, res) => {
  res.status(404).json({ error: 'not found' });
});
