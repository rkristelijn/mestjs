// catalogue D08-077, bad form. INTENTIONAL (CWE-319): unencrypted smtp and redis.
const nodemailer = require('nodemailer');
const mailer = nodemailer.createTransport({
  host: 'smtp.example.invalid', port: 25, secure: false,
});
const redisUrl = 'redis://cache.example.invalid:6379';
