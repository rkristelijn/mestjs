// catalogue D01-090, bad form. INTENTIONAL (CWE-502): parse before HMAC check.
const crypto = require('crypto');

function load(cookie) {
  const payload = JSON.parse(Buffer.from(cookie.value, 'base64').toString());
  const mac = crypto.createHmac('sha256', process.env.COOKIE_KEY).update(cookie.value).digest('hex');
  return mac === cookie.mac ? payload : null;
}
module.exports = { load };
