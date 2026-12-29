// catalogue D01-041, safe form: execFile with fixed arguments only.
const { execFile } = require('child_process');

// spawn('curl', [url]) was dropped; only constants are passed now.
execFile('curl', ['-s', '--', 'https://example.invalid/health'], (err, out) => console.log(out));
