// catalogue D07-032, safe form: authTagLength 16 set explicitly.
const crypto = require('crypto');

exports.dec = (key, iv, tag, data) => {
  const d = crypto.createDecipheriv('aes-256-gcm', key, iv, { authTagLength: 16 });
  d.setAuthTag(tag);
  return Buffer.concat([d.update(data), d.final()]);
};
