// catalogue D07-034, safe form: P-256 curve and a 2048-bit DH group.
const crypto = require('crypto');

const ec = crypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
const dh = crypto.getDiffieHellman('modp14');
module.exports = { ec, dh };
