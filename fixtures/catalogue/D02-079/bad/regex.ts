// catalogue D02-079, bad form. INTENTIONAL (CWE-1333): nested quantifier run on query.
import express from 'express';
const app = express();
const EVIL = /^(a+)+$/;
app.get('/check', (req, res) => {
  const input = req.query.v as string;
  res.json({ ok: EVIL.exec(input) !== null });
});
