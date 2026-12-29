// catalogue D06-032, safe form: speakeasy window of 1, expiry of 5 minutes.
const speakeasy = require('speakeasy');
const ok = speakeasy.totp.verify({ secret: user.secret, encoding: 'base32', token, window: 1 });
const otpTtlSeconds = 300;
const window = 5;
