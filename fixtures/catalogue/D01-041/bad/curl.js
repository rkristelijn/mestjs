// catalogue D01-041, bad form. INTENTIONAL (CWE-88): no -- before user url.
const { spawn } = require('child_process');

function fetchUrl(url, out) {
  return spawn('curl', ['-s', '-o', out, url]);
}
module.exports = { fetchUrl, convert: (f) => spawn('convert', [f, 'out.png']) };
