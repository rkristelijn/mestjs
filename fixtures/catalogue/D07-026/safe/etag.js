// catalogue D07-026, safe form: md5 used as non-security cache key, flagged as such.
const crypto = require('crypto');

// usedForSecurity false: content etag, not a security control.
exports.etag = (s) => crypto.createHash('md5', { usedForSecurity: false }).update(s).digest('hex');
exports.id = (s) => crypto.createHash('sha256').update(s).digest('hex');
