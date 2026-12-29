// catalogue D02-003, bad form. INTENTIONAL (CWE-22): req data in path.join, no check.
const path = require('path');
app.get('/doc', (req, res) => {
  const p = path.join(__dirname, 'docs', req.query.name);
  res.sendFile(p);
});
