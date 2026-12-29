// catalogue D07-011, safe form: cost 10 or higher from configuration.
const bcryptjs = require('bcryptjs');

const saltRounds = Math.max(10, Number(process.env.BCRYPT_ROUNDS ?? 12));
exports.hash = (pw) => bcryptjs.hashSync(pw, saltRounds);
