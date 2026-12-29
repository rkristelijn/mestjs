// catalogue D07-064, safe form: secret from environment.
const jwt = require('jsonwebtoken');

exports.sign = (p) => jwt.sign(p, process.env.JWT_SECRET);
exports.verify = (t) => jwt.verify(t, process.env.JWT_SECRET);
