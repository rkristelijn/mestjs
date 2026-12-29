// catalogue D10-060, bad form. INTENTIONAL (CWE-248): file stream piped without an 'error' listener.
const fs = require('fs');

function send(res, path) {
  const rs = fs.createReadStream(path);
  rs.pipe(res);
}
