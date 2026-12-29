// catalogue D07-034, bad form. INTENTIONAL (CWE-326): node-forge RSA key of 1024 bits.
const forge = require('node-forge');

const pair = forge.pki.rsa.generateKeyPair({ bits: 1024, e: 0x10001 });
module.exports = pair;
