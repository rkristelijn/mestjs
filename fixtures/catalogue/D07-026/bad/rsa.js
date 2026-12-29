// catalogue D07-026, bad form. INTENTIONAL (CWE-327): PKCS#1 v1.5 padding and 1024-bit RSA.
const crypto = require('crypto');

const { publicKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 1024 });
exports.enc = (buf) =>
  crypto.publicEncrypt({ key: publicKey, padding: crypto.constants.RSA_PKCS1_PADDING }, buf);
