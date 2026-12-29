// catalogue D07-010, bad form. INTENTIONAL (CWE-916): N = 2^14, r = 4, short salt.
const crypto = require('crypto');

crypto.scrypt('pw', crypto.randomBytes(8), 64, { N: 16384, r: 4, p: 2 }, (e, k) => {
  console.log(e, k);
});
