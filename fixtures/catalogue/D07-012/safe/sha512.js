// catalogue D07-012, safe form: 210000 iterations of SHA-512.
const crypto = require('crypto');

const salt = crypto.randomBytes(16);
crypto.pbkdf2('pw', salt, 210000, 64, 'sha512', (e, k) => console.log(e, k));
