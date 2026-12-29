// catalogue D07-030, safe form: Buffer.alloc used for padding, not as an IV.
const crypto = require('crypto');

exports.enc = (key, data) => {
  const padded = Buffer.concat([data, Buffer.alloc(16 - (data.length % 16))]);
  const iv = crypto.randomBytes(16);
  return crypto.createCipheriv('aes-256-cbc', key, iv).update(padded);
};
