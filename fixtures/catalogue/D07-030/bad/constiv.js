// catalogue D07-030, bad form. INTENTIONAL (CWE-329): module-level constant IV.
const crypto = require('crypto');

const iv = Buffer.from('0123456789abcdef');
exports.enc = (key, data) => crypto.createCipheriv('aes-256-cbc', key, iv).update(data);
