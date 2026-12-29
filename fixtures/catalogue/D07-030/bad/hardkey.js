// catalogue D07-030, bad form. INTENTIONAL (CWE-321): hardcoded cryptoKey and key-derived IV.
const crypto = require('crypto');

const cryptoKey = 'a1b2c3d4e5f6a7b8a1b2c3d4e5f6a7b8';
exports.enc = (data) =>
  crypto.createCipheriv('aes-256-cbc', cryptoKey, cryptoKey.slice(0, 16)).update(data);
