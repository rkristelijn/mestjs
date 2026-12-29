// catalogue D07-032, safe form: not GCM, three-argument decipher is fine.
const crypto = require('crypto');

exports.dec = (key, iv, data) => {
  const d = crypto.createDecipheriv('aes-256-cbc', key, iv);
  return Buffer.concat([d.update(data), d.final()]);
};
