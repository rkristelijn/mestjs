// catalogue D07-032, bad form. INTENTIONAL (CWE-310): GCM decipher without authTagLength.
const crypto = require('crypto');

exports.dec = (key, iv, tag, data) => {
  const d = crypto.createDecipheriv('aes-256-gcm', key, iv);
  d.setAuthTag(tag);
  return Buffer.concat([d.update(data), d.final()]);
};
