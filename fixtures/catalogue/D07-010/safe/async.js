// catalogue D07-010, safe form: async scrypt with OWASP parameters.
const crypto = require('crypto');

const salt = crypto.randomBytes(32);
crypto.scrypt('pw', salt, 64, { N: 2 ** 17, r: 8, p: 1, maxmem: 2 ** 28 }, (e, k) => {
  console.log(e, k);
});
