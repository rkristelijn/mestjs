// catalogue D07-038, safe form: HMAC signing and XOR only for non-secret display masks.
const { createHmac } = require('node:crypto');

exports.sign = (s) => createHmac('sha256', process.env.SIGN_KEY).update(s).digest('base64url');
exports.mask = (a, b) => a ^ b; // bit flags, not encryption
