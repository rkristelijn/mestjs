// catalogue D07-006, bad form. INTENTIONAL (CWE-328): MD5 hash of a password.
const crypto = require('crypto');

exports.hashPassword = (password) =>
  crypto.createHash('md5').update(password).digest('hex');
