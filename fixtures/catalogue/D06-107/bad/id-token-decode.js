// catalogue D06-107, bad form. INTENTIONAL (CWE-345): id_token only decoded.
const jwt = require('jsonwebtoken');
module.exports = function user(tokens) {
  return jwt.decode(tokens.id_token).email;
};
