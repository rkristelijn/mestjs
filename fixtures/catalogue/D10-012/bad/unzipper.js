// catalogue D10-012, bad form. INTENTIONAL (CWE-22): entry names written straight to disk.
const unzipper = require('unzipper');
const fs = require('fs');

app.post('/import', (req, res) => {
  req.pipe(unzipper.Parse()).on('entry', (entry) => {
    entry.pipe(fs.createWriteStream('/var/app/imports/' + entry.path));
  });
});
