// catalogue D02-021, bad form. INTENTIONAL (CWE-829): dynamic require from query.
import express from 'express';
const app = express();
app.get('/plugin', (req, res) => {
  const mod = require(req.query.x as string);
  res.json(mod.info());
});
