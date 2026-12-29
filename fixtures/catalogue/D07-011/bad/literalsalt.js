// catalogue D07-011, bad form. INTENTIONAL (CWE-916): string-literal salt, not generated.
const bcrypt = require('bcrypt');

exports.hash = (pw) => bcrypt.hashSync(pw, '$2b$10$abcdefghijklmnopqrstuu');
