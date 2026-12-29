// catalogue D10-016, bad form. INTENTIONAL (CWE-400): sync file read and long loop in a handler.
import fs from 'node:fs';
import express from 'express';

const app = express();
app.get('/report', (req, res) => {
  const rows = JSON.parse(fs.readFileSync('/data/big.json', 'utf8'));
  let total = 0;
  for (const r of rows) total += heavy(r);
  res.json({ total });
});
