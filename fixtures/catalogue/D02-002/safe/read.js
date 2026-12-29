// catalogue D02-002, safe form: literal file name only.
const fs = require('fs');
app.get('/read', (req, res) => {
  fs.readFile('/srv/data/info.txt', 'utf8', (err, data) => res.send(data));
});
