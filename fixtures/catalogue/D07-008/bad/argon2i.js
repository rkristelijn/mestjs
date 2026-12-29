// catalogue D07-008, bad form. INTENTIONAL (CWE-916): argon2i with low memory.
const argon2 = require('argon2');

exports.hash = (pw) =>
  argon2.hash(pw, { type: argon2.argon2i, memoryCost: 4096, timeCost: 1, parallelism: 4 });
