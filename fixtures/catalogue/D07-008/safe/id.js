// catalogue D07-008, safe form: argon2id with 19 MiB, 2 passes, 1 lane.
const argon2 = require('argon2');

exports.hash = (pw) =>
  argon2.hash(pw, { type: argon2.argon2id, memoryCost: 19456, timeCost: 2, parallelism: 1 });
