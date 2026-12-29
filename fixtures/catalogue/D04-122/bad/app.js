// catalogue D04-122, bad form. INTENTIONAL (CWE-436): exact string, no variants.
const express = require('express');
const app = express();
const auth = require('./auth');

app.use((req, res, next) => {
  if (req.path === '/admin') return auth(req, res, next);
  next();
});
