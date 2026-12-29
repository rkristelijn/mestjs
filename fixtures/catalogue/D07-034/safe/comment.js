// catalogue D07-034, safe form: short sizes only mentioned in a comment.
const crypto = require('crypto');

// Old code used modulusLength: 512 and createDiffieHellman(1024); both removed.
const pair = crypto.generateKeyPairSync('rsa', { modulusLength: 4096 });
module.exports = pair;
