// catalogue D02-013, safe form: entry target checked to stay under the destination.
const unzip = require('unzipper');
const fs = require('fs');
const path = require('path');
const dest = path.resolve('/tmp/out');
fs.createReadStream('in.zip').pipe(unzip.Parse()).on('entry', (entry) => {
  const target = path.resolve(dest, entry.path);
  if (!target.startsWith(dest + path.sep)) return entry.autodrain();
  entry.pipe(fs.createWriteStream(target));
});
