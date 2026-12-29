// catalogue D07-038, bad form. INTENTIONAL (CWE-1104): unmaintained crypto-js used.
const CryptoJS = require('crypto-js');

exports.enc = (text) => CryptoJS.AES.encrypt(text, process.env.SECRET).toString();
