// catalogue D07-030, bad form. INTENTIONAL (CWE-329): empty string IV.
const crypto = require('crypto');

exports.enc = (key, data) => crypto.createCipheriv('aes-128-ecb', key, '').update(data);
