// catalogue D06-084, safe form: none is only rejected explicitly.
const jwt = require('jsonwebtoken');
module.exports = (t, key) => {
  if (jwt.decode(t, { complete: true })?.header.alg === 'none') throw new Error('none');
  return jwt.verify(t, key, { algorithms: ['RS256'] });
};
