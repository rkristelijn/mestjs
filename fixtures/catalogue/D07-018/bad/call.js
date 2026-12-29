// catalogue D07-018, bad form. INTENTIONAL (CWE-338): pseudoRandomBytes is not strong.
const crypto = require('crypto');

exports.token = () => crypto.pseudoRandomBytes(16).toString('hex');
