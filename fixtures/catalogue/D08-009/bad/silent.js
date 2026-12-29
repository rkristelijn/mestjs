// catalogue D08-009, bad form. INTENTIONAL (CWE-209): handler returns 500 without any logging.
const express = require('express');
const app = express();
app.use((err, req, res, next) => {
  res.status(500).send('Something broke');
});
