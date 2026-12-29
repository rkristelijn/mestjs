// catalogue D07-026, safe form: SHA-256 and SHA-512 digests.
const crypto = require('crypto');

exports.a = (s) => crypto.createHash('sha256').update(s).digest('hex');
exports.b = (s) => crypto.createHash('sha512').update(s).digest('hex');
