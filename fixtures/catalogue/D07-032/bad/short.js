// catalogue D07-032, bad form. INTENTIONAL (CWE-310): authTagLength of 4 bytes.
const crypto = require('crypto');

exports.dec = (key, iv, tag, data) => {
  const d = crypto.createDecipheriv('aes-128-gcm', key, iv, { authTagLength: 4 });
  d.setAuthTag(tag);
  return d.update(data);
};
