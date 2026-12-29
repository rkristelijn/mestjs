// catalogue D05-063, bad form. INTENTIONAL (CWE-1059): legacy branch, TODO deprecate.
import express from 'express';
const app = express();
app.get('/users', (req, res) => {
  // TODO deprecate
  if (req.query.legacy === 'true') return res.json(oldUsers());
  res.json(users());
});
