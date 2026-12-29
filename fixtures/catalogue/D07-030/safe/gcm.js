// catalogue D07-030, safe form: random 12-byte nonce for GCM, key from env.
const crypto = require('crypto');

const key = Buffer.from(process.env.CRYPTO_KEY, 'base64');
exports.enc = (data) => {
  const iv = crypto.randomBytes(12);
  return crypto.createCipheriv('aes-256-gcm', key, iv).update(data);
};
