// catalogue D07-013, bad form. INTENTIONAL (CWE-916): bare SHA-256 hex feeds bcrypt.
const bcrypt = require('bcryptjs');
const { createHash } = require('crypto');

exports.hash = (pw) =>
  bcrypt.hashSync(createHash('sha256').update(pw).digest('hex'), 12);
