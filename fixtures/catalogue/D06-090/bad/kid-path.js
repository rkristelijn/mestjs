// catalogue D06-090, bad form. INTENTIONAL (CWE-347): kid used unchecked in file path.
const fs = require('fs');
const jwt = require('jsonwebtoken');
const getKey = (header, cb) => cb(null, fs.readFileSync(`/keys/${header.kid}.pem`));
module.exports = (t) => jwt.verify(t, getKey);
