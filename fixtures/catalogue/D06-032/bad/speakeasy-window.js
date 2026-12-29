// catalogue D06-032, bad form. INTENTIONAL (CWE-308): speakeasy window of 6 steps.
const speakeasy = require('speakeasy');
const ok = speakeasy.totp.verify({ secret: user.secret, encoding: 'base32', token, window: 6 });
const SMS_CODE_EXPIRY_SECONDS = 1800;
const otpTtlSeconds = 3600;
