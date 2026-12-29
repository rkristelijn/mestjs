// catalogue D02-002, bad form. INTENTIONAL (CWE-22): fs call with non-static path.
const fs = require('fs');
app.get('/read', (req, res) => {
  fs.readFile(req.query.file, 'utf8', (err, data) => res.send(data));
});
