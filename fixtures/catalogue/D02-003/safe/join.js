// catalogue D02-003, safe form: resolved path must stay inside the base directory.
const path = require('path');
const base = path.resolve(__dirname, 'docs');
app.get('/doc', (req, res) => {
  const p = path.resolve(base, String(req.query.name));
  if (!p.startsWith(base + path.sep)) return res.sendStatus(403);
  res.sendFile(p);
});
