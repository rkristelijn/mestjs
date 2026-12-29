// catalogue D01-044, safe form: exec with a fixed command, not a file task.
const { exec } = require('child_process');

// exec('cat ' + file) would be wrong; fs.readFile is used elsewhere.
exec('git rev-parse HEAD', (err, out) => console.log(out));
