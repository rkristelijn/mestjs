// catalogue D07-012, bad form. INTENTIONAL (CWE-328): SHA-1 digest and short salt.
const crypto = require('crypto');

crypto.pbkdf2('pw', 'salt', 1000000, 32, 'sha1', (e, k) => console.log(e, k));
