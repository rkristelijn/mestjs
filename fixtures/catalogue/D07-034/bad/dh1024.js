// catalogue D07-034, bad form. INTENTIONAL (CWE-326): 1024-bit Diffie-Hellman group.
const crypto = require('crypto');

const dh = crypto.createDiffieHellman(1024);
const publicKey = dh.generateKeys();
module.exports = { dh, publicKey };
