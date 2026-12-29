// catalogue D02-062, bad form. INTENTIONAL (CWE-134): input used as format string.
const util = require('util');
app.get('/log', (req, res) => {
  console.log(req.query.msg, 'seen');
  console.log(util.format('user ' + req.query.name + ' %s', 'x'));
  res.end();
});
