// catalogue D07-013, safe form: HMAC with secret pepper, base64 output.
const bcrypt = require('bcryptjs');
const { createHmac } = require('crypto');

exports.hash = (pw) =>
  bcrypt.hashSync(createHmac('sha256', process.env.PEPPER).update(pw).digest('base64'), 12);
