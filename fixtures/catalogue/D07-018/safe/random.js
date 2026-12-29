// catalogue D07-018, safe form: crypto.randomBytes.
const crypto = require('crypto');

exports.token = () => crypto.randomBytes(16).toString('hex');
