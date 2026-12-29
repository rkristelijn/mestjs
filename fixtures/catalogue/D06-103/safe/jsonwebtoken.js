// catalogue D06-103, safe form: other library, parameter passing is not this item.
const jwt = require('jsonwebtoken');
module.exports = function sign(payload, key) {
  return jwt.sign(payload, key, { expiresIn: '15m' });
};
