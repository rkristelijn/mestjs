// catalogue D08-006, safe form: structured logger, no console calls.
const express = require('express');
const logger = require('./logger');
const app = express();
app.post('/pay', (req, res) => {
  logger.info({ event: 'payment', outcome: 'accepted' });
  res.end();
});
