// catalogue D02-024, safe form: dangerous keys rejected before the merge.
const _ = require('lodash');
const bad = ['__proto__', 'constructor', 'prototype'];
app.post('/settings', (req, res) => {
  if (Object.keys(req.body).some((k) => bad.includes(k))) return res.sendStatus(400);
  res.json(_.merge({}, defaults, req.body));
});
