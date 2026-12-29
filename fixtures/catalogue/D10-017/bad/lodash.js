// catalogue D10-017, bad form. INTENTIONAL (CWE-834): lodash iteration over user-controlled object.
const _ = require('lodash');

app.post('/tags', (req, res) => {
  const out = [];
  _.times(req.body.items.length, (i) => out.push(normalise(req.body.items[i])));
  res.json(out);
});
