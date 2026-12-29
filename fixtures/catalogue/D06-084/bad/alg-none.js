// catalogue D06-084, bad form. INTENTIONAL (CWE-347): none in list, require style.
const jwt = require('jsonwebtoken');
const opts = { algorithms: [
  'RS256',
  'none',
] };
module.exports = (t, key) => jwt.verify(t, key, opts);
