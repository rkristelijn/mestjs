// catalogue D02-024, bad form. INTENTIONAL (CWE-1321): request body merged into config.
const _ = require('lodash');
app.post('/settings', (req, res) => {
  const cfg = _.merge({}, defaults, req.body);
  res.json(cfg);
});
