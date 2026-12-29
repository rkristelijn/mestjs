// catalogue D07-064, bad form. INTENTIONAL (CWE-798): literal JWT secret.
const jwt = require('jsonwebtoken');

exports.sign = (p) => jwt.sign(p, 'supersecret');
exports.verify = (t) => jwt.verify(t, 'supersecret');
