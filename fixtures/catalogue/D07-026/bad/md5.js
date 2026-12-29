// catalogue D07-026, bad form. INTENTIONAL (CWE-327): MD5 and SHA-1 digests.
const crypto = require('crypto');

exports.a = (s) => crypto.createHash('md5').update(s).digest('hex');
exports.b = (s) => crypto.createHash('sha1').update(s).digest('hex');
