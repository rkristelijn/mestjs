// catalogue D02-013, bad form. INTENTIONAL (CWE-22): zip entry path used as write target.
const unzip = require('unzipper');
const fs = require('fs');
const path = require('path');
fs.createReadStream('in.zip').pipe(unzip.Parse()).on('entry', (entry) => {
  entry.pipe(fs.createWriteStream(path.join('/tmp/out', entry.path)));
});
