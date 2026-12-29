// catalogue D02-079, safe form: evil pattern tested against a constant, RE2 for input.
import express from 'express';
import RE2 from 're2';
const app = express();
const EVIL = /^(a+)+$/;
const selfTest = EVIL.test('aaaa');
app.get('/check', (req, res) => {
  res.json({ ok: new RE2('^(a+)+$').test(String(req.query.v)), selfTest });
});
