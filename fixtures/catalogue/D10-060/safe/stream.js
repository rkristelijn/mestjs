// catalogue D10-060, safe form: read stream has an 'error' listener that ends the response.
const fs = require('fs');

function send(res, path) {
  const rs = fs.createReadStream(path);
  rs.on('error', () => res.destroy());
  rs.pipe(res);
}
