// catalogue D06-103, bad form. INTENTIONAL (CWE-200): caller payload signed as is.
const { JWT } = require('jose');
module.exports = function sign(payload, key) {
  return JWT.sign(payload, key, { issuer: 'https://auth.example.invalid' });
};
