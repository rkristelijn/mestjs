// catalogue D08-006, bad form. INTENTIONAL (CWE-778): console.log used for app logging.
const express = require('express');
const app = express();
app.post('/pay', (req, res) => {
  console.log('payment', req.headers.authorization);
  console.error('failed', req.body.password);
  res.end();
});
